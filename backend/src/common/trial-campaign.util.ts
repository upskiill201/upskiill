import type { PrismaService } from '../prisma/prisma.service';
import { ProAccessService, trialEligibleFor } from '../pro/pro-access.service';
import { isProEnabled } from '../pro/pro.config';
import { resolveLocalNow } from '../tey/state/local-time.util';
import { trialGateApplies } from '../user-onboarding/trial-gate';
import { resolveFocusCourseId } from './focus-course.util';
import { lessonIds } from './passed-lessons.util';
import type { TrialCampaignGroup } from '../email/templates/pro/trial-campaign.template';

/**
 * Who Tey's free-trial campaign is for, asked again before every email
 * (founder, 2026-12-10). A learner who signed up and never started the
 * trial. Never a creator or admin, never anyone already Pro (trial, paid,
 * Mobile Money, ambassador), never anyone whose trial was already used, and
 * never an address that bounced or complained.
 */

/** v3 onboarding goals as a person would say them (frontend lib/onboarding/goals.ts). */
export const GOAL_PHRASE: Record<string, string> = {
  'tech-job': 'land a job in tech',
  'grow-at-work': 'grow in your career',
  'build-my-own': 'build your own thing',
  money: 'take control of your money',
  'lead-team': 'lead a team',
  'speak-confidently': 'speak with confidence',
  'keep-up-ai': 'keep up with AI',
  'stay-sharp': 'keep your brain sharp',
};

export type TrialCampaignSkip =
  | 'PRO_OFF'
  | 'USER_NOT_FOUND'
  | 'ACCOUNT_INACTIVE'
  | 'NOT_A_LEARNER'
  | 'ALREADY_PRO'
  | 'TRIAL_USED'
  | 'BOUNCED';

export interface TrialCampaignLearner {
  eligible: true;
  group: TrialCampaignGroup;
  user: { id: string; email: string; firstName: string; createdAt: Date; offsetMinutes: number };
  course: { id: string; title: string; chapters: string[]; nextLessonTitle?: string } | null;
  goalPhrase?: string;
  streakDays: number;
  streakEndsTonight: boolean;
  lessonsDone: number;
}

export type TrialCampaignState = TrialCampaignLearner | { eligible: false; reason: TrialCampaignSkip };

/** Who's in at all: the cheap checks, also used by the backfill's count. */
export async function trialCampaignAudience(
  prisma: PrismaService,
  userId: string,
): Promise<{ eligible: false; reason: TrialCampaignSkip } | { eligible: true }> {
  if (!isProEnabled()) return { eligible: false, reason: 'PRO_OFF' };
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, role: true, accountStatus: true, hasCreatorAccess: true },
  });
  if (!user) return { eligible: false, reason: 'USER_NOT_FOUND' };
  if (user.accountStatus !== 'ACTIVE') return { eligible: false, reason: 'ACCOUNT_INACTIVE' };
  if (user.role !== 'STUDENT' || user.hasCreatorAccess) return { eligible: false, reason: 'NOT_A_LEARNER' };
  const [access, trialFree, bounced] = await Promise.all([
    new ProAccessService(prisma).getAccess(userId),
    trialEligibleFor(prisma, userId),
    prisma.emailLog.findFirst({
      where: { email: user.email, status: 'FAILED', error: { in: ['email.bounced', 'email.complained'] } },
      select: { id: true },
    }),
  ]);
  if (access.isPro) return { eligible: false, reason: 'ALREADY_PRO' };
  if (!trialFree) return { eligible: false, reason: 'TRIAL_USED' };
  if (bounced) return { eligible: false, reason: 'BOUNCED' };
  return { eligible: true };
}

/** Everything an email needs, read fresh at send time. */
export async function trialCampaignState(prisma: PrismaService, userId: string, now = new Date()): Promise<TrialCampaignState> {
  const audience = await trialCampaignAudience(prisma, userId);
  if (!audience.eligible) return audience;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      fullName: true,
      createdAt: true,
      timezone: true,
      timezoneOffsetMinutes: true,
      onboardingSession: { select: { onboardingComplete: true, answers: true } },
      studentProfile: { select: { streakDays: true, lastStreakEarnedAt: true } },
    },
  });
  if (!user) return { eligible: false, reason: 'USER_NOT_FOUND' };

  // New accounts can't get into the app without the trial (onboarding gate).
  const group: TrialCampaignGroup =
    trialGateApplies(user.createdAt) && !user.onboardingSession?.onboardingComplete ? 'stuck' : 'free';
  const offsetMinutes = resolveLocalNow(user).offsetMinutes;

  // The streak, as it really stands: alive only if it last counted today or
  // yesterday (their local days); it ends tonight if today hasn't counted.
  const localDay = (d: Date) => Math.floor((d.getTime() - offsetMinutes * 60_000) / 86_400_000);
  const earned = user.studentProfile?.lastStreakEarnedAt ?? null;
  const stored = user.studentProfile?.streakDays ?? 0;
  const gap = earned ? localDay(now) - localDay(earned) : Infinity;
  const streakDays = stored > 0 && gap <= 1 ? stored : 0;
  const streakEndsTonight = streakDays > 0 && gap === 1;

  const answers = (user.onboardingSession?.answers ?? {}) as { goal?: unknown; courseId?: unknown };
  const goalPhrase = typeof answers.goal === 'string' ? GOAL_PHRASE[answers.goal] : undefined;

  const enrollments = await prisma.enrollment.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    select: { courseId: true, completedLessons: true },
    take: 50,
  });
  const lessonsDone = enrollments.reduce((n, e) => n + lessonIds(e.completedLessons).length, 0);

  const picked = typeof answers.courseId === 'string' ? answers.courseId : null;
  const courseId = (await resolveFocusCourseId(prisma, userId)) ?? picked ?? enrollments[0]?.courseId ?? null;
  let course: TrialCampaignLearner['course'] = null;
  if (courseId) {
    const c = await prisma.course.findUnique({
      where: { id: courseId },
      select: {
        id: true,
        title: true,
        sections: {
          orderBy: { orderIndex: 'asc' },
          select: { title: true, lessons: { orderBy: { orderIndex: 'asc' }, select: { id: true, title: true } } },
        },
      },
    });
    if (c) {
      const done = new Set(lessonIds(enrollments.find((e) => e.courseId === c.id)?.completedLessons));
      const next = c.sections.flatMap((s) => s.lessons).find((l) => !done.has(l.id));
      course = { id: c.id, title: c.title, chapters: c.sections.map((s) => s.title), nextLessonTitle: next?.title };
    }
  }

  return {
    eligible: true,
    group,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.fullName?.split(' ')[0] || '',
      createdAt: user.createdAt,
      offsetMinutes,
    },
    course,
    goalPhrase,
    streakDays,
    streakEndsTonight,
    lessonsDone,
  };
}
