/**
 * What's at stake in a lesson, worked out from what the server really pays
 * (backend/src/course/lesson-bonus.util.ts): nothing here promises XP that
 * doesn't arrive. Pure, so tests pin it.
 */
import { comboRung, nextRung, PERFECT_BONUS_XP, type ComboRung } from '@/lib/lesson/hype';

/** A lesson needs this many questions before "perfect" pays. */
export const PERFECT_MIN = 3;

/** The combo bonus a best run has locked in. A run never counts more answers than were right first time. */
export const comboBonus = (bestRun: number, rightFirstTime: number) => comboRung(Math.min(bestRun, rightFirstTime))?.bonusXp ?? 0;

/** XP in the pot: the lesson's own XP fills with the bar, the combo bonus sits on top. Paid when the lesson is finished. */
export function potXp(o: { base: number; progress: number; bestRun: number; rightFirstTime: number }): number {
  return Math.round(o.base * Math.min(1, Math.max(0, o.progress))) + comboBonus(o.bestRun, o.rightFirstTime);
}

/** The rung a run has just reached, and the XP it adds to the pot (0 when it was already there). */
export function rungReached(run: number, bestBefore: number, rightFirstTime: number): { rung: ComboRung; gain: number } | null {
  const rung = comboRung(run);
  if (!rung || rung.minRun !== run) return null;
  return { rung, gain: Math.max(0, comboBonus(Math.max(run, bestBefore), rightFirstTime) - comboBonus(bestBefore, rightFirstTime)) };
}

/** What to aim for next, only if this lesson has enough questions left to get there. */
export function aim(run: number, questionsLeft: number): { rung: ComboRung; away: number } | null {
  if (run < 1) return null;
  const next = nextRung(run);
  return next && next.away <= questionsLeft ? next : null;
}

export type Heat = 0 | 1 | 2 | 3 | 4 | 5;
/** How hot a run burns: 2 lights the flame, then each rung turns it up. */
export const heatOf = (run: number): Heat => (run >= 10 ? 5 : run >= 7 ? 4 : run >= 5 ? 3 : run >= 3 ? 2 : run >= 2 ? 1 : 0);

export interface BeatInput {
  before: number;
  now: number;
  /** Questions still to answer on the first pass; null outside practice. */
  questionsLeft: number | null;
  questions: number;
  /** No miss, skip or hint so far. */
  spotless: boolean;
}
/** A word of encouragement when a line is crossed, or nothing. */
export function beat({ before, now, questionsLeft, questions, spotless }: BeatInput): string | null {
  if (questionsLeft === 1 && questions >= PERFECT_MIN) return spotless ? `Last one for a perfect lesson: +${PERFECT_BONUS_XP} XP` : 'Last question!';
  if (before < 0.5 && now >= 0.5) return 'Halfway there!';
  return null;
}

export interface CheerInput {
  /** Right in a row now, this one included. */
  run: number;
  /** An earlier miss, put right. */
  fixing: boolean;
  /** The answer before this one was a miss. */
  afterMiss: boolean;
  /** The longest run this phone had seen before this one. */
  best: number;
  /** Questions still to come on the first pass. */
  questionsLeft: number;
  spotless: boolean;
  questions: number;
}
/** What's special about this right answer. Null when it's simply right. */
export function cheer(c: CheerInput): string | null {
  if (c.fixing) return null;
  if (c.questionsLeft === 1 && c.spotless && c.questions >= PERFECT_MIN) return 'One from perfect!';
  if (c.questionsLeft === 0 && c.spotless && c.questions >= PERFECT_MIN) return 'Every single one!';
  if (c.afterMiss) return "And you're back!";
  if (c.best >= 3 && c.run === c.best + 1) return 'Longest run on this phone!';
  return null;
}

/** Which of the rising notes a step plays: low at the start of a phase, always the top one at its end. */
export const STEP_NOTES = 8;
export const stepNote = (done: number, of: number) => Math.max(1, Math.min(STEP_NOTES, Math.ceil((done / Math.max(1, of)) * STEP_NOTES)));

/** Minutes to the end, honest to the nearest one. Null when there's nothing to go on. */
export function minutesLeft(o: { planned: number | null | undefined; progress: number; seconds: number }): number | null {
  const left = 1 - o.progress;
  // Their own pace, once there's enough of it to judge by.
  if (o.progress >= 0.25 && o.seconds >= 45) return Math.max(1, Math.round((o.seconds / o.progress) * left / 60));
  return o.planned ? Math.max(1, Math.round(o.planned * left)) : null;
}

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
/** The streak that still needs a lesson today, or 0. */
export const streakWaiting = (days: number | undefined, last: string | null | undefined, now = new Date()) => (days && !(last && sameDay(new Date(last), now)) ? days : 0);

export type Depth = 'start' | 'middle' | 'late' | 'last';
export const depthOf = (progress: number, stepsLeft: number): Depth => (stepsLeft <= 2 ? 'last' : progress >= 0.6 ? 'late' : progress >= 0.2 ? 'middle' : 'start');
