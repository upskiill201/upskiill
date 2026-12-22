import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { BuddyService } from './buddy.service';
import { MAX_BUDDIES, MAX_OUTGOING_REQUESTS, pairKeyOf } from './network.constants';

/** Resolves on the next macrotask, after fire-and-forget work settles. */
const flush = () => new Promise((r) => setImmediate(r));

function setup(opts: {
  target?: { id: string } | null;
  existing?: { status: string; requesterId: string; addresseeId: string } | null;
  myCount?: number;
  theirCount?: number;
  outgoing?: number;
  course?: { id: string } | null;
  notifyFails?: boolean;
  blocked?: boolean;
} = {}) {
  const counts = jest.fn().mockImplementation(({ where }: { where: { status: string; OR?: { requesterId?: string }[] } }) => {
    if (where.status === 'PENDING') return Promise.resolve(opts.outgoing ?? 0);
    const who = where.OR?.[0]?.requesterId;
    return Promise.resolve(who === 'me' ? (opts.myCount ?? 0) : (opts.theirCount ?? 0));
  });
  const prisma = {
    user: {
      findUnique: jest.fn().mockImplementation(({ select }: { select: Record<string, boolean> }) =>
        Promise.resolve(select.fullName ? { fullName: 'Ada Obi' } : opts.target === undefined ? { id: 'them' } : opts.target),
      ),
    },
    studyBuddy: {
      findUnique: jest.fn().mockResolvedValue(opts.existing ?? null),
      count: counts,
      create: jest.fn().mockResolvedValue({}),
      update: jest.fn().mockResolvedValue({}),
    },
    course: { findUnique: jest.fn().mockResolvedValue(opts.course === undefined ? { id: 'c1' } : opts.course) },
    userDailyActivity: { findMany: jest.fn().mockResolvedValue([]) },
    userBlock: { findFirst: jest.fn().mockResolvedValue(opts.blocked ? { blockerId: 'them' } : null) },
  };
  const hub = {
    notify: opts.notifyFails ? jest.fn().mockRejectedValue(new Error('down')) : jest.fn().mockResolvedValue({}),
  };
  const service = new BuddyService(prisma as never, hub as never);
  // relation() is covered elsewhere; here it only needs to answer.
  jest.spyOn(service, 'relation').mockResolvedValue({ status: 'OUTGOING', streakTogether: 0 } as never);
  return { service, prisma, hub };
}

describe('BuddyService.request', () => {
  it('asks nobody when either person has blocked the other', async () => {
    const { service, prisma, hub } = setup({ blocked: true });
    await expect(service.request('me', 'them')).rejects.toThrow("can't connect");
    expect(prisma.studyBuddy.create).not.toHaveBeenCalled();
    await flush();
    expect(hub.notify).not.toHaveBeenCalled();
  });

  it('sends a request with every lookup in one parallel batch', async () => {
    const { service, prisma, hub } = setup();
    const res = await service.request('me', 'them', 'c1');
    expect(res).toEqual({ status: 'OUTGOING', streakTogether: 0 });
    expect(prisma.studyBuddy.create).toHaveBeenCalledWith({
      data: { pairKey: pairKeyOf('me', 'them'), requesterId: 'me', addresseeId: 'them', courseId: 'c1' },
    });
    await flush();
    expect(hub.notify).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'BUDDY_REQUEST', userId: 'them', title: 'Ada wants to be your study buddy' }),
    );
  });

  it('skips the course lookup without a courseId, and drops an unknown course', async () => {
    const a = setup();
    await a.service.request('me', 'them');
    expect(a.prisma.course.findUnique).not.toHaveBeenCalled();
    expect(a.prisma.studyBuddy.create).toHaveBeenCalledWith({ data: expect.objectContaining({ courseId: null }) });

    const b = setup({ course: null });
    await b.service.request('me', 'them', 'gone');
    expect(b.prisma.studyBuddy.create).toHaveBeenCalledWith({ data: expect.objectContaining({ courseId: null }) });
  });

  it('does not wait for the name lookup or the bell', async () => {
    const { service, prisma } = setup({ notifyFails: true });
    await expect(service.request('me', 'them')).resolves.toBeDefined();
    await flush();
    expect(prisma.studyBuddy.create).toHaveBeenCalled();
  });

  it('accepts when they already asked you', async () => {
    const { service, prisma, hub } = setup({ existing: { status: 'PENDING', requesterId: 'them', addresseeId: 'me' } });
    await service.request('me', 'them');
    expect(prisma.studyBuddy.update).toHaveBeenCalledWith({
      where: { pairKey: pairKeyOf('me', 'them') },
      data: { status: 'ACCEPTED', acceptedAt: expect.any(Date) },
    });
    expect(prisma.studyBuddy.create).not.toHaveBeenCalled();
    await flush();
    expect(hub.notify).toHaveBeenCalledWith(expect.objectContaining({ kind: 'BUDDY_ACCEPTED' }));
  });

  it('is a no-op when already asked or already buddies', async () => {
    for (const existing of [
      { status: 'PENDING', requesterId: 'me', addresseeId: 'them' },
      { status: 'ACCEPTED', requesterId: 'them', addresseeId: 'me' },
    ]) {
      const { service, prisma } = setup({ existing, myCount: MAX_BUDDIES });
      await service.request('me', 'them');
      expect(prisma.studyBuddy.create).not.toHaveBeenCalled();
      expect(prisma.studyBuddy.update).not.toHaveBeenCalled();
    }
  });

  it('keeps the same errors', async () => {
    await expect(setup().service.request('me', 'me')).rejects.toBeInstanceOf(BadRequestException);
    await expect(setup({ target: null }).service.request('me', 'them')).rejects.toBeInstanceOf(NotFoundException);
    await expect(setup({ myCount: MAX_BUDDIES }).service.request('me', 'them')).rejects.toThrow('You already have');
    await expect(setup({ outgoing: MAX_OUTGOING_REQUESTS }).service.request('me', 'them')).rejects.toBeInstanceOf(
      ConflictException,
    );
    const pending = { status: 'PENDING', requesterId: 'them', addresseeId: 'me' };
    await expect(setup({ existing: pending, theirCount: MAX_BUDDIES }).service.request('me', 'them')).rejects.toThrow(
      'They already have',
    );
  });
});
