/**
 * The paywall, ready before anyone reaches it (founder, 2026-12-23: "make it
 * instant"). Two waits used to happen on screen: the prices from the server
 * and Stripe's form. Both now start screens earlier.
 */
import { proApi, type ProPlans } from './api';

const FRESH_MS = 10 * 60_000;
let plans: { at: number; value: ProPlans } | null = null;
let asking = false;

/** The paywall's code, and with it Stripe's script. */
export const loadPaywall = () => import('@/components/pro/ProPaywall');

export function warmPaywallCode(): void {
  void loadPaywall().catch(() => undefined);
}

/** The prices. Only once signed in: they depend on the account. */
export function warmPlans(): void {
  if (asking || peekPlans()) return;
  asking = true;
  proApi
    .plans()
    .then((value) => {
      plans = { at: Date.now(), value };
    })
    .catch(() => undefined)
    .finally(() => {
      asking = false;
    });
}

/** What was fetched ahead, if it's recent. The paywall still asks again. */
export function peekPlans(): ProPlans | null {
  return plans && Date.now() - plans.at < FRESH_MS ? plans.value : null;
}

export function forgetPlans(): void {
  plans = null;
}
