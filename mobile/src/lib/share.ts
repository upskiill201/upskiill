/** Sharing a milestone: its picture, its link, and the Coins it earns. */
import { useCallback } from 'react';
import { Share } from 'react-native';
import { useSWRConfig } from 'swr';
import { isLessonMilestone, shareMessage, type CreatedShareCard, type ShareCardRequest, type ShareReward } from '@/lib/share/types';
import type { LearningPath } from '~/shared/course-types';
import { api } from './api';
import { keepPicture } from './file';
import { keys } from './queries';

export const makeCard = (ask: ShareCardRequest) => api<CreatedShareCard>('/api/share-cards', { method: 'POST', body: ask });

/** The words that go with the link. Teyro has no free course, so a finished one never says so. */
export function wordsFor(card: Pick<CreatedShareCard, 'kind' | 'data'>): string {
  if (card.kind === 'COURSE_COMPLETE' && 'courseTitle' in card.data) return `I finished ${card.data.courseTitle} on Teyro! Come learn with me.`;
  return shareMessage(card);
}

/**
 * Opens the phone's share sheet with a picture and words. True when it went
 * somewhere. Without the picture the link still goes: its own preview shows it.
 */
export async function send({ picture, name = 'teyro.png', words }: { picture?: string; name?: string; words: string }): Promise<boolean> {
  const file = picture ? await keepPicture(picture, name).catch(() => null) : null;
  const r = await Share.share(file ? { url: file, message: words } : { message: words }).catch(() => {
    throw new Error("I couldn't open sharing. Try again?");
  });
  return r.action === Share.sharedAction;
}

/** Tells the server a card went out. Once each, and only so many a day, it pays Coins. */
export function useSharedCard() {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (slug: string) => {
      const r = await api<ShareReward>(`/api/share-cards/${encodeURIComponent(slug)}/shared`, { method: 'POST', body: {} });
      if (r.rewarded) void mutate(keys.stats());
      return r;
    },
    [mutate],
  );
}

// ── Which lessons are worth a card ────────────────────────────────────────

export interface Milestone {
  kind: 'course' | 'chapter';
  number: number;
  title: string;
  lessons: number;
  /** How far through the course this leaves them, 0–1. */
  part: number;
  card: ShareCardRequest;
}

/** The chapter or the course this lesson finished. Lessons that were jumped over don't count as done. */
export function milestoneOf(path: LearningPath | undefined, lessonId: string): Milestone | null {
  if (!path) return null;
  const done = new Set([...path.completedLessons, lessonId]);
  const all = path.sections.filter((s) => s.lessons.length > 0);
  const at = all.findIndex((s) => s.lessons.some((l) => l.id === lessonId));
  if (at < 0 || !all[at].lessons.every((l) => done.has(l.id))) return null;
  const lessons = all.flatMap((s) => s.lessons);
  const count = lessons.filter((l) => done.has(l.id)).length;
  if (count === lessons.length) return { kind: 'course', number: all.length, title: path.course.title, lessons: lessons.length, part: 1, card: { kind: 'COURSE_COMPLETE', courseId: path.course.id } };
  return { kind: 'chapter', number: at + 1, title: all[at].title, lessons: all[at].lessons.length, part: count / lessons.length, card: { kind: 'CHAPTER_COMPLETE', sectionId: all[at].id } };
}

/** The very first lesson of a course, or a round number of them. */
export function countCard(path: LearningPath | undefined, lessonId: string): ShareCardRequest | null {
  if (!path) return null;
  const done = new Set([...path.completedLessons, lessonId]);
  const count = path.sections.flatMap((s) => s.lessons).filter((l) => done.has(l.id)).length;
  if (count === 1) return { kind: 'COURSE_STARTED', courseId: path.course.id };
  return isLessonMilestone(count) ? { kind: 'LESSONS', courseId: path.course.id } : null;
}
