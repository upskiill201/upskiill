/** The learner's data, one SWR key each, saved on the phone (lib/cache.ts). */
import { useCallback } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { pickCurrentEnrollment, type Enrollment, type LearningPath, type LessonResult, type Me, type Stats } from '~/shared/course-types';
import { api, tz } from './api';
import { storage } from './storage';

export type RawLesson = Record<string, unknown> & { id: string; title?: string; xpReward?: number | null; durationMinutes?: number | null };

export const keys = {
  enrollments: '/api/auth/me/enrollments',
  path: (courseId: string) => `/api/courses/${courseId}/path`,
  lesson: (courseId: string, lessonId: string) => `/api/courses/${courseId}/lessons/${lessonId}`,
  stats: () => `/api/gamification/me?timezoneOffset=${tz()}`,
};

export const useEnrollments = () => useSWR<Enrollment[]>(keys.enrollments);
export const useStats = () => useSWR<Stats>(keys.stats());
export const usePath = (courseId: string | null) => useSWR<LearningPath>(courseId ? keys.path(courseId) : null);
export const useLesson = (courseId: string, lessonId: string) => useSWR<RawLesson>(keys.lesson(courseId, lessonId), { revalidateOnFocus: false });

/** Puts a lesson on the phone before it's asked for, so START opens it at once. */
export function usePrefetchLesson() {
  const { mutate } = useSWRConfig();
  return useCallback(
    (courseId: string, lessonId: string) => {
      const key = keys.lesson(courseId, lessonId);
      void mutate(key, (held?: RawLesson) => held ?? api<RawLesson>(key), { revalidate: false }).catch(() => undefined);
    },
    [mutate],
  );
}

/** After a lesson: the path and stats change on screen now, and the server confirms behind. */
export function useApplyCompletion() {
  const { mutate } = useSWRConfig();
  return useCallback(
    (courseId: string, lessonId: string, result: LessonResult | null) => {
      void mutate<LearningPath>(
        keys.path(courseId),
        (p) => (p && !p.completedLessons.includes(lessonId) ? { ...p, completedLessons: [...p.completedLessons, lessonId] } : p),
        // Offline the server doesn't know yet, so asking it would undo the tick.
        { revalidate: result !== null },
      );
      if (!result) return;
      void mutate<Stats>(
        keys.stats(),
        (s) => s && { ...s, xp: result.newXp ?? s.xp, coins: result.newCoins ?? s.coins, streakDays: result.newStreakDays ?? s.streakDays },
      );
      void mutate(keys.enrollments);
    },
    [mutate],
  );
}

export { pickCurrentEnrollment };

export const useMe = () => useSWR<Me>('/api/auth/me', { revalidateOnFocus: false });

const CHOSEN = 'home:course';

/** The course the map shows, shared by every tab. */
export function useChosenCourse() {
  const { data: list } = useEnrollments();
  const { data: chosen, mutate } = useSWR<string | null>(CHOSEN, null, { fallbackData: storage.get(CHOSEN) });
  const choose = useCallback(
    (courseId: string) => {
      storage.set(CHOSEN, courseId);
      void mutate(courseId, { revalidate: false });
      // Only sets which course Teyro reminds about; the map doesn't wait for it.
      void api('/api/profile/focus-course', { method: 'PUT', body: { courseId } }).catch(() => undefined);
    },
    [mutate],
  );
  return { enrollment: list?.find((e) => e.courseId === chosen) ?? pickCurrentEnrollment(list), choose };
}
