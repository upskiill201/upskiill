/**
 * Teyro Pro: one subscription that unlocks every course.
 *
 * Every number the paywall shows comes from here or from Stripe's live
 * prices, never from copy. Founder decisions, 2026-10-22: $12.99/month,
 * $59.99/year, 7-day trial with a card, 2 free lessons a day, a one-time
 * 30% first-year offer only for "too expensive", creators paid from a 50%
 * per-subscriber pool.
 */
import type { ProPlan } from '@prisma/client';
import { type PricingTier, tierPriceMinor } from './pricing-tiers';

export const PRO_PRICES_MINOR: Record<ProPlan, number> = {
  MONTHLY: 1299,
  YEARLY: 5999,
};

/** Stripe lookup keys; prices are immutable, so a new price is a new _vN key. */
export const PRO_PRICE_LOOKUP_KEYS: Record<ProPlan, string> = {
  MONTHLY: 'teyro_pro_monthly_usd_v1',
  YEARLY: 'teyro_pro_yearly_usd_v1',
};
export const PRO_PRODUCT_ID = 'teyro_pro';
export const PRO_EXIT_COUPON_ID = 'teyro_pro_exit_y1_30_v1';
export const PRO_PORTAL_CONFIG_KEY = 'pro_portal_v1';

/** Stripe API version for Pro only; the legacy course client stays on acacia. */
export const PRO_STRIPE_API_VERSION = '2026-03-25.dahlia';

export const PRO_TRIAL_DAYS = 7;
/** Trial reminder lands between 48h and 24h before the trial ends (day 5). */
export const PRO_TRIAL_REMINDER_HOURS_BEFORE = 48;

export const PRO_EXIT_OFFER = {
  kind: 'EXIT_YEARLY_FIRST_YEAR',
  plan: 'YEARLY' as ProPlan,
  percentOff: 30,
  hours: 24,
} as const;

/**
 * Christmas founding-member offer (founder, 2026-12-17): 30% off for as long
 * as the learner stays, once ever, with a 24-hour window per learner that
 * starts the first time they see it. The whole offer closes for everyone at
 * PRO_FOUNDING_ENDS_AT (default the start of 2027-01-01 UTC), and the price
 * really goes up then: the deadline is real, never a fake timer. Any plan.
 */
export const PRO_FOUNDING_COUPON_ID = 'teyro_pro_founding_forever_30_v1';
export const PRO_FOUNDING_OFFER = {
  kind: 'FOUNDING_XMAS_2026',
  // Stored on the row only because ProOffer.plan is required; the founding
  // price applies to both plans (validOffer checks the kind, not the plan).
  plan: 'YEARLY' as ProPlan,
  percentOff: 30,
  hours: 24,
} as const;

const FOUNDING_DEFAULT_END = '2027-01-01T00:00:00Z';
/** The exit offer rests while the founding price runs, then for January. */
const EXIT_PAUSE_DEFAULT_END = '2027-02-01T00:00:00Z';

function envDate(name: string, fallback: string): Date | null {
  const raw = process.env[name]?.trim() || fallback;
  if (raw === 'off') return null;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? new Date(fallback) : d;
}

/** When the founding offer closes for everyone; null when switched off. */
export function proFoundingEndsAt(): Date | null {
  return envDate('PRO_FOUNDING_ENDS_AT', FOUNDING_DEFAULT_END);
}

/** No new exit offers before this (existing live ones are still honoured). */
export function proExitOfferPaused(now: Date = new Date()): boolean {
  const until = envDate('PRO_EXIT_PAUSED_UNTIL', EXIT_PAUSE_DEFAULT_END);
  return !!until && now < until;
}

export function isFoundingOfferKind(kind: string): boolean {
  return kind === PRO_FOUNDING_OFFER.kind;
}

/** Price after a percent-off coupon, rounded the way Stripe rounds it. */
export function discountedMinor(plan: ProPlan, percentOff: number, tier: PricingTier = 'T1'): number {
  return Math.round(tierPriceMinor(tier, plan) * (1 - percentOff / 100));
}

/** Whether an offer row's discount applies to this plan. */
export function offerCoversPlan(offer: { kind: string; plan: ProPlan }, plan: ProPlan): boolean {
  return isFoundingOfferKind(offer.kind) || offer.plan === plan;
}

/** Grace after a failed renewal. A failed first charge after a trial gets none. */
export function proGraceDays(): number {
  const n = Number(process.env.PRO_GRACE_DAYS ?? 7);
  return Number.isFinite(n) && n >= 0 ? n : 7;
}

/** Free lessons a day (founder, 2026-10-22: 2, changed from 3). */
export function proFreeDailyCap(): number {
  const n = Number(process.env.PRO_FREE_DAILY_CAP ?? 2);
  return Number.isInteger(n) && n > 0 ? n : 2;
}

export function proPoolSharePct(): number {
  const n = Number(process.env.PRO_POOL_SHARE_PCT ?? 50);
  return Number.isInteger(n) && n >= 0 && n <= 100 ? n : 50;
}

/** Days a free learner waits before moving their free course to another. */
export const FREE_COURSE_SWITCH_DAYS = 30;

/** Checkout attempt caps per user: the card-testing defence. */
export const PRO_ATTEMPTS_PER_HOUR = 5;
export const PRO_ATTEMPTS_PER_DAY = 10;

export function isProductionEnvironment(): boolean {
  return (
    process.env.ENVIRONMENT === 'production' ||
    (process.env.NODE_ENV === 'production' && !process.env.ENVIRONMENT)
  );
}

/**
 * Pro gates access only when switched on. Unset means on everywhere except
 * production, so staging and local dev get it automatically and production
 * waits for the founder to set PRO_ENABLED=true on launch day.
 */
export function isProEnabled(): boolean {
  const flag = process.env.PRO_ENABLED;
  if (flag === 'true') return true;
  if (flag === 'false') return false;
  return !isProductionEnvironment();
}

export const PAYWALL_MOMENTS = [
  'ONBOARDING',
  'LOCKED_LESSON',
  'DAILY_LIMIT',
  'OUT_OF_HEARTS',
  'AFTER_SUCCESS',
  'RETURN_AFTER_BREAK',
  'DEEP_LINK',
  'SETTINGS',
  'STREAK_REPAIR',
  // The app's lock: no Pro (trial ended unpaid, plan over, never started).
  'PRO_REQUIRED',
] as const;
export type PaywallMoment = (typeof PAYWALL_MOMENTS)[number];
