/**
 * Onboarding v3 state on this device. Survives closing the tab, so a learner
 * comes back exactly where they left off ("Welcome back, Ada. Your lesson is
 * waiting."), with the lesson they finished and the rewards waiting for them.
 */

import { FLOW_VERSION, STEP_DEF, STEP_INDEX, flowFor, nextOf, type AnswersV3, type StepId } from './flow';
import { readCampaign, storedVisitorId } from '@/lib/acquisition/campaign';

export const V3_STORAGE_KEY = 'teyro_onboarding_v3';

export interface PendingRewards {
  lessonXp: number;
  chestCoins: number;
  streakFreezes: number;
}

export interface OnboardingV3State {
  schemaVersion: 3;
  step: StepId;
  /** The furthest step reached, so resume never goes backwards. */
  furthest: StepId;
  answers: AnswersV3;
  anonymousId: string;
  startedAt: string;
  /** The onboarding version they opened it on (FLOW_VERSION); missing on older saves. */
  flow?: string;
  lastSeen: string;
  rewards: PendingRewards | null;
  signedUp: boolean;
  /** Past the paywall (trial, Pro, or no trial possible): the last screens may show. */
  pastPaywall?: boolean;
  completedAt: string | null;
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function fresh(): OnboardingV3State {
  const now = new Date().toISOString();
  // A device that came in through a campaign landing page (lib/acquisition)
  // keeps the id it was given there, so HQ sees one journey, not two. So
  // does a device that read the website first (components/analytics/SiteTracker).
  const anonymousId = readCampaign()?.funnelId ?? storedVisitorId() ?? uuid();
  return {
    schemaVersion: 3,
    step: 'welcome',
    furthest: 'welcome',
    answers: { anonymousId },
    anonymousId,
    startedAt: now,
    flow: FLOW_VERSION,
    lastSeen: now,
    rewards: null,
    signedUp: false,
    completedAt: null,
  };
}

export function loadV3(): OnboardingV3State {
  if (typeof window === 'undefined') return fresh();
  try {
    const raw = window.localStorage.getItem(V3_STORAGE_KEY);
    if (!raw) return fresh();
    const parsed = JSON.parse(raw) as OnboardingV3State;
    // The "New to it, or know some?" step was folded into the experience
    // question (2026-10-27): a save parked on it resumes at the commit screen;
    // one that never picked a path starts with lesson 1.
    if ((parsed?.step as string) === 'path' || (parsed?.furthest as string) === 'path') {
      const knows = parsed.answers?.experienceLevel === 'some' || parsed.answers?.experienceLevel === 'lots';
      parsed.answers = { ...parsed.answers, path: parsed.answers?.path ?? 'start', knowsSome: parsed.answers?.knowsSome ?? knows };
      if ((parsed.step as string) === 'path') parsed.step = 'commit';
      if ((parsed.furthest as string) === 'path') parsed.furthest = 'commit';
    }
    // A save parked inside the taste lesson reopens on its intro: the player
    // can't resume mid-lesson, so the lesson starts over from there.
    if ((parsed?.step as string) === 'lesson') parsed.step = 'lesson-intro';
    if (parsed?.schemaVersion !== 3 || !(parsed.step in STEP_INDEX)) return fresh();
    // Parked on a screen that has left the flow (the splash, lesson 1 before
    // the trial, the install screen…): on to the next one that's still here.
    const path = parsed.answers?.path;
    if (!flowFor(path).some((s) => s.id === parsed.step)) parsed.step = nextOf(parsed.step, path);
    // Parked on a screen that now comes after the paywall, without having been
    // through it: back on the way there.
    if (STEP_DEF[parsed.step].afterPaywall && !parsed.pastPaywall) parsed.step = parsed.signedUp ? 'plan' : 'goal';
    return parsed;
  } catch {
    return fresh();
  }
}

export function saveV3(state: OnboardingV3State): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(V3_STORAGE_KEY, JSON.stringify({ ...state, lastSeen: new Date().toISOString() }));
  } catch {
    /* private mode: the flow still works, it just won't resume */
  }
}

export function clearV3(): void {
  try {
    window.localStorage.removeItem(V3_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** Furthest of two steps. */
export function furthestOf(a: StepId, b: StepId): StepId {
  return STEP_INDEX[a] >= STEP_INDEX[b] ? a : b;
}
