import { ConflictException } from '@nestjs/common';
import { PeopleService } from './people.service';

const DAY = 86_400_000;
const now = Date.now();

function row(over: Record<string, unknown>) {
  return {
    id: 'x',
    fullName: 'Someone',
    avatar: null,
    timezone: null,
    timezoneOffsetMinutes: -60,
    courseId: 'c1',
    courseTitle: 'Python',
    createdAt: new Date(now - 30 * DAY),
    myCreatedAt: new Date(now - 2 * DAY),
    progress: 80,
    myProgress: 10,
    lastActiveAt: new Date(now - 20 * DAY),
    preferredHour: null,
    buddyCount: 0,
    ...over,
  };
}

describe('PeopleService.findMatch', () => {
  const setup = (rows: unknown[]) => {
    const prisma = {
      user: { findUnique: jest.fn().mockResolvedValue({ timezone: null, timezoneOffsetMinutes: -60 }) },
      teyNotificationPrefs: { findUnique: jest.fn().mockResolvedValue({ preferredHour: 19 }) },
      $queryRaw: jest.fn().mockResolvedValue(rows),
    };
    const buddies = { request: jest.fn().mockResolvedValue({ status: 'OUTGOING', streakTogether: 0 }) };
    return { service: new PeopleService(prisma as never, buddies as never), buddies };
  };

  it('asks the classmate who started the same week, at the same pace, and is active', async () => {
    const { service, buddies } = setup([
      row({ id: 'quiet-expert', fullName: 'Quiet Expert' }),
      row({
        id: 'ideal',
        fullName: 'Ideal Match',
        createdAt: new Date(now - 3 * DAY),
        progress: 15,
        lastActiveAt: new Date(now - 1 * DAY),
        preferredHour: 20,
      }),
      row({ id: 'full', fullName: 'Full Up', createdAt: new Date(now - 3 * DAY), progress: 12, lastActiveAt: new Date(now), buddyCount: 5 }),
    ]);
    const res = await service.findMatch('me');
    expect(buddies.request).toHaveBeenCalledWith('me', 'ideal', 'c1');
    expect(res.reasons).toEqual(expect.arrayContaining(['started the same week as you', 'at your pace', 'learning this week']));
  });

  it('says so when there is nobody to match', async () => {
    const { service, buddies } = setup([row({ id: 'full', buddyCount: 5 })]);
    await expect(service.findMatch('me')).rejects.toBeInstanceOf(ConflictException);
    expect(buddies.request).not.toHaveBeenCalled();
  });
});

describe('PeopleService.cohort', () => {
  const setup = (rows: unknown[]) => {
    const prisma = { $queryRaw: jest.fn().mockResolvedValue(rows) };
    return { service: new PeopleService(prisma as never, {} as never), prisma };
  };
  const sqlOf = (prisma: { $queryRaw: jest.Mock }) => {
    const q = prisma.$queryRaw.mock.calls[0][0] as { strings: string[] };
    return q.strings.join('?');
  };

  it('is everyone who signed up this week, on any topic, in one query', async () => {
    const { service, prisma } = setup([
      { id: 'a', fullName: 'Ada Obi', avatar: null, progress: 40, lessonsThisWeek: 6, learning: 'Python', rank: BigInt(1) },
      { id: 'me', fullName: null, avatar: '/avatars/v1/x.svg', progress: null, lessonsThisWeek: 0, learning: null, rank: BigInt(2) },
    ]);
    const res = await service.cohort('me');
    expect(prisma.$queryRaw).toHaveBeenCalledTimes(1);
    const sql = sqlOf(prisma);
    expect(sql).toContain('u."createdAt" >=');
    expect(sql).toContain(`u.role = 'STUDENT'`);
    expect(sql).toContain('u."deletedAt" IS NULL');
    expect(sql).not.toMatch(/e\."courseId" = \?/); // no single-course filter
    expect(res.course).toBeNull();
    expect(res.members).toEqual([
      { id: 'a', name: 'Ada Obi', avatar: null, progress: 40, lessonsThisWeek: 6, rank: 1, isMe: false, learning: 'Python' },
      { id: 'me', name: 'Learner', avatar: '/avatars/v1/x.svg', progress: 0, lessonsThisWeek: 0, rank: 2, isMe: true, learning: null },
    ]);
  });

  it('keeps the viewer in the class even past the limit', async () => {
    const { service, prisma } = setup([]);
    await service.cohort('me');
    const call = prisma.$queryRaw.mock.calls[0][0] as { strings: string[]; values: unknown[] };
    expect(call.strings.join('?')).toMatch(/OR u\.id = \?/);
    expect(call.strings.join('?')).toMatch(/r\.rank <= \? OR r\.id = \?/);
    expect(call.values).toContain(50);
  });
});
