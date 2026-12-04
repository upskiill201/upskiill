/**
 * The value story onboarding tells (founder, 2026-12-04): what they'll be
 * able to DO, what they'll BUILD, and why it's worth it for the goal they
 * picked. It builds screen by screen and is repeated, whole, on the paywall.
 *
 * Every line comes from the course's own authored fields (endOutcome,
 * outcomes, realOutputs, chapter goals) or from the goal they chose. Nothing
 * here may promise mastery in a timeframe or invent a number.
 */

import type { CatalogCourse } from './catalog';
import type { GoalId } from '../goals';

/** Starts with a verb that makes something: those are "what you'll build". */
// "Make decisions with loops" is a skill, "Make a budget tracker" is a thing:
// the loose verbs only count with an object (a / an / your).
const MAKES = /^(build|create|ship|launch|design|train|deploy|publish|(make|write|draft|code) (a|an|your)\b)/i;

function sentence(s: string): string {
  const t = s.trim().replace(/\s+/g, ' ');
  const capped = t.charAt(0).toUpperCase() + t.slice(1);
  return capped.replace(/[.;,]+$/, '');
}

function unique(list: string[]): string[] {
  const seen = new Set<string>();
  return list.filter((x) => {
    const k = x.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Things they will make, most concrete first. */
export function buildsOf(c: CatalogCourse, max = 3): string[] {
  const authored = (c.realOutputs ?? []).map(sentence);
  const fromOutcomes = (c.outcomes ?? []).filter((o) => MAKES.test(o.trim())).map(sentence);
  const fromChapters = (c.chapterGoals ?? [])
    .map((ch) => ch.goal ?? '')
    .filter((g) => MAKES.test(g.trim()))
    .map(sentence);
  return unique([...authored, ...fromOutcomes, ...fromChapters]).slice(0, max);
}

/** What they'll be able to do, without repeating the builds. */
export function canDoOf(c: CatalogCourse, max = 4): string[] {
  const builds = new Set(buildsOf(c, 10).map((b) => b.toLowerCase()));
  const outcomes = (c.outcomes ?? []).map(sentence).filter((o) => !builds.has(o.toLowerCase()));
  if (outcomes.length) return unique(outcomes).slice(0, max);
  const chapters = (c.chapterGoals ?? [])
    .map((ch) => ch.goal)
    .filter((g): g is string => !!g && !MAKES.test(g.trim()))
    .map(sentence);
  return unique(chapters).slice(0, max);
}

/** The one-line result of the whole course, if the course says it. */
export function headlineOutcome(c: CatalogCourse): string | null {
  if (c.endOutcome) return sentence(c.endOutcome);
  return c.shortDescription ? sentence(c.shortDescription) : null;
}

/** Teyro Originals are written as stories with characters; creator courses vary. */
export function isStory(c: CatalogCourse): boolean {
  return c.isOriginal;
}

/** When the whole course is done at their daily pace (real lesson minutes). */
export function courseFinish(c: CatalogCourse, minutesPerDay: number, from = new Date()) {
  const total = c.totalMinutes && c.totalMinutes > 0 ? c.totalMinutes : c.totalLessons * Math.max(1, c.firstLesson.durationMinutes);
  const days = Math.max(1, Math.ceil(total / Math.max(5, minutesPerDay)));
  return { days, date: new Date(from.getTime() + days * 24 * 60 * 60 * 1000), minutes: total };
}

/** "≈ 6 weeks", "≈ 3 months": a readable span for the finish line. */
export function spanOf(days: number): string {
  if (days <= 10) return `${days} ${days === 1 ? 'day' : 'days'}`;
  if (days <= 60) return `about ${Math.round(days / 7)} weeks`;
  return `about ${Math.round(days / 30)} months`;
}

/**
 * Why this course matters for the goal they picked: a plain statement of
 * what the skill is for, never a promise of a job, a raise or a result.
 */
const GOAL_WHY: Record<GoalId, string> = {
  'tech-job': 'Practical skills you can show when you apply, not just a course title on your CV.',
  'grow-at-work': 'The things that get you noticed at work, practised until they feel natural.',
  'build-my-own': 'Real things you make yourself, step by step, for your own idea.',
  money: 'Calmer, clearer money decisions, every month.',
  'lead-team': 'The moments that make or break a team, rehearsed before they happen.',
  'speak-confidently': 'Saying what you mean, clearly, when it counts.',
  'keep-up-ai': 'Using AI with confidence instead of feeling left behind.',
  'stay-sharp': 'Something new every day that keeps your mind working.',
};

export function goalWhy(goalId: string | undefined): string | null {
  return goalId && goalId in GOAL_WHY ? GOAL_WHY[goalId as GoalId] : null;
}

export function day(d: Date) {
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export function monthDay(d: Date) {
  return d.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
}
