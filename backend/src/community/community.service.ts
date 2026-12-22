import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProAccessService } from '../pro/pro-access.service';
import { isProEnabled } from '../pro/pro.config';
import { topicById, topicOf, type TopicId } from './community-topics';
import {
  COMMUNITY_LEVELS,
  levelForPoints,
  pointsToNextLevel,
} from './community-levels';

const MEMBER_SELECT = {
  id: true,
  fullName: true,
  avatarUrl: true,
  role: true,
  studentProfile: { select: { streakDays: true, xp: true } },
} as const;

export type MemberRow = {
  id: string;
  fullName: string;
  avatarUrl: string | null;
  isCreator: boolean;
  streakDays: number;
  xp: number;
  /** Community level (Skool's number on the avatar). */
  level?: number;
  /** Whether the viewer follows them (Members tab follow button). */
  isFollowing?: boolean;
};

/**
 * Payload for the community welcome moment, returned by completeLesson the
 * one time a learner is welcomed (see welcomeAfterLesson).
 */
export interface CommunityUnlockPayload {
  communityId: string;
  courseId: string;
  topic: string | null;
  name: string;
  courseTitle: string;
  thumbnailUrl: string | null;
  memberCount: number;
  postCount: number;
  instructor: { id: string; fullName: string; avatarUrl: string | null } | null;
  members: { id: string; fullName: string; avatarUrl: string | null }[];
  samplePost: {
    id: string;
    postType: string;
    title: string | null;
    excerpt: string;
    commentCount: number;
    likeCount: number;
    authorName: string;
    authorAvatarUrl: string | null;
  } | null;
}

/** All-time community points per member, per community (see levelsFor). */
const levelPointsCache = new Map<string, { points: Map<string, number>; expiresAt: number }>();

/** Granted community access, reused for this long (see assertMember). */
const ACCESS_CACHE_TTL_MS = 30_000;

type AccessResult = Awaited<ReturnType<CommunityService['resolveAccess']>>;
const accessCache = new Map<string, { value: AccessResult; expiresAt: number }>();
/** Checks under way, so one page's parallel requests seat a newcomer once. */
const accessPending = new Map<string, Promise<AccessResult>>();

/** A live course, as the communities need it: its topic and who teaches it. */
interface TopicCourse {
  id: string;
  topic: TopicId;
  instructorId: string;
  isOriginal: boolean;
}
/** Every live course, reread this often (a new course joins its topic by then). */
const CATALOG_TTL_MS = 60_000;

const COURSE_SELECT = {
  id: true,
  title: true,
  slug: true,
  category: true,
  thumbnailUrl: true,
  instructorId: true,
  isOriginal: true,
  instructor: { select: { id: true, fullName: true, avatarUrl: true } },
} as const;

@Injectable()
export class CommunityService {
  private readonly logger = new Logger(CommunityService.name);

  private catalog: { at: number; courses: TopicCourse[] } | null = null;

  constructor(
    private prisma: PrismaService,
    private pro: ProAccessService,
  ) {}

  // ── Topics ─────────────────────────────────────────────────────────────────

  /** Every live course with its topic and teacher. */
  private async courses(): Promise<TopicCourse[]> {
    if (this.catalog && Date.now() - this.catalog.at < CATALOG_TTL_MS) return this.catalog.courses;
    const rows = await this.prisma.course.findMany({
      where: { published: true },
      select: { id: true, title: true, category: true, instructorId: true, isOriginal: true },
    });
    const courses = rows.map((c) => ({
      id: c.id,
      topic: topicOf(c),
      instructorId: c.instructorId,
      isOriginal: !!c.isOriginal,
    }));
    this.catalog = { at: Date.now(), courses };
    return courses;
  }

  /** The topic of each of these courses (drafts included). */
  async topicsOf(courseIds: string[]): Promise<Map<string, TopicId>> {
    const out = new Map<string, TopicId>();
    const known = new Map((await this.courses()).map((c) => [c.id, c.topic]));
    const missing: string[] = [];
    for (const id of new Set(courseIds)) {
      const topic = known.get(id);
      if (topic) out.set(id, topic);
      else missing.push(id);
    }
    if (missing.length > 0) {
      const rows = await this.prisma.course.findMany({
        where: { id: { in: missing } },
        select: { id: true, title: true, category: true },
      });
      for (const c of rows) out.set(c.id, topicOf(c));
    }
    return out;
  }

  /** Everyone who teaches a live course in this community's topic (the Teacher badge). */
  async teachersOf(communityId: string): Promise<Set<string>> {
    const [community, courses] = await Promise.all([this.getCommunityById(communityId), this.courses()]);
    return new Set(courses.filter((c) => c.topic === community.topic).map((c) => c.instructorId));
  }

  /** The topic's one community, made the first time anybody needs it. */
  async communityForTopic(topic: TopicId) {
    const found = await this.prisma.community.findUnique({ where: { topic } });
    if (found) return found;
    const t = topicById(topic)!;
    return this.prisma.community.upsert({
      where: { topic },
      create: { topic, name: t.name, description: t.about },
      update: {},
    });
  }

  /**
   * The community behind a link. Links carry a course id (the course the
   * learner came from) or the topic itself; every course in a topic opens the
   * same room. `course` is the one asked for, or null for a topic link.
   */
  async getCommunityByCourseId(ref: string) {
    const topic = topicById(ref);
    if (topic) return { ...(await this.communityForTopic(topic.id)), course: null };
    const course = await this.prisma.course.findFirst({
      where: { OR: [{ id: ref }, { slug: ref }] },
      select: COURSE_SELECT,
    });
    if (!course) throw new NotFoundException('Community not found.');
    return { ...(await this.communityForTopic(topicOf(course))), course };
  }

  async getCommunityById(communityId: string) {
    const community = await this.prisma.community.findUnique({ where: { id: communityId } });
    if (!community) throw new NotFoundException('Community not found.');
    return community;
  }

  // ── Access ─────────────────────────────────────────────────────────────────

  /**
   * Core access rule for every community surface:
   *  1. platform ADMIN → in, and runs it
   *  2. already seated → in
   *  3. teaches a live course in the topic → in, and looks after the posts
   *     from their own courses (Teyro's own account runs the whole topic)
   *  4. enrolled in a course in the topic with a plan or free trial → in
   *  5. otherwise → 403 COMMUNITY_LOCKED, saying which of the two is missing
   */
  async assertMember(communityId: string, userId: string, userRole?: string) {
    // Every like, comment, vote and page runs this first; on a distant DB its
    // 2–4 sequential lookups were most of an action's latency. A granted
    // answer is reused briefly — the same trade the JWT user cache makes. A
    // refusal is never cached, so a learner who just enrolled gets in at once.
    const key = `${communityId}:${userId}:${userRole ?? ''}`;
    const hit = accessCache.get(key);
    if (hit && hit.expiresAt > Date.now()) return hit.value;

    let pending = accessPending.get(key);
    if (!pending) {
      pending = this.resolveAccess(communityId, userId, userRole).finally(() => accessPending.delete(key));
      accessPending.set(key, pending);
    }
    const value = await pending;
    accessCache.set(key, { value, expiresAt: Date.now() + ACCESS_CACHE_TTL_MS });
    if (accessCache.size > 5000) {
      const now = Date.now();
      for (const [k, v] of accessCache) if (v.expiresAt <= now) accessCache.delete(k);
    }
    return value;
  }

  /**
   * A muted member can read, like and vote, but not post or comment until
   * a teacher's mute runs out. Moderators are never muted.
   */
  assertCanWrite(membership: { mutedUntil?: Date | null } | null, isModerator: boolean) {
    if (isModerator || !membership?.mutedUntil) return;
    if (membership.mutedUntil.getTime() > Date.now()) {
      throw new ForbiddenException({
        message: `Your posting here is paused until ${membership.mutedUntil.toDateString()}.`,
        code: 'COMMUNITY_MUTED',
        mutedUntil: membership.mutedUntil,
      });
    }
  }

  /** Forget cached access for a learner (after they're removed or banned). */
  forgetAccess(communityId: string, userId: string) {
    for (const k of accessCache.keys()) if (k.startsWith(`${communityId}:${userId}:`)) accessCache.delete(k);
  }

  // Public only so the module-level cache can name its type.
  async resolveAccess(communityId: string, userId: string, userRole?: string) {
    const [community, existing, courses] = await Promise.all([
      this.getCommunityById(communityId),
      this.prisma.communityMembership.findUnique({
        where: { userId_communityId: { userId, communityId } },
      }),
      this.courses(),
    ]);
    const mine = courses.filter((c) => c.topic === community.topic && c.instructorId === userId);
    /** Courses in this topic the caller teaches: they moderate those posts. */
    const teaches = mine.map((c) => c.id);
    const runsIt = mine.some((c) => c.isOriginal);

    if (userRole === 'ADMIN') return { community, membership: existing, isModerator: true, teaches };
    if (runsIt) {
      // Seat them as ADMIN only once, not on every request they make.
      const membership =
        existing?.role === 'ADMIN' ? existing : await this.ensureMembership(communityId, userId, 'ADMIN');
      return { community, membership, isModerator: true, teaches };
    }
    if (existing) return { community, membership: existing, isModerator: existing.role === 'ADMIN', teaches };

    const standing = teaches.length > 0 ? null : await this.standing(userId);
    if (!standing || standing.topics.has(community.topic as TopicId)) {
      const membership = await this.ensureMembership(communityId, userId, 'MEMBER');
      return { community, membership, isModerator: false, teaches };
    }

    const enrolled = standing.enrolled.has(community.topic as TopicId);
    throw new ForbiddenException({
      message: enrolled
        ? 'Start your free trial or a plan and you’re in.'
        : `Pick a ${community.name} course and you’re in.`,
      code: 'COMMUNITY_LOCKED',
      /** What's missing: a course in this topic, or a running plan. */
      reason: enrolled ? 'PLAN' : 'COURSE',
      topic: community.topic,
      communityName: community.name,
      memberCount: community.memberCount,
    });
  }

  /** Powers over the whole room: Teyro's own account, a community ADMIN, or a platform admin. */
  async assertModerator(communityId: string, userId: string, userRole?: string) {
    const ctx = await this.assertMember(communityId, userId, userRole);
    if (!ctx.isModerator) {
      throw new ForbiddenException('Only the people who run this community can do that.');
    }
    return ctx;
  }

  /** Powers over one course's posts: whoever runs the room, or that course's teacher. */
  async assertCanModerate(
    post: { communityId: string | null; courseId: string | null },
    userId: string,
    userRole?: string,
  ) {
    const ctx = await this.assertMember(post.communityId!, userId, userRole);
    if (!canModerate(ctx, post.courseId)) {
      throw new ForbiddenException('Only the course’s teacher can do that.');
    }
    return ctx;
  }

  // ── Joining: the moment they enroll with a plan ────────────────────────────

  /**
   * Which topics a learner belongs in. Enrolling means picking a course with
   * a plan or free trial running (there is no free plan), so it takes both.
   * Someone still on an old per-course plan belongs in that course's topic.
   */
  private async standing(userId: string) {
    const [enrollments, entitlements, hasPro] = await Promise.all([
      this.prisma.enrollment.findMany({
        where: { userId },
        orderBy: { updatedAt: 'desc' },
        select: { course: { select: COURSE_SELECT } },
      }),
      this.prisma.courseAccessEntitlement.findMany({
        where: { userId, status: 'ACTIVE', expiresAt: { gte: new Date() } },
        select: { course: { select: COURSE_SELECT } },
      }),
      this.pro.hasPro(userId),
    ]);
    const paidUp = hasPro || !isProEnabled();
    const enrolled = new Set<TopicId>();
    const topics = new Set<TopicId>();
    /** The course they touched last in each topic: what its links open with. */
    const latest = new Map<TopicId, (typeof enrollments)[number]['course']>();
    for (const { course } of enrollments) {
      const topic = topicOf(course);
      enrolled.add(topic);
      if (paidUp) topics.add(topic);
      if (!latest.has(topic)) latest.set(topic, course);
    }
    for (const { course } of entitlements) {
      const topic = topicOf(course);
      enrolled.add(topic);
      topics.add(topic);
      if (!latest.has(topic)) latest.set(topic, course);
    }
    return { enrolled, topics, latest };
  }

  /**
   * Seats a learner in every topic they belong in. Runs when they enroll,
   * when their trial or plan starts, and whenever they open their
   * communities (which catches everyone who enrolled before this rule).
   */
  async seatLearner(userId: string) {
    const [standing, seats] = await Promise.all([
      this.standing(userId),
      this.prisma.communityMembership.findMany({
        where: { userId, community: { topic: { not: null } } },
        select: { community: { select: { topic: true } } },
      }),
    ]);
    const seated = new Set(seats.map((s) => s.community.topic));
    const missing = [...standing.topics].filter((t) => !seated.has(t));
    for (const topic of missing) {
      const community = await this.communityForTopic(topic);
      await this.ensureMembership(community.id, userId, 'MEMBER');
    }
    return { joined: missing, latest: standing.latest };
  }

  /** Idempotent membership creation; keeps the denormalized memberCount honest. */
  async ensureMembership(
    communityId: string,
    userId: string,
    role: 'MEMBER' | 'ADMIN' = 'MEMBER',
  ) {
    const membership = await this.prisma.communityMembership.upsert({
      where: { userId_communityId: { userId, communityId } },
      create: { userId, communityId, role },
      update: role === 'ADMIN' ? { role: 'ADMIN' } : {},
    });

    const count = await this.prisma.communityMembership.count({
      where: { communityId },
    });
    await this.prisma.community
      .update({ where: { id: communityId }, data: { memberCount: count } })
      .catch(() => undefined); // count refresh is best-effort

    return membership;
  }

  /**
   * Community landing payload: identity, stats, my role, faces preview.
   * `course` is the one the link named; a topic link falls back to the
   * learner's latest course in the topic.
   */
  async getOverview(
    communityId: string,
    userId: string,
    userRole?: string,
    course?: Awaited<ReturnType<CommunityService['getCommunityByCourseId']>>['course'],
  ) {
    // One round trip for everything that can ride together: with a far-away
    // DB each extra sequential query costs real seconds.
    const [access, membersPreview, postsCount, teachers, fallback] = await Promise.all([
      this.assertMember(communityId, userId, userRole),
      this.prisma.communityMembership.findMany({
        where: { communityId },
        orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }], // ADMIN first, then seniors
        take: 14,
        include: { user: { select: MEMBER_SELECT } },
      }),
      this.prisma.post.count({
        where: { communityId, status: 'ACTIVE' },
      }),
      this.teachersOf(communityId),
      course ? Promise.resolve(null) : this.standing(userId),
    ]);
    const { community, membership: effective, isModerator, teaches } = access;

    return {
      id: community.id,
      name: community.name,
      description: community.description,
      memberCount: community.memberCount,
      topic: community.topic,
      course: course ?? fallback?.latest.get(community.topic as TopicId) ?? null,
      stats: {
        totalPosts: postsCount,
        totalMembers: community.memberCount,
      },
      myMembership: effective
        ? { role: effective.role, joinedAt: effective.joinedAt }
        : { role: 'ADMIN', joinedAt: null }, // platform admin viewer
      isModerator,
      /** May post announcements and challenges: the room's host, or a teacher in it. */
      canAnnounce: isModerator || teaches.length > 0,
      teaches,
      membersPreview: membersPreview.map((m) => ({
        id: m.user.id,
        fullName: m.user.fullName,
        avatarUrl: m.user.avatarUrl,
        isCreator: teachers.has(m.user.id),
        streakDays: m.user.studentProfile?.streakDays ?? 0,
        xp: m.user.studentProfile?.xp ?? 0,
      })),
    };
  }

  /**
   * Every community the learner is in, with the course they last touched in
   * each. Opening it also seats them anywhere they belong but aren't yet.
   */
  async getMyCommunities(userId: string) {
    const { latest } = await this.seatLearner(userId);
    const [rows, courses] = await Promise.all([
      this.prisma.$queryRaw<{
        id: string;
        name: string;
        topic: TopicId;
        memberCount: number;
        role: string;
        totalPosts: number;
      }[]>(Prisma.sql`
        SELECT
          cm."id", cm."name", cm."topic", cm."memberCount", m."role",
          (
            SELECT COUNT(*)::int FROM posts p
            WHERE p."communityId" = cm."id" AND p."status" = 'ACTIVE'
          ) AS "totalPosts"
        FROM "community_memberships" m
        JOIN "communities" cm ON cm."id" = m."communityId"
        WHERE m."userId" = ${userId} AND cm."topic" IS NOT NULL
        ORDER BY m."joinedAt" ASC
      `),
      this.courses(),
    ]);
    // Most recently studied topic first; the rest keep the order they joined in.
    const order = [...latest.keys()];
    const rank = (t: TopicId) => (order.includes(t) ? order.indexOf(t) : order.length);
    const teaching = new Set(courses.filter((c) => c.instructorId === userId).map((c) => c.topic));

    return {
      communities: [...rows]
        .sort((a, b) => rank(a.topic) - rank(b.topic))
        .map((r) => {
          const course = latest.get(r.topic);
          return {
            id: r.id,
            name: r.name,
            topic: r.topic,
            memberCount: r.memberCount,
            totalPosts: r.totalPosts,
            isModerator: r.role === 'ADMIN' || teaching.has(r.topic),
            course: course
              ? {
                  id: course.id,
                  title: course.title,
                  thumbnailUrl: course.thumbnailUrl,
                  instructorId: course.instructorId,
                }
              : null,
          };
        }),
    };
  }

  async getMembers(
    communityId: string,
    opts: { page?: number; pageSize?: number; q?: string } = {},
    viewer?: { id: string; role?: string },
  ) {
    // Only members see who else is in a private community. (This used to
    // check only that the community existed.)
    if (viewer) await this.assertMember(communityId, viewer.id, viewer.role);
    else await this.getCommunityById(communityId);
    const page = Math.max(1, opts.page ?? 1);
    const pageSize = Math.min(50, Math.max(1, opts.pageSize ?? 20));
    const where: Prisma.CommunityMembershipWhereInput = {
      communityId,
      ...(opts.q
        ? { user: { fullName: { contains: opts.q, mode: 'insensitive' } } }
        : {}),
    };

    const [total, rows] = await Promise.all([
      this.prisma.communityMembership.count({ where }),
      this.prisma.communityMembership.findMany({
        where,
        orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }], // ADMIN first
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { user: { select: MEMBER_SELECT } },
      }),
    ]);

    const ids = rows.map((m) => m.user.id);
    const [levels, teachers, follows] = await Promise.all([
      this.levelsFor(communityId, ids),
      this.teachersOf(communityId),
      viewer && ids.length > 0
        ? this.prisma.userFollow.findMany({
            where: { followerId: viewer.id, followingId: { in: ids } },
            select: { followingId: true },
          })
        : Promise.resolve([] as { followingId: string }[]),
    ]);
    const followed = new Set(follows.map((f) => f.followingId));

    const members: MemberRow[] = rows.map((m) => ({
      id: m.user.id,
      fullName: m.user.fullName,
      avatarUrl: m.user.avatarUrl,
      isCreator: teachers.has(m.user.id),
      streakDays: m.user.studentProfile?.streakDays ?? 0,
      xp: m.user.studentProfile?.xp ?? 0,
      level: levels.get(m.user.id) ?? 1,
      isFollowing: followed.has(m.user.id),
    }));

    return { total, page, pageSize, members };
  }

  /**
   * Recent-commenter facepile + "new comment 2h ago" line for a page of posts.
   *
   * Card design borrows Skool's: the strongest signal that a thread is alive
   * is *who* is in it and *how recently*, not the raw comment count. One
   * windowed query covers the whole page — a per-post query would be N+1.
   */
  /**
   * Each member's Skool-style level (from all-time community points), for the
   * number on their avatar. The whole community's points come from one query,
   * reused for a minute: levels move slowly, and a post list asks for many
   * authors at once.
   */
  async levelsFor(communityId: string, userIds: string[]): Promise<Map<string, number>> {
    const out = new Map<string, number>();
    if (userIds.length === 0) return out;
    let cached = levelPointsCache.get(communityId);
    if (!cached || cached.expiresAt <= Date.now()) {
      const rows = await this.prisma.$queryRaw<{ userId: string; points: number }[]>(Prisma.sql`
        WITH scoped_posts AS (
          SELECT p."id", p."userId" FROM "posts" p
          WHERE p."communityId" = ${communityId} AND p."status" = 'ACTIVE'
        ),
        scoped_comments AS (
          SELECT c."id", c."userId" FROM "comments" c
          JOIN scoped_posts sp ON sp."id" = c."postId"
          WHERE c."status" = 'ACTIVE'
        ),
        contributions AS (
          SELECT sp."userId" AS "userId", 3 AS pts FROM scoped_posts sp
          UNION ALL
          SELECT sc."userId", 1 FROM scoped_comments sc
          UNION ALL
          SELECT sp."userId", 2 FROM "likes" l JOIN scoped_posts sp ON sp."id" = l."entityId"
          WHERE l."entityType" = 'POST' AND l."userId" <> sp."userId"
          UNION ALL
          SELECT sc."userId", 1 FROM "likes" l JOIN scoped_comments sc ON sc."id" = l."entityId"
          WHERE l."entityType" = 'COMMENT' AND l."userId" <> sc."userId"
        )
        SELECT "userId", SUM(pts)::int AS "points" FROM contributions GROUP BY "userId"
      `);
      cached = { points: new Map(rows.map((r) => [r.userId, r.points])), expiresAt: Date.now() + 60_000 };
      levelPointsCache.set(communityId, cached);
    }
    for (const id of userIds) out.set(id, levelForPoints(cached.points.get(id) ?? 0).level);
    return out;
  }

  async getPostDiscussion(postIds: string[]) {
    const empty = new Map<
      string,
      {
        lastCommentAt: Date | null;
        commenters: { id: string; fullName: string; avatarUrl: string | null }[];
      }
    >();
    if (postIds.length === 0) return empty;

    const rows = await this.prisma.$queryRaw<
      {
        postId: string;
        userId: string;
        fullName: string;
        avatarUrl: string | null;
        lastAt: Date;
      }[]
    >(Prisma.sql`
      SELECT t."postId", t."userId", u."fullName", u."avatarUrl", t."lastAt"
      FROM (
        SELECT
          c."postId",
          c."userId",
          MAX(c."createdAt") AS "lastAt",
          ROW_NUMBER() OVER (
            PARTITION BY c."postId" ORDER BY MAX(c."createdAt") DESC
          ) AS rn
        FROM "comments" c
        WHERE c."postId" IN (${Prisma.join(postIds)}) AND c."status" = 'ACTIVE'
        GROUP BY c."postId", c."userId"
      ) t
      JOIN "User" u ON u."id" = t."userId"
      WHERE t.rn <= 5
      ORDER BY t."postId", t."lastAt" DESC
    `);

    for (const r of rows) {
      const entry = empty.get(r.postId) ?? { lastCommentAt: null, commenters: [] };
      // Rows arrive newest-first per post, so the first one carries the
      // post's most recent activity.
      if (!entry.lastCommentAt) entry.lastCommentAt = r.lastAt;
      entry.commenters.push({
        id: r.userId,
        fullName: r.fullName,
        avatarUrl: r.avatarUrl,
      });
      empty.set(r.postId, entry);
    }
    return empty;
  }

  // ── The welcome ────────────────────────────────────────────────────────────

  /**
   * They joined when they enrolled; the first lesson they finish after that
   * is when Tey shows them around, once per community. Returns the payload
   * for that moment, and null every other time.
   */
  async welcomeAfterLesson(courseId: string, userId: string): Promise<CommunityUnlockPayload | null> {
    try {
      const { course, ...community } = await this.getCommunityByCourseId(courseId);
      if (!course) return null;
      const seat =
        (await this.prisma.communityMembership.findUnique({
          where: { userId_communityId: { userId, communityId: community.id } },
          select: { welcomedAt: true },
        })) ??
        // Enrolled with a plan but never seated (from before this rule).
        ((await this.seatLearner(userId)).joined.includes(topicOf(course)) ? { welcomedAt: null } : null);
      if (!seat || seat.welcomedAt) return null;

      const claimed = await this.prisma.communityMembership.updateMany({
        where: { userId, communityId: community.id, welcomedAt: null },
        data: { welcomedAt: new Date() },
      });
      if (claimed.count === 0) return null; // two lessons finishing at once: one welcome

      // Faces + a real question make the welcome concrete rather than generic.
      const [faces, sampleQuestion, postCount, fresh] = await Promise.all([
        this.prisma.communityMembership.findMany({
          where: { communityId: community.id, userId: { not: userId } },
          orderBy: [{ role: 'asc' }, { joinedAt: 'desc' }],
          take: 6,
          select: { user: { select: { id: true, fullName: true, avatarUrl: true } } },
        }),
        this.prisma.post.findFirst({
          where: {
            communityId: community.id,
            status: 'ACTIVE',
            postType: { in: ['QUESTION', 'DISCUSSION', 'WIN'] },
          },
          orderBy: { lastActivityAt: 'desc' },
          select: {
            id: true,
            title: true,
            contentText: true,
            postType: true,
            commentCount: true,
            likeCount: true,
            user: { select: { fullName: true, avatarUrl: true } },
          },
        }),
        this.prisma.post.count({ where: { communityId: community.id, status: 'ACTIVE' } }),
        this.prisma.community.findUnique({ where: { id: community.id }, select: { memberCount: true } }),
      ]);

      return {
        communityId: community.id,
        courseId: course.id,
        topic: community.topic,
        name: community.name,
        courseTitle: course.title,
        thumbnailUrl: course.thumbnailUrl,
        memberCount: fresh?.memberCount ?? community.memberCount,
        postCount,
        instructor: course.instructor,
        members: faces.map((f) => ({
          id: f.user.id,
          fullName: f.user.fullName,
          avatarUrl: f.user.avatarUrl,
        })),
        samplePost: sampleQuestion
          ? {
              id: sampleQuestion.id,
              postType: sampleQuestion.postType,
              title: sampleQuestion.title,
              excerpt: sampleQuestion.contentText.slice(0, 180),
              commentCount: sampleQuestion.commentCount,
              likeCount: sampleQuestion.likeCount,
              authorName: sampleQuestion.user?.fullName ?? 'A learner',
              authorAvatarUrl: sampleQuestion.user?.avatarUrl ?? null,
            }
          : null,
      };
    } catch (err) {
      // Never let the community get in the way of finishing a lesson.
      this.logger.warn(`Community welcome failed for course ${courseId}`, err as Error);
      return null;
    }
  }

  // ── Leaderboards ───────────────────────────────────────────────────────────

  /**
   * Community points measure *showing up for other learners*, not learning:
   *   post authored            +3
   *   comment authored         +1
   *   like received on post    +2
   *   like received on comment +1
   * Self-likes never pay. Every contribution is windowed by the timestamp of
   * the action itself (the like, not the post it landed on), so a two-month-old
   * post that gets liked today scores in this week's board — same as Skool.
   *
   * One SQL round trip returns the whole board; the caller's own row is derived
   * from it in JS rather than costing a second ranked query.
   */
  async getLeaderboard(
    communityId: string,
    viewerId: string,
    opts: { window?: LeaderboardWindow; limit?: number } = {},
  ) {
    const window: LeaderboardWindow = opts.window ?? '30d';
    const limit = Math.min(100, Math.max(3, opts.limit ?? 30));
    const since = windowStart(window);

    const teachers = await this.teachersOf(communityId);
    const rows = await this.prisma.$queryRaw<
      {
        userId: string;
        fullName: string;
        avatarUrl: string | null;
        streakDays: number | null;
        points: number;
      }[]
    >(Prisma.sql`
      WITH scoped_posts AS (
        SELECT p."id", p."userId", p."createdAt"
        FROM "posts" p
        WHERE p."communityId" = ${communityId} AND p."status" = 'ACTIVE'
      ),
      scoped_comments AS (
        SELECT c."id", c."userId", c."createdAt"
        FROM "comments" c
        JOIN scoped_posts sp ON sp."id" = c."postId"
        WHERE c."status" = 'ACTIVE'
      ),
      contributions AS (
        SELECT sp."userId" AS "userId", 3 AS pts
        FROM scoped_posts sp
        WHERE ${since}::timestamptz IS NULL OR sp."createdAt" >= ${since}::timestamptz
        UNION ALL
        SELECT sc."userId", 1
        FROM scoped_comments sc
        WHERE ${since}::timestamptz IS NULL OR sc."createdAt" >= ${since}::timestamptz
        UNION ALL
        SELECT sp."userId", 2
        FROM "likes" l
        JOIN scoped_posts sp ON sp."id" = l."entityId"
        WHERE l."entityType" = 'POST'
          AND l."userId" <> sp."userId"
          AND (${since}::timestamptz IS NULL OR l."createdAt" >= ${since}::timestamptz)
        UNION ALL
        SELECT sc."userId", 1
        FROM "likes" l
        JOIN scoped_comments sc ON sc."id" = l."entityId"
        WHERE l."entityType" = 'COMMENT'
          AND l."userId" <> sc."userId"
          AND (${since}::timestamptz IS NULL OR l."createdAt" >= ${since}::timestamptz)
      )
      SELECT
        u."id"          AS "userId",
        u."fullName"    AS "fullName",
        u."avatarUrl"   AS "avatarUrl",
        prof."streakDays" AS "streakDays",
        SUM(c.pts)::int AS "points"
      FROM contributions c
      JOIN "User" u ON u."id" = c."userId"
      JOIN "community_memberships" m
        ON m."userId" = u."id" AND m."communityId" = ${communityId}
      LEFT JOIN "student_profiles" prof ON prof."userId" = u."id"
      GROUP BY u."id", u."fullName", u."avatarUrl", prof."streakDays"
      HAVING SUM(c.pts) > 0
      ORDER BY "points" DESC, u."fullName" ASC
    `);

    const entries = rows.map((r, i) => ({
      rank: i + 1,
      userId: r.userId,
      fullName: r.fullName,
      avatarUrl: r.avatarUrl,
      isCreator: teachers.has(r.userId),
      streakDays: r.streakDays ?? 0,
      points: r.points,
    }));

    const mine = entries.find((e) => e.userId === viewerId) ?? null;

    return {
      window,
      entries: entries.slice(0, limit),
      /** Total scored members — the returned board is truncated, this is not. */
      scoredMembers: entries.length,
      me: mine ? { rank: mine.rank, points: mine.points } : { rank: null, points: 0 },
    };
  }

  /**
   * The Leaderboards tab payload: all three windows plus the caller's level
   * card. Four ranked queries would be four sequential round trips against a
   * far-away Supabase, so they fire together.
   */
  async getLeaderboardBundle(communityId: string, viewerId: string, userRole?: string) {
    await this.assertMember(communityId, viewerId, userRole);

    const [weekly, monthly, allTime, distribution] = await Promise.all([
      this.getLeaderboard(communityId, viewerId, { window: '7d', limit: 30 }),
      this.getLeaderboard(communityId, viewerId, { window: '30d', limit: 30 }),
      this.getLeaderboard(communityId, viewerId, { window: 'all', limit: 30 }),
      this.getLevelDistribution(communityId),
    ]);

    const myPoints = allTime.me.points;
    const level = levelForPoints(myPoints);

    return {
      weekly,
      monthly,
      allTime,
      me: {
        points: myPoints,
        level: level.level,
        levelName: level.name,
        pointsToNextLevel: pointsToNextLevel(myPoints),
        /** 0–1 fill of the ring drawn around the avatar. */
        levelProgress: levelProgressFraction(myPoints),
      },
      levels: COMMUNITY_LEVELS.map((rung) => ({
        level: rung.level,
        name: rung.name,
        minPoints: rung.minPoints,
        unlocks: rung.unlocks,
        /** Share of members sitting at this rung, whole percent. */
        memberPct: distribution[rung.level] ?? 0,
      })),
    };
  }

  /**
   * Percentage of members at each rung. Members with zero points never appear
   * in the scored CTE, so they are folded back in as level 1 — otherwise a
   * community of lurkers would report "0% of members" on every rung including
   * the one they are actually standing on.
   */
  private async getLevelDistribution(communityId: string): Promise<Record<number, number>> {
    const [scored, memberCount] = await Promise.all([
      this.prisma.$queryRaw<{ userId: string; points: number }[]>(Prisma.sql`
        WITH scoped_posts AS (
          SELECT p."id", p."userId" FROM "posts" p
          WHERE p."communityId" = ${communityId} AND p."status" = 'ACTIVE'
        ),
        scoped_comments AS (
          SELECT c."id", c."userId" FROM "comments" c
          JOIN scoped_posts sp ON sp."id" = c."postId"
          WHERE c."status" = 'ACTIVE'
        ),
        contributions AS (
          SELECT sp."userId" AS "userId", 3 AS pts FROM scoped_posts sp
          UNION ALL SELECT sc."userId", 1 FROM scoped_comments sc
          UNION ALL
          SELECT sp."userId", 2 FROM "likes" l
          JOIN scoped_posts sp ON sp."id" = l."entityId"
          WHERE l."entityType" = 'POST' AND l."userId" <> sp."userId"
          UNION ALL
          SELECT sc."userId", 1 FROM "likes" l
          JOIN scoped_comments sc ON sc."id" = l."entityId"
          WHERE l."entityType" = 'COMMENT' AND l."userId" <> sc."userId"
        )
        SELECT c."userId" AS "userId", SUM(c.pts)::int AS "points"
        FROM contributions c
        JOIN "community_memberships" m
          ON m."userId" = c."userId" AND m."communityId" = ${communityId}
        GROUP BY c."userId"
      `),
      this.prisma.communityMembership.count({ where: { communityId } }),
    ]);

    const counts: Record<number, number> = {};
    for (const row of scored) {
      const lvl = levelForPoints(row.points).level;
      counts[lvl] = (counts[lvl] ?? 0) + 1;
    }
    counts[1] = (counts[1] ?? 0) + Math.max(0, memberCount - scored.length);

    const total = Math.max(1, memberCount);
    const pct: Record<number, number> = {};
    for (const rung of COMMUNITY_LEVELS) {
      pct[rung.level] = Math.round(((counts[rung.level] ?? 0) / total) * 100);
    }
    return pct;
  }
}

/** Whether this caller looks after posts from `courseId` (see resolveAccess). */
export function canModerate(
  ctx: { isModerator: boolean; teaches?: string[] },
  courseId: string | null | undefined,
): boolean {
  return ctx.isModerator || (!!courseId && !!ctx.teaches?.includes(courseId));
}

export type LeaderboardWindow = '7d' | '30d' | 'all';

/** Inclusive lower bound for a window, or null for all-time. */
function windowStart(window: LeaderboardWindow): Date | null {
  if (window === 'all') return null;
  const days = window === '7d' ? 7 : 30;
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

/** How far through the current rung a point total sits (0–1). */
function levelProgressFraction(points: number): number {
  const current = levelForPoints(points);
  const next = COMMUNITY_LEVELS.find((r) => r.level === current.level + 1);
  if (!next) return 1;
  const span = next.minPoints - current.minPoints;
  if (span <= 0) return 1;
  return Math.max(0, Math.min(1, (points - current.minPoints) / span));
}
