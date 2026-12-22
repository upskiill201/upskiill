import { SafetyService } from './safety.service';

function setup() {
  const prisma = {
    user: { findUnique: jest.fn().mockResolvedValue({ id: 'them', fullName: 'Sam' }) },
    post: { findUnique: jest.fn().mockResolvedValue({ userId: 'them', title: null, contentText: 'Buy my thing', user: { fullName: 'Sam' } }) },
    userBlock: { upsert: jest.fn(), deleteMany: jest.fn(), findMany: jest.fn() },
    studyBuddy: { deleteMany: jest.fn() },
    userFollow: { deleteMany: jest.fn() },
    $transaction: jest.fn().mockResolvedValue([]),
  };
  const support = { create: jest.fn().mockResolvedValue({ id: 't', publicId: 'TS-1' }) };
  return { prisma, support, service: new SafetyService(prisma as never, support as never) };
}

describe('SafetyService', () => {
  it('opens a support conversation with what was reported, and who wrote it', async () => {
    const { service, support } = setup();
    const res = await service.report('me', { target: 'POST', targetId: 'p1', reason: 'SPAM' });
    expect(res).toEqual({ reported: true, reference: 'TS-1' });
    const ticket = support.create.mock.calls[0][1];
    expect(ticket.subject).toBe('Report: a community post');
    expect(ticket.message).toContain('Sam (them)');
    expect(ticket.message).toContain('Buy my thing');
  });

  it('refuses to report something that is gone', async () => {
    const { service, prisma, support } = setup();
    prisma.post.findUnique.mockResolvedValue(null);
    await expect(service.report('me', { target: 'POST', targetId: 'p1', reason: 'SPAM' })).rejects.toThrow('already gone');
    expect(support.create).not.toHaveBeenCalled();
  });

  it('blocking ends the friendship and follows, both ways', async () => {
    const { service, prisma } = setup();
    await service.block('me', 'them');
    expect(prisma.studyBuddy.deleteMany).toHaveBeenCalled();
    expect(prisma.userFollow.deleteMany.mock.calls[0][0].where.OR).toHaveLength(2);
  });

  it("can't block yourself", async () => {
    await expect(setup().service.block('me', 'me')).rejects.toThrow("can't block yourself");
  });
});
