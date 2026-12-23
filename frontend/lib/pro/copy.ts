/**
 * Teyro Pro paywall copy. One place for every word the paywall says, per
 * moment, so the playbook's rules hold everywhere:
 *   - the headline is the learner's goal or the result, never "Go Pro"
 *   - benefits are results, not a feature list
 *   - the button says exactly what happens
 *   - every number comes from /pro/plans, never from here
 */
import type { PaywallMoment, ProPlan } from './api';

export function formatUsd(minor: number): string {
  const dollars = minor / 100;
  return `$${dollars.toFixed(dollars % 1 === 0 ? 0 : 2)}`;
}

/** Always two decimals: prices read as prices ($5.00/mo, not $5/mo). */
export function formatPrice(minor: number): string {
  return `$${(minor / 100).toFixed(2)}`;
}

export function formatDay(date: Date): string {
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export interface PaywallContext {
  name?: string | null;
  /** The outcome they chose in onboarding, as a phrase: "land a tech job". */
  goal?: string | null;
  courseTitle?: string | null;
  /**
   * Onboarding's value story, repeated whole where the deal is closed
   * (founder, 2026-12-04). Every line is the course's own authored outcome
   * (lib/onboarding/v3/value.ts), never written here.
   */
  value?: PaywallValue | null;
  /**
   * They played the taste of lesson 1 in onboarding, which started their
   * streak (founder, 2026-12-10): the paywall picks up from there.
   */
  tasteStarted?: boolean;
  /** Their free trial ended without a payment (the app's Pro lock). */
  trialEnded?: boolean;
  /**
   * When they chose to learn in onboarding, as a phrase: "every evening".
   * Absent when they picked "any time".
   */
  when?: string | null;
}

export interface PaywallValue {
  /** "By the end you'll…": the course's endOutcome. */
  outcome?: string | null;
  /** Things they'll make. */
  builds?: string[];
  /** Teyro Originals: lessons written as stories. */
  story?: boolean;
  minutesPerDay?: number;
}

/** First name only, and only if it looks like a name. */
function first(name?: string | null): string | null {
  const n = name?.trim().split(/\s+/)[0];
  return n && n.length <= 24 ? n : null;
}

export function headlineFor(moment: PaywallMoment, ctx: PaywallContext): { title: string; sub: string } {
  const name = first(ctx.name);
  const course = ctx.courseTitle?.trim();
  switch (moment) {
    case 'ONBOARDING':
      return {
        title: ctx.goal ? `${name ? `${name}, your` : 'Your'} plan to ${ctx.goal} is ready` : `${name ? `${name}, your` : 'Your'} plan is ready`,
        sub: ctx.tasteStarted
          ? `Your streak has started. Unlock your plan to keep it going and get all of ${course ?? 'every course'}.`
          : course
          ? ctx.value?.story
            ? `All of ${course}, written like a story you'll want to finish, with practice you do yourself.`
            : `All of ${course}, a few minutes a day, with practice you do yourself.`
          : 'A few minutes a day, with every Teyro course unlocked.',
      };
    case 'LOCKED_LESSON':
      return {
        title: course ? `Keep going with ${course}` : 'Keep the momentum going',
        sub: 'This lesson is part of Teyro Pro. Pro opens it, and every other course too.',
      };
    case 'DAILY_LIMIT':
      return {
        title: "You're on a roll. Don't stop now",
        sub: "That's today's free lessons done. Pro has no daily limit.",
      };
    case 'OUT_OF_HEARTS':
      return {
        title: 'Out of hearts? Not with Pro',
        sub: 'Unlimited hearts, so a mistake never ends your lesson.',
      };
    case 'AFTER_SUCCESS':
      return {
        title: name ? `Nice work, ${name}. Keep this pace` : 'Chapter done. Keep this pace',
        sub: course ? `Unlock the rest of ${course} and every other course.` : 'Unlock every course and learn without limits.',
      };
    case 'RETURN_AFTER_BREAK':
      return {
        title: name ? `Welcome back, ${name}` : 'Welcome back',
        sub: 'Pick up right where you left off, with nothing standing in your way.',
      };
    case 'PRO_REQUIRED':
      return {
        title: ctx.trialEnded
          ? `${name ? `${name}, your` : 'Your'} free trial has ended`
          : name
            ? `${name}, keep learning with Pro`
            : 'Keep learning with Teyro Pro',
        sub: ctx.trialEnded
          ? 'Pick a plan to get back to your lessons, your streak and every course.'
          : 'Teyro is a Pro app: every course, no daily limit, unlimited hearts.',
      };
    case 'STREAK_REPAIR':
      return {
        title: 'Save your streak with Pro',
        sub: 'Pro includes a free streak repair every month.',
      };
    default:
      return {
        title: ctx.goal ? `Your plan to ${ctx.goal}` : 'Learn anything on Teyro',
        sub: 'Every course, no daily limit, unlimited hearts.',
      };
  }
}

/**
 * Benefits as outcomes, in the order that matters for this moment
 * (founder, 2026-12-18): there is no free plan, so nothing here compares
 * with one. Each title is what the learner gets; each body is how Teyro gets
 * them there. In onboarding the list is their plan: their goal, their course,
 * their minutes and reminder time.
 */
export function benefitsFor(moment: PaywallMoment, ctx: PaywallContext = {}): { key: string; title: string; body: string }[] {
  const course = ctx.courseTitle?.trim();
  const goal = ctx.goal?.trim();
  const minutes = ctx.value?.minutesPerDay;
  const when = ctx.when?.trim();
  const pace = minutes ? `${minutes} minutes ${when || 'a day'}` : 'A few minutes a day';
  const all = {
    plan: {
      key: 'plan',
      title: goal ? `A clear plan to ${goal}` : course ? `All of ${course}` : 'A course built around you',
      body: course
        ? `Every lesson of ${course}, starting at your level and built from your answers.`
        : 'Every lesson starts at your level and is built from your answers.',
    },
    courses: {
      key: 'courses',
      title: 'Every course on Teyro',
      body: 'Coding, AI, money, leadership and more, including courses from creators.',
    },
    habit: {
      key: 'habit',
      title: 'Learning becomes a daily habit',
      body: `${pace}, a reminder from Tey at your time and a streak you won't want to break.`,
    },
    practice: ctx.value?.story
      ? {
          key: 'practice',
          title: 'Lessons you want to finish',
          body: 'Each one reads like a story, then has you use the idea straight away, so it stays with you.',
        }
      : {
          key: 'practice',
          title: 'You can actually do it',
          body: 'Every lesson has you use the idea straight away and explain it back, so it stays with you after the lesson.',
        },
    certificate: {
      key: 'certificate',
      title: 'Proof you can show',
      body: `Finish ${course ? 'the course' : 'a course'} and get a certificate with your name, ready to add to LinkedIn.`,
    },
    people: {
      key: 'people',
      title: 'You keep showing up',
      body: 'Weekly leagues, friends to race and a course community make skipping feel like missing out.',
    },
    limits: {
      key: 'limits',
      title: goal || course ? 'Nothing stops your plan' : 'Nothing stops you',
      body: 'No daily limit, unlimited hearts and a free streak repair every month, so one bad day never undoes your progress.',
    },
  };
  switch (moment) {
    case 'ONBOARDING':
      // Their plan first: the paywall unlocks the plan they just built.
      return [all.plan, all.habit, all.practice, all.certificate, all.people, all.limits];
    case 'DAILY_LIMIT':
    case 'OUT_OF_HEARTS':
    case 'STREAK_REPAIR':
      return [all.limits, course ? all.plan : all.courses, all.habit, all.practice, all.people];
    case 'LOCKED_LESSON':
    case 'AFTER_SUCCESS':
      return course
        ? [all.plan, all.practice, all.certificate, all.courses, all.limits]
        : [all.courses, all.practice, all.certificate, all.habit, all.limits];
    default:
      return course
        ? [all.plan, all.habit, all.practice, all.certificate, all.people, all.limits]
        : [all.courses, all.habit, all.practice, all.certificate, all.people, all.limits];
  }
}

/**
 * The paywall's first screen (founder, 2026-12-23: "our paywall is too
 * long"): the same benefits, one line each, so the screen never scrolls.
 */
export function pointsFor(moment: PaywallMoment, ctx: PaywallContext = {}): { key: string; text: string }[] {
  const course = ctx.courseTitle?.trim();
  const minutes = ctx.value?.minutesPerDay;
  const when = ctx.when?.trim() || 'a day';
  const text: Record<string, string> = {
    plan: course ? `All of ${course}, starting at your level` : 'A course built from your answers',
    courses: 'Every course on Teyro, from coding to money',
    habit: minutes
      ? `${minutes} minutes ${when}, with a nudge from Tey`
      : 'A few minutes a day, with a nudge from Tey',
    practice: ctx.value?.story
      ? 'Lessons that read like a story, with practice built in'
      : 'You use every idea straight away, so it sticks',
    certificate: 'A certificate with your name when you finish',
    people: 'Weekly leagues and friends to race',
    limits: 'No daily limit and unlimited hearts',
  };
  const keys = benefitsFor(moment, ctx).map((b) => b.key);
  // In onboarding the fourth line is what they'd miss most: no limits.
  const picked = moment === 'ONBOARDING' ? ['plan', 'habit', 'practice', 'limits'] : keys.slice(0, 4);
  return picked.map((key) => ({ key, text: text[key] }));
}

/** What stopped someone at the card form, and an honest answer to it. */
export type StopReason = 'CARD_SURPRISE' | 'CHARGE_WORRY' | 'NO_CARD' | 'TOO_EXPENSIVE' | 'FORM_PROBLEM';

export function planLabel(plan: ProPlan): string {
  return plan === 'YEARLY' ? 'Yearly' : 'Monthly';
}

/** What the main button says: exactly what happens next. */
export function ctaFor(opts: { trial: boolean; trialDays: number; plan: ProPlan; dueTodayMinor: number }): string {
  // Founder, 2026-12-21: "the cta should be start my free trial" (replaces
  // the 2026-12-18 "Try for $0.00").
  if (opts.trial) return 'Start my free trial';
  return `Subscribe for ${formatPrice(opts.dueTodayMinor)}`;
}
