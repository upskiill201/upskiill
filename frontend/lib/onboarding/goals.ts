/**
 * Why the learner is learning: onboarding v3's "Why are you learning X?"
 * screen. The answer drives Tey's reaction, the outcome screen's "why it
 * matters", the paywall headline ("Ada, your plan to get rich") and Tey's
 * trial emails, so it lives in one place.
 *
 * Founder, 2026-12-13: the goals come from the topic they picked. A money
 * course asks money goals, a coding course coding goals: 4 per topic, the
 * first one (the obvious reason for that topic) already selected.
 *
 * Topics are live Course.category values. A category with no set here uses
 * GENERIC. Keep backend/src/user-onboarding/onboarding-goals.ts in step: the
 * server only accepts ids it knows, and words the trial emails with `phrase`.
 */

import type { ArtName } from '@/components/art/Art';

export type GoalId = string;

export interface Goal {
  id: GoalId;
  /** The option on the goal screen. */
  label: string;
  /** Finishes "your plan to …" in the paywall headline. */
  phrase: string;
  /** The outcome screen's "why it matters": what the skill is for, never a promise. */
  why: string;
  art: ArtName;
}

const g = (id: string, label: string, phrase: string, why: string, art: ArtName): Goal => ({ id, label, phrase, why, art });

/** Course.category → its 4 goals, the default first. */
export const GOALS_BY_TOPIC: Record<string, Goal[]> = {
  'Personal Finance': [
    g('money-rich', 'Get rich', 'build real wealth', 'The money habits behind lasting wealth, one move at a time.', 'coins'),
    g('money-freedom', 'Reach financial freedom', 'reach financial freedom', 'A clear path to money working for you, not the other way round.', 'mountain'),
    g('money-debt', 'Get out of debt', 'get out of debt', 'A calm plan to pay it down and stay out.', 'wallet'),
    g('money-invest', 'Invest for my future', 'invest for your future', 'How investing works, so your money can grow while you live.', 'chart'),
  ],
  Coding: [
    g('code-job', 'Land a job in tech', 'land a job in tech', 'Practical skills you can show when you apply, not just a course title on your CV.', 'briefcase'),
    g('code-build', 'Build my own app', 'build your own app', 'Real things you make yourself, step by step, for your own idea.', 'rocket'),
    g('code-automate', 'Automate boring work', 'automate the boring work', 'Small programs that take the repetitive work off your plate.', 'gear'),
    g('code-grow', 'Grow in my current job', 'grow in your job', 'Skills that make you the go-to person on your team.', 'chart'),
  ],
  AI: [
    g('ai-faster', 'Use AI to work faster', 'work faster with AI', 'Getting more done with AI in the work you already do.', 'chip'),
    g('ai-keep-up', 'Keep up with AI', 'keep up with AI', 'Using AI with confidence instead of feeling left behind.', 'bulb'),
    g('ai-build', 'Build things with AI', 'build things with AI', 'Making real tools and apps with AI, step by step.', 'rocket'),
    g('ai-job', 'Get an AI job', 'get a job in AI', 'Practical AI skills you can show when you apply.', 'briefcase'),
  ],
  Career: [
    g('career-job', 'Land a better job', 'land a better job', 'Applications, interviews and offers, practised before they count.', 'briefcase'),
    g('career-promoted', 'Get promoted', 'get promoted', 'The things that get you noticed at work, practised until they feel natural.', 'trophy'),
    g('career-pay', 'Earn a higher salary', 'earn a higher salary', 'Knowing your worth and asking for it, clearly.', 'coins'),
    g('career-change', 'Change careers', 'change careers', 'A step-by-step way into work you actually want.', 'signpost'),
  ],
  Communication: [
    g('comm-confident', 'Speak with confidence', 'speak with confidence', 'Saying what you mean, clearly, when it counts.', 'mic'),
    g('comm-write', 'Write clearly at work', 'write clearly at work', 'Emails and messages people read, understand and act on.', 'envelope'),
    g('comm-persuade', 'Persuade people', 'persuade people', 'Getting people on your side without pushing.', 'bubbles'),
    g('comm-shine', 'Shine in interviews and meetings', 'shine in interviews and meetings', 'Holding the room when the moment matters.', 'easel'),
  ],
  'Leadership & Management': [
    g('lead-team-well', 'Lead my team well', 'lead your team well', 'The moments that make or break a team, rehearsed before they happen.', 'team'),
    g('lead-manager', 'Become a manager', 'become a manager', 'What managers actually do, learned before the title arrives.', 'badge'),
    g('lead-hard-talks', 'Handle hard conversations', 'handle hard conversations', 'Saying the difficult thing kindly, and keeping the relationship.', 'bubbles'),
    g('lead-deliver', 'Build a team that delivers', 'build a team that delivers', 'Clear goals, fair feedback and a team that gets things done.', 'target'),
  ],
  Business: [
    g('biz-start', 'Start my own business', 'start your own business', 'Testing an idea and getting your first customers, step by step.', 'rocket'),
    g('biz-grow', 'Grow my business', 'grow your business', 'More customers and better decisions, every month.', 'chart'),
    g('biz-profit', 'Make more profit', 'make more profit', 'Pricing, costs and cash you understand and control.', 'pie'),
    g('biz-side', 'Earn on the side', 'earn on the side', 'A small business that fits around your life.', 'shop'),
  ],
  'Negotiation & Conflict': [
    g('neg-worth', "Get paid what I'm worth", "get paid what you're worth", 'Asking for more, calmly, and getting a fair yes.', 'coins'),
    g('neg-deals', 'Win better deals', 'win better deals', 'Preparing, asking and trading so both sides win.', 'certificate'),
    g('neg-conflict', 'Handle conflict calmly', 'handle conflict calmly', 'Cooling things down and finding a way forward.', 'heart'),
    g('neg-stand-up', 'Stand up for myself', 'stand up for yourself', 'Saying no, and asking for what you need, without guilt.', 'shield'),
  ],
};

/** Any topic without its own set. */
export const GENERIC_GOALS: Goal[] = [
  g('grow-at-work', 'Grow in my career', 'grow in your career', 'The things that get you noticed at work, practised until they feel natural.', 'chart'),
  g('build-my-own', 'Build my own thing', 'build your own thing', 'Real things you make yourself, step by step, for your own idea.', 'rocket'),
  g('tech-job', 'Land a new job', 'land a new job', 'Practical skills you can show when you apply, not just a course title on your CV.', 'laptop'),
  g('stay-sharp', 'Keep my brain sharp', 'keep your brain sharp', 'Something new every day that keeps your mind working.', 'brain'),
];

/** Goals from before 2026-12-13, still in saved answers and older accounts. */
const LEGACY_GOALS: Goal[] = [
  g('money', 'Get better with money', 'take control of your money', 'Calmer, clearer money decisions, every month.', 'piggy'),
  g('lead-team', 'Lead a team', 'lead a team', 'The moments that make or break a team, rehearsed before they happen.', 'team'),
  g('speak-confidently', 'Speak with confidence', 'speak with confidence', 'Saying what you mean, clearly, when it counts.', 'mic'),
  g('keep-up-ai', 'Keep up with AI', 'keep up with AI', 'Using AI with confidence instead of feeling left behind.', 'chip'),
];

const ALL: Goal[] = [...Object.values(GOALS_BY_TOPIC).flat(), ...GENERIC_GOALS, ...LEGACY_GOALS];

/** The 4 goals for a course's category, the default first. */
export function goalsForTopic(category: string | null | undefined): Goal[] {
  return (category && GOALS_BY_TOPIC[category]) || GENERIC_GOALS;
}

/** The goal pre-selected for a topic: the obvious reason to learn it. */
export function defaultGoalFor(category: string | null | undefined): Goal {
  return goalsForTopic(category)[0];
}

export function goalById(id: unknown): Goal | null {
  return ALL.find((x) => x.id === id) ?? null;
}

/** Every id the server must accept, kept in step with the backend list. */
export const ALL_GOAL_IDS = ALL.map((x) => x.id);
