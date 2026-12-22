import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/**
 * One inbox, two audiences. A creator is often a learner too, so the studio
 * bell reads only studio rows (STUDIO_* plus course-review COURSE_*) and the
 * learner bell reads everything else. Omitting the scope reads both.
 */
export type NotificationScope = 'creator' | 'learner';

const STUDIO_TYPES = {
  OR: [{ type: { startsWith: 'STUDIO_' } }, { type: { startsWith: 'COURSE_' } }],
};

export function scopeWhere(scope?: NotificationScope) {
  if (scope === 'creator') return STUDIO_TYPES;
  if (scope === 'learner') return { NOT: STUDIO_TYPES };
  return {};
}

export interface CreateNotificationInput {
  userId: string; // recipient
  actorId?: string | null; // who triggered it
  type: string;
  entityType?: string | null;
  entityId?: string | null;
  title?: string | null;
  body?: string | null;
  deepLink?: string | null;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private prisma: PrismaService) {}

  /**
   * Fans out notification rows in one insert. Never throws — a failed
   * fanout must not break the action that triggered it.
   */
  async createMany(rows: CreateNotificationInput[]): Promise<void> {
    if (rows.length === 0) return;
    try {
      // Dedupe (recipient, type, entity) — e.g. an announcement mention shouldn't double-notify
      const seen = new Set<string>();
      const unique = rows.filter((r) => {
        const key = `${r.userId}:${r.type}:${r.entityId ?? ''}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      await this.prisma.notification.createMany({
        data: unique.map((r) => ({
          userId: r.userId,
          actorId: r.actorId ?? null,
          type: r.type,
          entityType: r.entityType ?? null,
          entityId: r.entityId ?? null,
          title: r.title ?? null,
          body: r.body ?? null,
          deepLink: r.deepLink ?? null,
        })),
        skipDuplicates: true,
      });
    } catch (err) {
      this.logger.error('Notification fanout failed', err as Error);
    }
  }

  /** Paginated inbox, newest first. */
  async list(
    userId: string,
    opts: { page?: number; pageSize?: number; unreadOnly?: boolean; scope?: NotificationScope } = {},
  ) {
    const page = Math.max(1, opts.page ?? 1);
    const pageSize = Math.min(50, Math.max(1, opts.pageSize ?? 20));
    const where = {
      userId,
      ...(opts.unreadOnly ? { isRead: false } : {}),
      ...scopeWhere(opts.scope),
    };

    const [total, items] = await Promise.all([
      this.prisma.notification.count({ where }),
      this.prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          actor: { select: { id: true, fullName: true, avatarUrl: true } },
        },
      }),
    ]);

    return { total, page, pageSize, items: await this.withDestinations(items) };
  }

  /**
   * Attaches the in-app destination to every row.
   *
   * The bell used to resolve this on click: fetch the comment to find its
   * post, then fetch the post to find its course — two sequential round trips
   * standing between a tap and a page. Both answers are joins the server can
   * do for the whole page at once, so the client just follows a URL.
   *
   * Rows whose target has since been deleted come back with `url: null`; the
   * bell shows them as read-only rather than sending anyone to a dead link.
   */
  private async withDestinations<
    T extends {
      type: string;
      entityType: string | null;
      entityId: string | null;
      deepLink: string | null;
    },
  >(items: T[]): Promise<(T & { url: string | null })[]> {
    // Tey's rows carry a destination validated at send time.
    const needsLookup = items.filter(
      (n) =>
        !n.deepLink &&
        n.entityId &&
        (n.entityType === 'POST' || n.entityType === 'COMMENT'),
    );
    if (needsLookup.length === 0) {
      return items.map((n) => ({ ...n, url: n.deepLink ?? null }));
    }

    const commentIds = needsLookup
      .filter((n) => n.entityType === 'COMMENT')
      .map((n) => n.entityId as string);

    // comment id → post id
    const comments = commentIds.length
      ? await this.prisma.comment.findMany({
          where: { id: { in: commentIds } },
          select: { id: true, postId: true },
        })
      : [];
    const commentToPost = new Map(comments.map((c) => [c.id, c.postId]));

    const postIds = new Set<string>();
    for (const n of needsLookup) {
      const id =
        n.entityType === 'COMMENT'
          ? commentToPost.get(n.entityId as string)
          : (n.entityId as string);
      if (id) postIds.add(id);
    }

    // post id → the course it came from, or its community's topic
    const posts = postIds.size
      ? await this.prisma.post.findMany({
          where: { id: { in: [...postIds] }, status: 'ACTIVE' },
          select: { id: true, courseId: true, community: { select: { topic: true } } },
        })
      : [];
    const postToCourse = new Map(
      posts.map((p) => [p.id, p.courseId ?? p.community?.topic ?? null]),
    );

    return items.map((n) => {
      if (n.deepLink) return { ...n, url: n.deepLink };
      if (
        !n.entityId ||
        (n.entityType !== 'POST' && n.entityType !== 'COMMENT')
      ) {
        return { ...n, url: null };
      }
      const postId =
        n.entityType === 'COMMENT' ? commentToPost.get(n.entityId) : n.entityId;
      const courseId = postId ? postToCourse.get(postId) : null;
      return {
        ...n,
        url:
          postId && courseId
            ? `/dashboard/community/${courseId}/p/${postId}`
            : null,
      };
    });
  }

  async getUnreadCount(userId: string, scope?: NotificationScope): Promise<{ unreadCount: number }> {
    const unreadCount = await this.prisma.notification.count({
      where: { userId, isRead: false, ...scopeWhere(scope) },
    });
    return { unreadCount };
  }

  /**
   * Marks notifications read. With `ids` → only those (must belong to the
   * caller); without → everything unread.
   */
  async markRead(userId: string, ids?: string[], scope?: NotificationScope): Promise<{ success: true }> {
    const where = {
      userId,
      isRead: false,
      // "Mark all read" in one bell must not clear the other bell's rows.
      ...(ids && ids.length > 0 ? { id: { in: ids } } : scopeWhere(scope)),
    };

    await this.prisma.notification.updateMany({
      where,
      data: { isRead: true },
    });
    return { success: true };
  }
}
