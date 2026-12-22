import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { resolveLocalNow } from '../tey/state/local-time.util';
import { BuddyService } from './buddy.service';
import { scoreMatch } from './match';
import { isPhoto } from '../avatar/avatar.constants';
import { COHORT_WINDOW_DAYS, MAX_BUDDIES } from './network.constants';

const DAY_MS = 86_400_000;
/** The class is everyone who signed up in this many days. */
const CLASS_WINDOW_DAYS = 7;
const CLASS_LIMIT = 50;

interface CandidateRow {
  id: string;
  fullName: string | null;
  avatar: string | null;
  timezone: string | null;
  timezoneOffsetMinutes: number | null;
  courseId: string;
  courseTitle: string;
  createdAt: Date;
  myCreatedAt: Date;
  progress: number;
  myProgress: number;
  lastActiveAt: Date | null;
  preferredHour: number | null;
  buddyCount: number;
}

/**
 * The people layer beyond your buddies: matching you with a new one, and
 * your cohort (docs/TEYRO_NETWORK_PLAN.md §2, §6).
 */
@Injectable()
export class PeopleService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly buddies: BuddyService,
  ) {}

  /**
   * "Find me a study buddy": score every classmate (one query), send the best
   * one a request, and say why it's them.
   */
  async findMatch(userId: string) {
    const [me, myPrefs, rows] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId }, select: { timezone: true, timezoneOffsetMinutes: true } }),
      this.prisma.teyNotificationPrefs.findUnique({ where: { userId }, select: { preferredHour: true } }),
      this.prisma.$queryRaw<CandidateRow[]>(Prisma.sql`
        WITH mine AS (
          SELECT e."courseId", e."createdAt", e.progress, c.title
          FROM "Enrollment" e JOIN "Course" c ON c.id = e."courseId"
          WHERE e."userId" = ${userId}
        ),
        linked AS (
          SELECT "requesterId" AS id FROM study_buddies WHERE "addresseeId" = ${userId}
          UNION SELECT "addresseeId" FROM study_buddies WHERE "requesterId" = ${userId}
          UNION SELECT "blockedId" FROM user_blocks WHERE "blockerId" = ${userId}
          UNION SELECT "blockerId" FROM user_blocks WHERE "blockedId" = ${userId}
        )
        SELECT u.id, u."fullName", COALESCE(p."avatarUrl", u."avatarUrl") AS avatar,
               u.timezone, u."timezoneOffsetMinutes",
               o."courseId", m.title AS "courseTitle", o."createdAt", m."createdAt" AS "myCreatedAt",
               o.progress, m.progress AS "myProgress", sp."lastActiveAt", tp."preferredHour",
               (SELECT COUNT(*) FROM study_buddies s
                 WHERE s.status = 'ACCEPTED' AND (s."requesterId" = u.id OR s."addresseeId" = u.id))::int AS "buddyCount"
        FROM "Enrollment" o
        JOIN mine m ON m."courseId" = o."courseId"
        JOIN "User" u ON u.id = o."userId"
        LEFT JOIN "Profile" p ON p."userId" = u.id
        LEFT JOIN student_profiles sp ON sp."userId" = u.id
        LEFT JOIN tey_notification_prefs tp ON tp."userId" = u.id
        WHERE o."userId" <> ${userId} AND o."userId" NOT IN (SELECT id FROM linked)
          AND sp."lastActiveAt" >= ${new Date(Date.now() - 30 * DAY_MS)}
        ORDER BY sp."lastActiveAt" DESC NULLS LAST
        LIMIT 300`),
    ]);

    const now = new Date();
    const myOffset = resolveLocalNow(me, now).offsetMinutes;
    let best: { row: CandidateRow; score: number; reasons: string[] } | null = null;
    for (const r of rows) {
      const scored = scoreMatch(
        {
          id: r.id,
          sameCourse: true,
          cohort: Math.abs(r.createdAt.getTime() - r.myCreatedAt.getTime()) <= COHORT_WINDOW_DAYS * DAY_MS,
          offsetDiffMinutes: resolveLocalNow(r, now).offsetMinutes - myOffset,
          progressGap: Math.abs((r.progress ?? 0) - (r.myProgress ?? 0)),
          idleDays: r.lastActiveAt ? (now.getTime() - r.lastActiveAt.getTime()) / DAY_MS : null,
          hourGap:
            r.preferredHour !== null && myPrefs?.preferredHour != null
              ? Math.abs(r.preferredHour - myPrefs.preferredHour)
              : null,
          buddyCount: r.buddyCount,
          hasPhoto: isPhoto(r.avatar),
        },
        MAX_BUDDIES,
      );
      if (scored && (!best || scored.score > best.score)) best = { row: r, ...scored };
    }
    if (!best) {
      throw new ConflictException('No match right now. Share your invite link, or try again after more people join your course.');
    }

    const relation = await this.buddies.request(userId, best.row.id, best.row.courseId);
    return {
      person: { id: best.row.id, name: best.row.fullName ?? 'Learner', avatar: best.row.avatar },
      course: { id: best.row.courseId, title: best.row.courseTitle },
      reasons: best.reasons,
      relation,
    };
  }

  /**
   * Your class: everyone who joined Teyro in the last 7 days, on any topic.
   * Pairing by course left classes empty (few people start the same course
   * the same week), so the class is the signup week. Most active first, then
   * newest. One query on User(createdAt, role); the viewer is always in it.
   */
  async cohort(userId: string) {
    const since = new Date(Date.now() - CLASS_WINDOW_DAYS * DAY_MS);
    const weekAgo = since.toISOString().slice(0, 10);

    const members = await this.prisma.$queryRaw<
      {
        id: string;
        fullName: string | null;
        avatar: string | null;
        progress: number | null;
        lessonsThisWeek: number;
        learning: string | null;
        rank: bigint | number;
      }[]
    >(Prisma.sql`
      WITH klass AS (
        SELECT u.id, u."fullName", COALESCE(p."avatarUrl", u."avatarUrl") AS avatar, u."createdAt",
               sp."focusCourseId",
               COALESCE((SELECT SUM(d."lessonsCompleted") FROM user_daily_activity d
                         WHERE d."userId" = u.id AND d.date >= ${weekAgo}), 0)::int AS "lessonsThisWeek"
        FROM "User" u
        LEFT JOIN "Profile" p ON p."userId" = u.id
        LEFT JOIN student_profiles sp ON sp."userId" = u.id
        WHERE u."deletedAt" IS NULL
          AND ((u."createdAt" >= ${since} AND u.role = 'STUDENT') OR u.id = ${userId})
      ),
      ranked AS (
        SELECT k.*, ROW_NUMBER() OVER (ORDER BY k."lessonsThisWeek" DESC, k."createdAt" DESC, k.id) AS rank
        FROM klass k
      )
      SELECT r.id, r."fullName", r.avatar, r."lessonsThisWeek", r.rank,
             f.progress, f.title AS learning
      FROM ranked r
      LEFT JOIN LATERAL (
        SELECT e.progress, c.title
        FROM "Enrollment" e JOIN "Course" c ON c.id = e."courseId"
        WHERE e."userId" = r.id
        ORDER BY (e."courseId" = r."focusCourseId") DESC NULLS LAST, e."updatedAt" DESC
        LIMIT 1
      ) f ON true
      WHERE r.rank <= ${CLASS_LIMIT} OR r.id = ${userId}
      ORDER BY r.rank`);

    return {
      course: null,
      members: members.map((m) => ({
        id: m.id,
        name: m.fullName ?? 'Learner',
        avatar: m.avatar,
        progress: m.progress ?? 0,
        lessonsThisWeek: m.lessonsThisWeek,
        rank: Number(m.rank),
        isMe: m.id === userId,
        learning: m.learning ?? null,
      })),
    };
  }
}
