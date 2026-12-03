/**
 * Resume onboarding v3 from the account (founder, 2026-12-03).
 *
 * OnboardingGate sends a learner who signed up but never started the free
 * trial back to /onboarding. On a device with no saved progress (cleared, or
 * a different device) the flow would otherwise start again from the splash;
 * instead it picks up from the account's own copy of the answers, at the step
 * the account reached (never before "pick your character", never past the
 * paywall).
 */

import { STEPS, STEP_INDEX, type AnswersV3, type StepId } from './flow';
import type { OnboardingV3State } from './store';

interface AccountSession {
  exists?: boolean;
  onboardingComplete?: boolean;
  currentStep?: number;
  answers?: AnswersV3 | null;
}

export async function resumeFromAccount(local: OnboardingV3State): Promise<OnboardingV3State | null> {
  try {
    const res = await fetch('/api/user-onboarding', { credentials: 'include' });
    if (!res.ok) return null;
    const s = (await res.json()) as AccountSession;
    // Only a v3 session (it has a goal) that isn't finished.
    if (!s?.exists || s.onboardingComplete || !s.answers?.goal) return null;
    const reached = typeof s.currentStep === 'number' ? s.currentStep : -1;
    const idx = Math.min(Math.max(reached, STEP_INDEX.character), STEP_INDEX.paywall);
    const step: StepId = STEPS[idx]?.id ?? 'character';
    const anonymousId = s.answers.anonymousId ?? local.anonymousId;
    return {
      ...local,
      step,
      furthest: step,
      signedUp: true,
      anonymousId,
      answers: { ...s.answers, anonymousId },
      lastSeen: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}
