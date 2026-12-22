/**
 * The API shapes the app reads. Mirrors frontend/hooks/useCourse.ts, which is
 * a React/Next module and so can't be imported here; the shared path rules
 * resolve their types to this file (see tsconfig paths).
 */
import type { CommunityUnlock } from './community-types';

export type LessonMilestone = 'CHECKPOINT' | 'UNIT_CHALLENGE';

export interface PathLesson {
  id: string;
  title: string;
  shortDescription: string | null;
  lessonType: string | null;
  xpReward: number | null;
  durationMinutes: number | null;
  isFreePreview: boolean;
  milestone?: LessonMilestone | null;
}

export interface PathSection {
  id: string;
  title: string;
  description: string | null;
  marker?: string | null;
  lessons: PathLesson[];
}

export interface LearningPath {
  course: { id: string; slug: string | null; title: string; category: string | null };
  sections: PathSection[];
  enrolled: boolean;
  completedLessons: string[];
  testedOutLessons?: string[];
  access: { hasAccess: boolean; freePreviewLessonIds: string[] };
  original?: { forgivingHearts?: boolean; trackSlug?: string | null } | null;
}

export interface Enrollment {
  id: string;
  courseId: string;
  progress: number;
  completedCount: number;
  nextLesson: { id: string; title: string; sectionIndex: number; number: number } | null;
  course: { id: string; title: string; category: string | null; totalLessons: number };
}

export interface Stats {
  xp: number;
  coins: number;
  streakDays: number;
  lives: number;
  maxLives: number;
  /** Pro: hearts are never lost. */
  unlimitedHearts?: boolean;
  livesRefillAt: string | null;
  /** Which pot rules the server pays by (lib/pot.ts). Absent on one that pays none. */
  pot?: number;
  lastLessonCompletedAt: string | null;
}

export interface Me {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string | null;
  /** Teyro has no free plan: without Pro these learners see only the Pro screen. */
  access?: { proRequired: boolean; trialEnded: boolean };
}

/** What POST /courses/:id/complete-lesson answers. */
export interface LessonResult {
  xpEarned?: number;
  /** Where the XP came from. */
  xpBreakdown?: { lesson: number; section: number; combo: number; perfect: number; boost: number };
  coinsEarned?: number;
  isNewCompletion?: boolean;
  isFirstStreakOfDay?: boolean;
  newStreakDays?: number;
  newXp?: number;
  newCoins?: number;
  communityUnlock?: CommunityUnlock;
}

/** Same rule as the website: the latest course with a lesson left. */
export function pickCurrentEnrollment(list: Enrollment[] | undefined): Enrollment | null {
  if (!list || list.length === 0) return null;
  return list.find((e) => e.nextLesson) ?? list[0];
}
