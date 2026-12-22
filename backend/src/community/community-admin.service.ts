import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CommunityService } from './community.service';
import { topicOf } from './community-topics';

export type QueueTab = 'questions' | 'recent' | 'pinned' | 'announcements';
const QUEUE_TABS: QueueTab[] = ['questions', 'recent', 'pinned', 'announcements'];
export const MUTE_DAYS = [1, 7, 30] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * A topic's community covers many courses, so in the studio a creator sees
 * THEIR part of it: the questions, posts and learners of one course they
 * teach. Pin, lock, remove, reply and announcements reuse the community's own
 * endpoints, which already treat them as the moderator of those posts.
 *
 * Every method checks the caller teaches that course (or is a platform admin).
 */
@Injectable()
export class CommunityAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly communities: CommunityService,
  ) {}

  /** Each course the creator teaches, with its community and what needs them. */
  async listManaged(creatorId: string) {
    const courses = await this.prisma.course.findMany({
      where: { instructorId: creatorId, published: true },
      select: { id: true, title: true, category: true, thumbnailUrl: true, published: true },
    });
    const weekAgo = new Date(Date.now() - 7 * DAY_MS);
    const rows = await Promise.all(
      courses.map(async (course) => {
        const community = await this.communities.communityForTopic(topicOf(course));
        const learners = membersOf(community.id, course.id);
        const [members, postsThisWeek, unanswered, muted, access] = await Promise.all([
          this.prisma.communityMembership.count({ where: learners }),
          this.prisma.post.count({
            where: { communityId: community.id, courseId: course.id, status: 'ACTIVE', createdAt: { gte: weekAgo } },
          }),
          this.prisma.post.count({ where: this.unansweredWhere(course.id, creatorId) }),
          this.prisma.communityMembership.count({ where: { ...learners, mutedUntil: { gt: new Date() } } }),
          this.communities.assertMember(community.id, creatorId),
        ]);
        return {
          id: community.id,
          name: community.name,
          description: community.description,
          /** Learners of this course who are in the community. */
          members,
          totalMembers: community.memberCount,
          /** Only whoever runs the whole topic edits its About text. */
          canEditAbout: access.isModerator,
          course,
          postsThisWeek,
          unanswered,
          muted,
        };
      }),
    );
    return rows.sort((a, b) => b.members - a.members);
  }

  /** The course being looked after, once we know the caller teaches it and it lives in this community. */
  private async managed(user: { id: string; role?: string }, communityId: string, courseId: string | undefined) {
    const course = courseId
      ? await this.prisma.course.findUnique({
          where: { id: courseId },
          select: { id: true, title: true, category: true, instructorId: true },
        })
      : null;
    if (!course) throw new NotFoundException('Course not found.');
    if (course.instructorId !== user.id && user.role !== 'ADMIN') {
      throw new ForbiddenException('You can only look after your own courses.');
    }
    const community = await this.communities.getCommunityById(communityId);
    if (community.topic !== topicOf(course)) throw new NotFoundException('That course is in another community.');
    return course;
  }

  /** A moderation list. `questions` = questions without the creator's reply, oldest waiting first. */
  async queue(user: { id: string; role?: string }, communityId: string, courseId: string | undefined, tab: string, page = 1) {
    const { instructorId: creatorId, id } = await this.managed(user, communityId, courseId);
    const which: QueueTab = (QUEUE_TABS as string[]).includes(tab) ? (tab as QueueTab) : 'questions';
    const pageSize = 20;
    const mine: Prisma.PostWhereInput = { communityId, courseId: id, status: 'ACTIVE' };
    const where: Prisma.PostWhereInput =
      which === 'questions'
        ? this.unansweredWhere(id, creatorId)
        : which === 'pinned'
          ? { ...mine, isPinned: true }
          : which === 'announcements'
            ? { ...mine, postType: { in: ['ANNOUNCEMENT', 'CHALLENGE'] } }
            : mine;
    const [total, posts] = await Promise.all([
      this.prisma.post.count({ where }),
      this.prisma.post.findMany({
        where,
        orderBy: which === 'questions' ? { createdAt: 'asc' } : { createdAt: 'desc' },
        skip: (Math.max(1, page) - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          postType: true,
          title: true,
          contentText: true,
          images: true,
          isPinned: true,
          isLocked: true,
          likeCount: true,
          commentCount: true,
          createdAt: true,
          lastActivityAt: true,
          user: { select: { id: true, fullName: true, avatarUrl: true } },
          lesson: { select: { id: true, title: true } },
          comments: { where: { userId: creatorId, status: 'ACTIVE' }, select: { id: true }, take: 1 },
        },
      }),
    ]);
    return {
      tab: which,
      total,
      page,
      pageSize,
      posts: posts.map((p) => ({
        id: p.id,
        postType: p.postType,
        title: p.title,
        excerpt: p.contentText.slice(0, 280),
        imageCount: p.images?.length ?? 0,
        isPinned: p.isPinned,
        isLocked: p.isLocked,
        likeCount: p.likeCount,
        commentCount: p.commentCount,
        createdAt: p.createdAt,
        lastActivityAt: p.lastActivityAt,
        author: { ...p.user, isCreator: p.user.id === creatorId },
        lesson: p.lesson,
        answeredByYou: p.comments.length > 0,
      })),
    };
  }

  /** Members with their community level, newest first; muted ones flagged. */
  async members(
    user: { id: string; role?: string },
    communityId: string,
    courseId: string | undefined,
    opts: { search?: string; filter?: string; page?: number },
  ) {
    const course = await this.managed(user, communityId, courseId);
    const pageSize = 30;
    const page = Math.max(1, opts.page ?? 1);
    const search = opts.search?.trim().slice(0, 60);
    const where: Prisma.CommunityMembershipWhereInput = {
      ...membersOf(communityId, course.id, search),
      ...(opts.filter === 'muted' ? { mutedUntil: { gt: new Date() } } : {}),
    };
    const [total, rows] = await Promise.all([
      this.prisma.communityMembership.count({ where }),
      this.prisma.communityMembership.findMany({
        where,
        orderBy: [{ role: 'asc' }, { joinedAt: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          role: true,
          joinedAt: true,
          mutedUntil: true,
          // PRIVACY PROJECTION — identity only, never contact details
          user: {
            select: {
              id: true,
              fullName: true,
              avatarUrl: true,
              profile: { select: { username: true } },
              studentProfile: { select: { streakDays: true } },
            },
          },
        },
      }),
    ]);
    const levels = await this.communities.levelsFor(
      communityId,
      rows.map((r) => r.user.id),
    );
    const now = Date.now();
    return {
      total,
      page,
      pageSize,
      members: rows.map((r) => ({
        id: r.user.id,
        fullName: r.user.fullName,
        avatarUrl: r.user.avatarUrl,
        username: r.user.profile?.username ?? null,
        streakDays: r.user.studentProfile?.streakDays ?? 0,
        level: levels.get(r.user.id) ?? 1,
        isCreator: r.user.id === course.instructorId,
        joinedAt: r.joinedAt,
        mutedUntil: r.mutedUntil && r.mutedUntil.getTime() > now ? r.mutedUntil : null,
      })),
    };
  }

  /** Pause a member's posting for 1, 7 or 30 days; `days: null` lifts it. */
  async mute(user: { id: string; role?: string }, communityId: string, memberId: string, days: number | null) {
    // Whoever runs the room can mute anyone; a teacher, only their own learners.
    const { isModerator, teaches } = await this.communities.assertMember(communityId, user.id, user.role);
    if (!isModerator) {
      const learner = teaches.length
        ? await this.prisma.enrollment.findFirst({
            where: { userId: memberId, courseId: { in: teaches } },
            select: { id: true },
          })
        : null;
      if (!learner) throw new ForbiddenException('You can only mute learners in your own courses.');
    }
    if (days !== null && !(MUTE_DAYS as readonly number[]).includes(days)) {
      throw new BadRequestException('Mute for 1, 7 or 30 days.');
    }
    const membership = await this.prisma.communityMembership.findUnique({
      where: { userId_communityId: { userId: memberId, communityId } },
      select: { role: true },
    });
    if (!membership) throw new NotFoundException('Member not found.');
    if (membership.role === 'ADMIN' || (await this.communities.teachersOf(communityId)).has(memberId)) {
      throw new BadRequestException("A teacher can't be muted.");
    }
    const mutedUntil = days === null ? null : new Date(Date.now() + days * DAY_MS);
    await this.prisma.communityMembership.update({
      where: { userId_communityId: { userId: memberId, communityId } },
      data: { mutedUntil },
    });
    // Their cached access carries the old membership row; drop it so the
    // mute (or its lifting) applies to their very next post.
    this.communities.forgetAccess(communityId, memberId);
    return { id: memberId, mutedUntil };
  }

  /** The community's About text. */
  async update(user: { id: string; role?: string }, communityId: string, description: string) {
    await this.communities.assertModerator(communityId, user.id, user.role);
    const updated = await this.prisma.community.update({
      where: { id: communityId },
      data: { description: description.trim() || null },
      select: { id: true, description: true },
    });
    return updated;
  }

  private unansweredWhere(courseId: string, creatorId: string): Prisma.PostWhereInput {
    return {
      courseId,
      communityId: { not: null },
      postType: 'QUESTION',
      status: 'ACTIVE',
      userId: { not: creatorId },
      createdAt: { gte: new Date(Date.now() - 60 * DAY_MS) },
      comments: { none: { userId: creatorId, status: 'ACTIVE' } },
    };
  }
}

/** The members of a topic's community who take one course in it. */
function membersOf(communityId: string, courseId: string, search?: string): Prisma.CommunityMembershipWhereInput {
  return {
    communityId,
    user: {
      enrollments: { some: { courseId } },
      ...(search ? { fullName: { contains: search, mode: 'insensitive' } } : {}),
    },
  };
}
