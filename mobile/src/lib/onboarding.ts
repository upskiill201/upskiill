/** Onboarding's answers, kept on the phone until the account exists. */
import useSWR from 'swr';
import { goalById, goalsForTopic } from '@/lib/onboarding/goals';
import type { CatalogCourse } from '@/lib/onboarding/v3/catalog';
import { readLessonContent } from '@/lib/lesson/content';
import type { ArtName } from '~/components/Art';
import type { Planted } from '~/components/world/World';
import type { SkyTime } from '~/theme/sky';
import { api, apiOrigin, tz } from './api';
import type { RawLesson } from './queries';
import { deviceId } from './onboardingTrack';
import { storage } from './storage';

export type Step = 'welcome' | 'learn' | 'name' | 'race' | 'goal' | 'level' | 'crew' | 'pace' | 'able' | 'plan' | 'test' | 'lesson' | 'streak' | 'gift' | 'source' | 'save';
export const STEPS: Step[] = ['welcome', 'learn', 'name', 'race', 'goal', 'level', 'crew', 'pace', 'able', 'plan', 'test', 'lesson', 'streak', 'gift', 'source', 'save'];

export interface Answers {
  course?: CatalogCourse;
  name?: string;
  /** How they heard about Teyro (the website's answers). */
  source?: string;
  goal?: string;
  level?: 'new' | 'some' | 'lots';
  pace?: '5' | '10' | '20' | '30';
  time?: 'morning' | 'afternoon' | 'evening' | 'no-preference';
  /** They'd like the phone to remind them. Asked with the time, on unless they turn it off. */
  remind?: boolean;
  taste?: { right: number; questions: number; bestCombo: number };
  /** Where the placement test says to start, for whoever took it instead of the lesson. */
  placed?: { targetSectionId: string; chapter: number; correct: number; total: number };
  claim?: Claim;
}

export interface Claim {
  claimToken: string;
  lessonXp: number;
  chest: { coins: number; streakFreezes: number };
}

export const LEVELS: { id: NonNullable<Answers['level']>; label: string; sub: string; art: ArtName }[] = [
  { id: 'new', label: "I'm brand new", sub: 'Start from the very beginning', art: 'seed' },
  { id: 'some', label: 'I know a little', sub: "I've tried it, but I'm not confident", art: 'sprout' },
  { id: 'lots', label: 'I know it well', sub: 'I want to go deeper', art: 'tree' },
];
export const PACES: { id: NonNullable<Answers['pace']>; label: string; minutes: number; art: ArtName }[] = [
  { id: '5', label: 'Casual', minutes: 5, art: 'pace5' },
  { id: '10', label: 'Regular', minutes: 10, art: 'pace10' },
  { id: '20', label: 'Serious', minutes: 20, art: 'pace20' },
  { id: '30', label: 'Intense', minutes: 30, art: 'pace30' },
];
export const TIMES: { id: NonNullable<Answers['time']>; label: string; sub: string; art: ArtName; sky: SkyTime }[] = [
  { id: 'morning', label: 'Morning', sub: 'Around 8am', art: 'sunrise', sky: 'morning' },
  { id: 'afternoon', label: 'Afternoon', sub: 'Around 1pm', art: 'sun', sky: 'day' },
  { id: 'evening', label: 'Evening', sub: 'Around 7pm', art: 'moon', sky: 'evening' },
  { id: 'no-preference', label: 'Any time', sub: 'I’ll learn your habit', art: 'clock', sky: 'night' },
];

const KEY = 'onboarding';

export function readOnboarding(): { step: Step; answers: Answers } {
  try {
    const held = JSON.parse(storage.get(KEY) ?? 'null') as { step: Step; answers: Answers } | null;
    if (held && STEPS.includes(held.step)) return held;
  } catch {
    // Unreadable: start again.
  }
  return { step: 'welcome', answers: {} };
}
export const saveOnboarding = (step: Step, answers: Answers) => storage.set(KEY, JSON.stringify({ step, answers }));

/** The website's own pictures arrive as paths; a phone needs the whole address. */
export const onSite = (url: string | null) => (url?.startsWith('/') ? apiOrigin + url : url);
const readCatalog = async (key: string) => (await api<CatalogCourse[]>(key)).map((c) => ({ ...c, thumbnailUrl: onSite(c.thumbnailUrl) }));
export const useCatalog = () => useSWR('/api/onboarding-flow/catalog', readCatalog, { revalidateOnFocus: false });
export const useFirstLesson = (courseId: string | undefined) => useSWR<{ lesson: RawLesson }>(courseId ? `/api/onboarding-flow/courses/${courseId}/first-lesson` : null, { revalidateOnFocus: false });

/** What each answer has planted in Tey's world so far. */
export function plantedBy(a: Answers, topicArt: (s: string) => ArtName): Planted {
  return {
    topic: a.course && artOf(a.course, topicArt),
    goal: a.goal ? goalById(a.goal)?.art : undefined,
    level: LEVELS.find((l) => l.id === a.level)?.art,
    pace: PACES.find((p) => p.id === a.pace)?.art,
  };
}

export function artOf(c: Pick<CatalogCourse, 'title' | 'category'>, topicArt: (s: string) => ArtName): ArtName {
  const own = topicArt(c.title);
  return own === 'book' ? topicArt(c.category) : own;
}

export const TASTE_QUESTIONS = 3;

type Block = { type?: string; value?: unknown };

/** Lesson 1 cut to its taste, the website's rule: everything it teaches, then its first three questions. */
export function tasteOf(raw: RawLesson): RawLesson {
  const held = typeof raw.contentBlocks === 'string' ? (JSON.parse(raw.contentBlocks) as unknown) : raw.contentBlocks;
  const blocks = (held ?? {}) as Record<string, unknown>;
  let left = TASTE_QUESTIONS;
  const apply: Block[] = [];
  for (const b of Array.isArray(blocks.apply) ? (blocks.apply as Block[]) : []) {
    const key = b.type === 'exercises' ? 'items' : b.type === 'mcqActivity' ? 'questions' : null;
    const list = key && (b.value as Record<string, unknown> | null)?.[key];
    if (left <= 0 || !key || !Array.isArray(list) || list.length === 0) continue;
    const take = list.slice(0, left) as unknown[];
    left -= take.length;
    apply.push({ ...b, value: { ...(b.value as object), [key]: take } });
  }
  return { ...raw, contentBlocks: { ...blocks, apply, reflect: [], deepen: [] } };
}
export const hasPractice = (lesson: RawLesson) => readLessonContent(lesson).apply.exercises.length > 0;

/** Asks the server to hold the gift until the account exists. Null when it can't be reached. */
export async function claimFor(a: Answers, seconds: number): Promise<Claim | null> {
  if (!a.course) return null;
  return api<Claim>('/api/onboarding-flow/lesson-claim', {
    method: 'POST',
    body: {
      courseId: a.course.id,
      lessonId: a.course.firstLesson.id,
      mode: a.placed ? 'PLACEMENT' : a.taste ? 'TASTE' : 'GIFT',
      ...(a.placed && { placement: { targetSectionId: a.placed.targetSectionId, correct: a.placed.correct, total: a.placed.total } }),
      stats: a.placed ? { correctAnswers: Math.min(50, a.placed.correct) } : a.taste ? { timeSpentSeconds: Math.min(3600, seconds), correctAnswers: a.taste.right, bestCombo: Math.min(50, a.taste.bestCombo) } : {},
    },
  }).catch(() => null);
}

/** The same answers the website sends, so the account reads the same either way. */
export function answersForServer(a: Answers) {
  return {
    name: a.name?.trim() || undefined,
    goal: a.goal,
    source: a.source,
    // Ties this phone's onboarding steps to the new account in Teyro HQ.
    anonymousId: deviceId(),
    category: a.course?.category,
    courseId: a.course?.id,
    experienceLevel: a.level,
    dailyCommitment: a.pace,
    preferredTime: a.time,
    committed: true,
    path: a.placed ? 'placement' : 'start',
    knowsSome: a.level !== undefined && a.level !== 'new',
    lesson: a.claim && a.course ? { claimToken: a.claim.claimToken, courseId: a.course.id, lessonId: a.course.firstLesson.id, done: false, taste: a.taste, timezoneOffset: tz() } : undefined,
  };
}

export { goalsForTopic };
