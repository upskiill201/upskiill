/**
 * Jumping ahead and finding a level: the tests, what each answer means for
 * the result, and telling the server. Grading rules are the website's own.
 */
import { useCallback, useMemo } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { hasPlacementTest, jumpPassed, jumpTestKey, placementStart, placementTestKey, readJumpTest, readPlacementTest, type JumpTest, type PlacementTest, type TestOutResult } from '@/lib/path/testOut';
import type { PathModel, PathUnit } from '@/lib/path/model';
import type { LearningPath } from '~/shared/course-types';
import { api } from './api';
import { keys } from './queries';

export type Test = JumpTest | PlacementTest;

export interface Outcome {
  /** The chapter to start at; null is the very beginning. */
  targetSectionId: string | null;
  correct: number;
  total: number;
  passed: boolean;
}

/** A test is the same for as long as it's open: never swapped under a half-given answer. */
const ONCE = { revalidateOnFocus: false, revalidateOnReconnect: false, shouldRetryOnError: false } as const;

export function useTest(courseId: string, sectionId: string | undefined) {
  const raw = useSWR<unknown>(sectionId ? jumpTestKey(courseId, sectionId) : placementTestKey(courseId), ONCE);
  const test = useMemo<Test | null>(() => (raw.data ? (sectionId ? readJumpTest(raw.data) : readPlacementTest(raw.data)) : null), [raw.data, sectionId]);
  return { ...raw, test };
}

/** The same placement test, before there's an account. */
export function useWelcomeTest(courseId: string | undefined) {
  const raw = useSWR<{ test: unknown }>(courseId ? `/api/onboarding-flow/courses/${encodeURIComponent(courseId)}/placement` : null, ONCE);
  const test = useMemo(() => (raw.data ? readPlacementTest(raw.data.test) : null), [raw.data]);
  return { ...raw, test };
}

/** Records a result and redraws the path. The course has to be theirs first; asking twice is harmless. */
export function useSubmitTest(courseId: string) {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (mode: Test['mode'], o: Outcome): Promise<string | null> => {
      // Below the mark, or starting at the beginning, nothing changes.
      if (!o.passed || !o.targetSectionId) return null;
      await api(`/api/courses/${courseId}/enroll`, { method: 'POST' });
      const r = await api<TestOutResult>(`/api/originals/courses/${courseId}/test-out`, { method: 'POST', body: { mode, targetSectionId: o.targetSectionId, correct: o.correct, total: o.total } });
      await Promise.all([mutate(keys.path(courseId)), mutate(keys.enrollments)]).catch(() => undefined);
      return r.firstLessonId ?? null;
    },
    [courseId, mutate],
  );
}

// ── Where each one is offered ─────────────────────────────────────────────

/** A chapter nobody has reached yet opens to whoever passes a test on the ones before it. */
export const canJumpTo = (path: LearningPath | undefined, unit: PathUnit): boolean => Boolean(path?.original) && unit.unitNumber > 1 && unit.nodes.every((n) => n.state === 'locked');

/** Finding a level is for the start of a course that has the test. */
export const canPlace = (path: LearningPath | undefined, model: PathModel): boolean =>
  hasPlacementTest(path?.original?.trackSlug) && model.units.length > 1 && model.doneCount === 0 && model.units.every((u) => u.testedOutCount === 0);

// ── The walk through the questions ────────────────────────────────────────

export interface Chapter {
  sectionId: string;
  title: string;
  count: number;
}

export const chaptersOf = (test: Test): (Chapter & { exercises: JumpTest['exercises'] })[] =>
  test.mode === 'placement'
    ? test.units.filter((u) => u.exercises.length > 0).map((u) => ({ ...u, count: u.exercises.length }))
    : [{ sectionId: test.targetSectionId, title: test.targetTitle, count: test.exercises.length, exercises: test.exercises }];

/** How many can go wrong and still leave the mark within reach. */
export const missesAllowed = (total: number, passMark: number) => total - Math.ceil(total * passMark - 1e-9);

export interface Walk {
  chapter: number;
  pos: number;
  /** Right answers in the chapter being asked about, then in each one before it. */
  rightHere: number;
  results: number[];
  right: number;
  asked: number;
}
export const START: Walk = { chapter: 0, pos: 0, rightHere: 0, results: [], right: 0, asked: 0 };

/** An answer moves the walk on; when there's nothing left to learn from it, the outcome comes back too. */
export function step(test: Test, w: Walk, isRight: boolean): { walk: Walk; outcome: Outcome | null; passedChapter: boolean } {
  const chapters = chaptersOf(test);
  const here = chapters[w.chapter];
  const right = w.right + (isRight ? 1 : 0);
  const asked = w.asked + 1;
  const rightHere = w.rightHere + (isRight ? 1 : 0);
  const on = { ...w, pos: w.pos + 1, right, asked, rightHere };

  if (test.mode === 'jump') {
    // Once the mark is out of reach, more questions would only rub it in.
    const over = asked >= here.count || asked - right > missesAllowed(here.count, test.passMark);
    const passed = asked >= here.count && jumpPassed(right, asked, test.passMark);
    return { walk: on, outcome: over ? { targetSectionId: test.targetSectionId, correct: right, total: asked, passed } : null, passedChapter: false };
  }

  if (on.pos < here.count) return { walk: on, outcome: null, passedChapter: false };
  const results = [...w.results, rightHere];
  const start = placementStart(results, { units: chapters, passPerUnit: test.passPerUnit });
  if (start === null) return { walk: { ...on, chapter: w.chapter + 1, pos: 0, rightHere: 0, results }, outcome: null, passedChapter: true };
  const target = start === 0 ? null : start >= chapters.length ? test.finalSectionId || null : chapters[start].sectionId;
  return { walk: { ...on, results }, outcome: { targetSectionId: target, correct: right, total: asked, passed: true }, passedChapter: start > w.chapter };
}

/** The chapter a placement lands on, by number and name. */
export function landing(test: PlacementTest, o: Outcome): { number: number; title: string | null } {
  const at = test.units.findIndex((u) => u.sectionId === o.targetSectionId);
  if (o.targetSectionId === null) return { number: 1, title: test.units[0]?.title ?? null };
  return at < 0 ? { number: test.units.length + 1, title: null } : { number: at + 1, title: test.units[at].title || null };
}
