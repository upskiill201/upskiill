import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { CommunityService } from './community.service';
import { topicOf } from './community-topics';

/**
 * One community per topic, joined on enrolling with a plan or free trial
 * (founder, 2026-12-17).
 */

const PYTHON = { id: 'python', title: 'Python for beginners', category: 'Coding', instructorId: 'teyro', isOriginal: true, thumbnailUrl: null };
const REACT = { id: 'react', title: 'React from scratch', category: 'Web development', instructorId: 'kofi', isOriginal: false, thumbnailUrl: null };
const BUDGET = { id: 'budget', title: 'Make a budget', category: 'Personal Finance', instructorId: 'teyro', isOriginal: true, thumbnailUrl: null };
const ALL = [PYTHON, REACT, BUDGET];

let seq = 0;

function build(
  o: { enrolled?: (typeof PYTHON)[]; entitled?: (typeof PYTHON)[]; pro?: boolean; seats?: Record<string, any> } = {},
) {
  // Access is cached per community + person for 30 seconds; a fresh id per
  // build keeps the tests apart.
  const n = ++seq;
  const idOf = (topic: string) => `${topic}-${n}`;
  const seats: Record<string, any> = Object.fromEntries(
    Object.entries(o.seats ?? {}).map(([topic, seat]) => [idOf(topic), seat]),
  );
  const row = (topic: string) => ({ id: idOf(topic), topic, name: topic, description: null, memberCount: 5 });
  const prisma: any = {
    course: {
      findMany: jest.fn(async ({ where }: any) =>
        where.id?.in ? ALL.filter((c) => where.id.in.includes(c.id)) : ALL,
      ),
      findFirst: jest.fn(async ({ where }: any) => ALL.find((c) => c.id === where.OR[0].id) ?? null),
    },
    community: {
      findUnique: jest.fn(async ({ where }: any) => {
        if (where.topic) return row(where.topic);
        return where.id.endsWith(`-${n}`) ? row(where.id.slice(0, where.id.lastIndexOf('-'))) : null;
      }),
      update: jest.fn().mockResolvedValue({}),
    },
    communityMembership: {
      findUnique: jest.fn(async ({ where }: any) => seats[where.userId_communityId.communityId] ?? null),
      findMany: jest.fn(async ({ where }: any) =>
        where.community ? Object.keys(seats).map((id) => ({ community: { topic: id.slice(0, id.lastIndexOf('-')) } })) : [],
      ),
      upsert: jest.fn(async ({ create }: any) => (seats[create.communityId] = { ...create, welcomedAt: null })),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
      count: jest.fn().mockResolvedValue(6),
    },
    enrollment: { findMany: jest.fn().mockResolvedValue((o.enrolled ?? []).map((course) => ({ course }))) },
    courseAccessEntitlement: { findMany: jest.fn().mockResolvedValue((o.entitled ?? []).map((course) => ({ course }))) },
    post: { findFirst: jest.fn().mockResolvedValue(null), count: jest.fn().mockResolvedValue(7) },
    $queryRaw: jest.fn(async () =>
      Object.entries(seats).map(([id, s]) => ({
        id,
        name: id,
        topic: id.slice(0, id.lastIndexOf('-')),
        memberCount: 6,
        role: s.role,
        totalPosts: 0,
      })),
    ),
  };
  const pro = { hasPro: jest.fn().mockResolvedValue(o.pro ?? true) };
  return { service: new CommunityService(prisma, pro as any), prisma, idOf };
}

beforeAll(() => {
  process.env.PRO_ENABLED = 'true';
});

describe('topicOf', () => {
  it('files courses the way the website does, and never loses one', () => {
    expect(topicOf(PYTHON)).toBe('coding');
    expect(topicOf(REACT)).toBe('coding');
    expect(topicOf({ category: 'Coding', title: 'SQL & Databases' })).toBe('data');
    expect(topicOf({ category: 'Leadership & Management', title: 'x' })).toBe('leadership');
    expect(topicOf({ category: 'Negotiation & Conflict', title: 'x' })).toBe('negotiation');
    expect(topicOf({ category: 'Uncategorized', title: 'x' })).toBe('skills');
  });
});

describe('one room per topic', () => {
  it('two coding courses open the same community', async () => {
    const { service, idOf } = build();
    const a = await service.getCommunityByCourseId('python');
    const b = await service.getCommunityByCourseId('react');
    const c = await service.getCommunityByCourseId('coding');
    expect([a.id, b.id, c.id]).toEqual([idOf('coding'), idOf('coding'), idOf('coding')]);
    expect(a.course?.id).toBe('python');
    expect(c.course).toBeNull();
  });

  it('404s for a course nobody made', async () => {
    await expect(build().service.getCommunityByCourseId('nope')).rejects.toThrow(NotFoundException);
  });
});

describe('who gets in', () => {
  it('seats a learner with a course and a plan at once, no lessons needed', async () => {
    const { service, prisma, idOf } = build({ enrolled: [PYTHON] });
    const ctx = await service.assertMember(idOf('coding'), 'lucia');
    expect(ctx.isModerator).toBe(false);
    expect(prisma.communityMembership.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ create: { userId: 'lucia', communityId: idOf('coding'), role: 'MEMBER' } }),
    );
  });

  it('asks for a plan when there is a course but no trial yet', async () => {
    const { service, prisma, idOf } = build({ enrolled: [PYTHON], pro: false });
    const err = await service.assertMember(idOf('coding'), 'lucia').catch((e) => e);
    expect(err).toBeInstanceOf(ForbiddenException);
    expect(err.getResponse()).toEqual(expect.objectContaining({ code: 'COMMUNITY_LOCKED', reason: 'PLAN', topic: 'coding' }));
    expect(prisma.communityMembership.upsert).not.toHaveBeenCalled();
  });

  it('asks for a course when they only study something else', async () => {
    const { service, idOf } = build({ enrolled: [BUDGET] });
    const err = await service.assertMember(idOf('coding'), 'lucia').catch((e) => e);
    expect(err.getResponse()).toEqual(expect.objectContaining({ code: 'COMMUNITY_LOCKED', reason: 'COURSE' }));
  });

  it('honours an old per-course plan for that course’s topic', async () => {
    const { service, idOf } = build({ entitled: [BUDGET], pro: false });
    await expect(service.assertMember(idOf('money'), 'lucia')).resolves.toMatchObject({ isModerator: false });
  });

  it('keeps someone already seated in, without checking again', async () => {
    const { service, prisma, idOf } = build({ seats: { coding: { role: 'MEMBER' } }, pro: false });
    await service.assertMember(idOf('coding'), 'lucia');
    expect(prisma.enrollment.findMany).not.toHaveBeenCalled();
  });

  it('seats a newcomer once when a page asks several things at the same time', async () => {
    const { service, prisma, idOf } = build({ enrolled: [PYTHON] });
    await Promise.all([1, 2, 3].map(() => service.assertMember(idOf('coding'), 'lucia')));
    expect(prisma.communityMembership.upsert).toHaveBeenCalledTimes(1);
  });
});

describe('who looks after it', () => {
  it('Teyro’s own account runs the whole room', async () => {
    const { service, idOf } = build();
    const ctx = await service.assertMember(idOf('coding'), 'teyro');
    expect(ctx).toMatchObject({ isModerator: true, teaches: ['python'] });
  });

  it('another creator looks after their own course’s posts only', async () => {
    const { service, idOf } = build();
    const communityId = idOf('coding');
    await expect(service.assertCanModerate({ communityId, courseId: 'react' }, 'kofi')).resolves.toBeTruthy();
    await expect(service.assertCanModerate({ communityId, courseId: 'python' }, 'kofi')).rejects.toThrow(ForbiddenException);
    await expect(service.assertModerator(communityId, 'kofi')).rejects.toThrow(ForbiddenException);
  });

  it('platform admins can always step in', async () => {
    const { service, idOf } = build();
    expect((await service.assertMember(idOf('coding'), 'boss', 'ADMIN')).isModerator).toBe(true);
  });

  it('knows everyone who teaches in the topic', async () => {
    const { service, idOf } = build();
    expect([...(await service.teachersOf(idOf('coding')))].sort()).toEqual(['kofi', 'teyro']);
  });
});

describe('joining', () => {
  it('one seat per topic, however many courses', async () => {
    const { service, prisma } = build({ enrolled: [REACT, PYTHON, BUDGET] });
    const { joined } = await service.seatLearner('lucia');
    expect(joined).toEqual(['coding', 'money']);
    expect(prisma.communityMembership.upsert).toHaveBeenCalledTimes(2);
    expect((await service.seatLearner('lucia')).joined).toEqual([]);
  });

  it('seats nobody until the trial or plan is running', async () => {
    const { service, prisma } = build({ enrolled: [PYTHON], pro: false });
    await service.seatLearner('lucia');
    expect(prisma.communityMembership.upsert).not.toHaveBeenCalled();
  });

  it('lists topics, the one studied last first, each opening on the course they know', async () => {
    const { service } = build({ enrolled: [BUDGET, REACT, PYTHON] });
    const { communities } = await service.getMyCommunities('lucia');
    expect(communities.map((c) => [c.topic, c.course?.id])).toEqual([['money', 'budget'], ['coding', 'react']]);
  });
});

describe('the welcome', () => {
  it('plays once, on the first lesson after joining', async () => {
    const { service, prisma, idOf } = build({ enrolled: [PYTHON], seats: { coding: { welcomedAt: null } } });
    expect(await service.welcomeAfterLesson('python', 'lucia')).toMatchObject({ communityId: idOf('coding'), topic: 'coding', postCount: 7 });
    prisma.communityMembership.updateMany.mockResolvedValue({ count: 0 });
    expect(await service.welcomeAfterLesson('python', 'lucia')).toBeNull();
  });

  it('stays quiet for someone who isn’t in, or has been welcomed', async () => {
    expect(await build({ enrolled: [PYTHON], pro: false }).service.welcomeAfterLesson('python', 'lucia')).toBeNull();
    expect(
      await build({ seats: { coding: { welcomedAt: new Date() } } }).service.welcomeAfterLesson('react', 'lucia'),
    ).toBeNull();
  });

  it('never gets in the way of finishing a lesson', async () => {
    const { service, prisma } = build();
    prisma.course.findFirst.mockRejectedValue(new Error('db down'));
    await expect(service.welcomeAfterLesson('python', 'lucia')).resolves.toBeNull();
  });
});
