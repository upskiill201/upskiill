/**
 * The free-trial gate is for new learners only (founder, 2026-12-03:
 * "nothing needs to happen to users already in the app"). Accounts created
 * before this moment are never gated, whatever state their onboarding is
 * in. Set ONBOARDING_TRIAL_GATE_FROM (ISO date) to the deploy time on
 * Render to move it; the default is when the founder shipped it to production.
 */
const DEFAULT_TRIAL_GATE_FROM = '2026-12-03T17:45:00Z';
export function trialGateFrom(): Date {
  const raw = process.env.ONBOARDING_TRIAL_GATE_FROM;
  const at = raw ? new Date(raw) : new Date(DEFAULT_TRIAL_GATE_FROM);
  return Number.isNaN(at.getTime()) ? new Date(DEFAULT_TRIAL_GATE_FROM) : at;
}
/** Is this account new enough to need the free trial to get in? */
export function trialGateApplies(createdAt: Date | null | undefined): boolean {
  return !!createdAt && createdAt.getTime() >= trialGateFrom().getTime();
}
