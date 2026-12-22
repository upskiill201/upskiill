import { CommunityListener } from './community.listener';
import { CommentCreatedEvent, ContentLikedEvent, PostCreatedEvent } from '../events/community.events';

const COURSE = 'course-1';
/** Another coding course: the same community. */
const SISTER = 'course-3';
/** A money course: another community. */
const OTHER = 'course-2';
const TOPIC: Record<string, string> = { [COURSE]: 'coding', [SISTER]: 'coding', [OTHER]: 'money' };

/** Learners and which course each is focused on. */
function setup(focus: Record<string, string | null>, opts: { creatorId?: string } = {}) {
  const creatorId = opts.creatorId ?? 'creator';
  const prisma = {
    post: { findUnique: jest.fn().mockResolvedValue({ communityId: 'comm-1', courseId: COURSE }) },
    comment: { findUnique: jest.fn().mockResolvedValue({ postId: 'post-1' }) },
    user: { findUnique: jest.fn().mockResolvedValue({ fullName: 'Amara Okafor' }) },
    communityMembership: { findMany: jest.fn() },
    // The focus resolver reads these two tables.
    studentProfile: {
      findMany: jest.fn(async ({ where }: { where: { userId: { in: string[] } } }) =>
        where.userId.in.map((userId) => ({ userId, focusCourseId: focus[userId] ?? null })),
      ),
    },
    enrollment: {
      findMany: jest.fn(async ({ where }: { where: { userId: { in: string[] } } }) =>
        where.userId.in
          .filter((userId) => focus[userId])
          .map((userId) => ({ userId, courseId: focus[userId] as string })),
      ),
    },
  };
  const notifications = { createMany: jest.fn().mockResolvedValue(undefined) };
  const hub = { notify: jest.fn().mockResolvedValue({ pushed: true, deliveryId: 'd' }) };
  const emailJobs = { enqueue: jest.fn().mockResolvedValue(undefined) };
  const community = {
    getCommunityById: jest.fn().mockResolvedValue({ id: 'comm-1', topic: 'coding', name: 'Coding' }),
    teachersOf: jest.fn().mockResolvedValue(new Set([creatorId])),
    topicsOf: jest.fn(async (ids: string[]) => new Map(ids.map((id) => [id, TOPIC[id]]))),
    seatLearner: jest.fn().mockResolvedValue({ joined: ['coding'] }),
  };
  const listener = new CommunityListener(
    prisma as never,
    notifications as never,
    community as never,
    hub as never,
    emailJobs as never,
  );
  return { listener, prisma, notifications, hub, emailJobs, community };
}

const comment = (over: Partial<ConstructorParameters<typeof CommentCreatedEvent>> = []) =>
  new CommentCreatedEvent('c1', 'post-1', 'author', 'owner', null, 'How do I center a div?', ...(over as []));

describe('CommunityListener — joining', () => {
  it('seats the learner when they enroll and when their trial or plan starts', async () => {
    const { listener, community } = setup({});
    await listener.handleJoined({ userId: 'lucia' });
    expect(community.seatLearner).toHaveBeenCalledWith('lucia');
    community.seatLearner.mockRejectedValue(new Error('db down'));
    await expect(listener.handleJoined({ userId: 'lucia' })).resolves.toBeUndefined();
  });
});

describe('CommunityListener — focus topic only', () => {
  it('notifies a post owner whose focus course is this community, in Tey’s voice', async () => {
    const { listener, hub, emailJobs } = setup({ owner: COURSE });
    await listener.handleCommentCreated(comment());

    expect(hub.notify).toHaveBeenCalledTimes(1);
    const call = hub.notify.mock.calls[0][0];
    expect(call).toMatchObject({
      userId: 'owner',
      kind: 'COMMUNITY_COMMENT',
      actorId: 'author',
      title: 'Amara commented on your post',
      url: `/dashboard/community/${COURSE}/p/post-1`,
      inbox: { type: 'TEY_COMMUNITY_COMMENT', entityType: 'POST', entityId: 'post-1' },
    });
    expect(call.body).toContain('“How do I center a div?”');
    expect(emailJobs.enqueue).toHaveBeenCalledWith(
      expect.objectContaining({ userId: 'owner', eventType: 'COMMUNITY_ACTIVITY' }),
    );
  });

  it('stays silent when the post owner is focused on a different topic', async () => {
    const { listener, hub, emailJobs, notifications } = setup({ owner: OTHER });
    await listener.handleCommentCreated(comment());
    expect(hub.notify).not.toHaveBeenCalled();
    expect(emailJobs.enqueue).not.toHaveBeenCalled();
    expect(notifications.createMany).not.toHaveBeenCalled();
  });

  it('reaches someone on a sister course, opening the post in their own course', async () => {
    const { listener, hub } = setup({ owner: SISTER });
    await listener.handleCommentCreated(comment());
    expect(hub.notify.mock.calls[0][0].url).toBe(`/dashboard/community/${SISTER}/p/post-1`);
  });

  it('with no explicit choice, follows the most recently active enrolment', async () => {
    // enrolled in the course, nothing chosen → focus resolves to it
    const { listener, hub } = setup({ owner: COURSE });
    await listener.handleCommentCreated(comment());
    expect(hub.notify).toHaveBeenCalledTimes(1);
  });

  it('a reply goes to the comment author as COMMUNITY_REPLY, not to the post owner twice', async () => {
    const { listener, hub } = setup({ replied: COURSE, owner: COURSE });
    const ev = new CommentCreatedEvent('c2', 'post-1', 'author', 'owner', 'replied', 'Thanks, that worked');
    await listener.handleCommentCreated(ev);
    expect(hub.notify).toHaveBeenCalledTimes(1);
    expect(hub.notify.mock.calls[0][0]).toMatchObject({ userId: 'replied', kind: 'COMMUNITY_REPLY' });
  });

  it('never notifies someone about their own comment', async () => {
    const { listener, hub } = setup({ author: COURSE });
    const ev = new CommentCreatedEvent('c3', 'post-1', 'author', 'author', null, 'mine');
    await listener.handleCommentCreated(ev);
    expect(hub.notify).not.toHaveBeenCalled();
  });

  it('keeps the course creator on the studio bell, unchanged', async () => {
    const { listener, hub, notifications } = setup({}, { creatorId: 'owner' });
    await listener.handleCommentCreated(comment());
    expect(hub.notify).not.toHaveBeenCalled();
    expect(notifications.createMany).toHaveBeenCalledWith([
      expect.objectContaining({
        userId: 'owner',
        type: 'STUDIO_COMMENT',
        deepLink: `/creator/community?course=${COURSE}&post=post-1`,
      }),
    ]);
  });

  it('a new post reaches focused members only, skipping the author and anyone mentioned', async () => {
    const { listener, hub, prisma } = setup({ a: COURSE, b: OTHER, c: COURSE, author: COURSE, m: COURSE });
    prisma.communityMembership.findMany
      // mention validation
      .mockResolvedValueOnce([{ userId: 'm' }])
      // fan-out members
      .mockResolvedValueOnce(['a', 'b', 'c', 'author', 'm', 'creator'].map((userId) => ({ userId })));
    const ev = new PostCreatedEvent('post-9', 'author', 'comm-1', COURSE, 'GENERAL', null, 'Finished module 1!', ['m']);
    await listener.handlePostCreated(ev);

    const notified = hub.notify.mock.calls.map((c) => [c[0].userId, c[0].kind]).sort();
    expect(notified).toEqual([
      ['a', 'COMMUNITY_POST'],
      ['c', 'COMMUNITY_POST'],
      ['m', 'COMMUNITY_MENTION'],
    ]);
  });

  it('announcements go out as the creator speaking to the class', async () => {
    const { listener, hub, prisma } = setup({ a: COURSE, b: SISTER });
    prisma.communityMembership.findMany.mockResolvedValueOnce([{ userId: 'a' }, { userId: 'b' }]);
    const ev = new PostCreatedEvent('post-10', 'creator', 'comm-1', COURSE, 'ANNOUNCEMENT', 'Quiz on Friday', 'Quiz on Friday');
    await listener.handlePostCreated(ev);
    expect(hub.notify).toHaveBeenCalledTimes(1); // not the sister course's learner
    expect(hub.notify.mock.calls[0][0]).toMatchObject({
      userId: 'a',
      kind: 'COMMUNITY_ANNOUNCEMENT',
      title: 'New announcement in Coding',
    });
  });

  it('a like is a quiet bell row for the focus course only — never a push', async () => {
    const focused = setup({ owner: COURSE });
    await focused.listener.handleContentLiked(new ContentLikedEvent('liker', 'owner', 'POST', 'post-1', 'Nice post'));
    expect(focused.hub.notify).not.toHaveBeenCalled();
    expect(focused.notifications.createMany).toHaveBeenCalledWith([
      expect.objectContaining({ userId: 'owner', type: 'POST_LIKE' }),
    ]);

    const elsewhere = setup({ owner: OTHER });
    await elsewhere.listener.handleContentLiked(new ContentLikedEvent('liker', 'owner', 'POST', 'post-1', 'Nice post'));
    expect(elsewhere.notifications.createMany).not.toHaveBeenCalled();
  });
});
