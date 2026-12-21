/**
 * Prices by country (founder, 2026-12-21): three tiers so a learner pays what
 * a subscription is worth where they live. Plan and reasoning: the "Teyro
 * local pricing plan" doc.
 *
 *   T1  100%  $12.99 a month, $59.99 a year  (today's prices)
 *   T2  ~60%  $7.99, $35.99
 *   T3  ~30%  $3.99, $17.99
 *
 * Which tier a learner pays:
 *   - on the paywall: the country their connection comes from (teyro_country
 *     cookie, set by the website from the host's IP lookup). Display only.
 *   - a card payment: the country of the bank that issued the card. If that
 *     gives another tier, checkout stops with PRICE_CHANGED and charges
 *     nothing until the learner has seen the new price.
 *   - Mobile Money: the wallet's country (all Mobile Money countries are T3).
 *   - a country that isn't listed, or no country at all: T1.
 *
 * Moving a country is a one-line change here. PRO_TIERED_PRICING=off puts
 * everyone back on T1 without a deploy.
 */
import type { ProPlan } from '@prisma/client';

export type PricingTier = 'T1' | 'T2' | 'T3';
export const PRICING_TIERS: PricingTier[] = ['T1', 'T2', 'T3'];

/** US cents per plan, per tier. T1 must stay equal to PRO_PRICES_MINOR. */
export const TIER_PRICES_MINOR: Record<PricingTier, Record<ProPlan, number>> = {
  T1: { MONTHLY: 1299, YEARLY: 5999 },
  T2: { MONTHLY: 799, YEARLY: 3599 },
  T3: { MONTHLY: 399, YEARLY: 1799 },
};

/** Stripe lookup keys; T1 keeps the keys every current subscriber is on. */
export const TIER_PRICE_LOOKUP_KEYS: Record<
  PricingTier,
  Record<ProPlan, string>
> = {
  T1: {
    MONTHLY: 'teyro_pro_monthly_usd_v1',
    YEARLY: 'teyro_pro_yearly_usd_v1',
  },
  T2: {
    MONTHLY: 'teyro_pro_monthly_usd_t2_v1',
    YEARLY: 'teyro_pro_yearly_usd_t2_v1',
  },
  T3: {
    MONTHLY: 'teyro_pro_monthly_usd_t3_v1',
    YEARLY: 'teyro_pro_yearly_usd_t3_v1',
  },
};

// prettier-ignore
const T2_COUNTRIES = [
  // Central and Eastern, Southern Europe
  'PL', 'PT', 'GR', 'CZ', 'SK', 'HU', 'RO', 'BG', 'HR', 'SI', 'RS', 'BA', 'ME', 'MK', 'AL', 'LT', 'LV', 'EE', 'CY', 'MT',
  // Gulf outside T1
  'SA', 'BH', 'OM',
  // Latin America (upper)
  'BR', 'MX', 'CL', 'AR', 'UY', 'CR', 'PA',
  // Africa (upper)
  'ZA', 'MU', 'BW', 'NA',
  // Asia (upper)
  'MY', 'CN', 'TH',
];

// prettier-ignore
const T3_COUNTRIES = [
  // West and Central Africa
  'NG', 'CM', 'GH', 'SN', 'CI', 'BJ', 'BF', 'TG', 'ML', 'NE', 'GN', 'SL', 'LR', 'GM', 'GW', 'MR', 'CV',
  'CG', 'CD', 'GA', 'TD', 'CF', 'GQ',
  // East and Southern Africa
  'KE', 'UG', 'RW', 'TZ', 'ET', 'BI', 'SS', 'SO', 'DJ', 'ER', 'ZM', 'ZW', 'MW', 'MZ', 'AO', 'MG', 'LS', 'SZ', 'KM', 'SC',
  // North Africa
  'EG', 'MA', 'DZ', 'TN', 'LY', 'SD',
  // South Asia
  'IN', 'PK', 'BD', 'LK', 'NP', 'BT', 'MV', 'AF',
  // South-East Asia
  'PH', 'ID', 'VN', 'KH', 'LA', 'MM', 'TL',
  // Other lower-price markets
  'TR', 'CO', 'PE', 'BO', 'EC', 'PY', 'VE', 'GT', 'HN', 'NI', 'SV', 'DO', 'HT', 'JM',
  'UA', 'MD', 'GE', 'AM', 'AZ', 'UZ', 'KG', 'TJ', 'KZ', 'MN',
  'JO', 'LB', 'IQ', 'SY', 'YE', 'IR', 'PS',
];

const TIER_BY_COUNTRY: Record<string, PricingTier> = {};
for (const c of T2_COUNTRIES) TIER_BY_COUNTRY[c] = 'T2';
for (const c of T3_COUNTRIES) TIER_BY_COUNTRY[c] = 'T3';

/** Two-letter country code, upper case, or null for anything else. */
export function normalizeCountry(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const c = raw.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(c) && c !== 'XX' ? c : null;
}

/** Tiered prices on unless PRO_TIERED_PRICING=off (founder, 2026-12-21: on right away). */
export function isTieredPricingOn(): boolean {
  return (
    (process.env.PRO_TIERED_PRICING ?? 'on').trim().toLowerCase() !== 'off'
  );
}

/** The tier for a country; unknown or missing countries pay T1. */
export function tierForCountry(
  country: string | null | undefined,
): PricingTier {
  if (!isTieredPricingOn()) return 'T1';
  const c = normalizeCountry(country);
  return (c && TIER_BY_COUNTRY[c]) || 'T1';
}

/** Turns a stored value back into a tier; anything unknown is T1. */
export function asTier(raw: unknown): PricingTier {
  return raw === 'T2' || raw === 'T3' ? raw : 'T1';
}

export function tierPriceMinor(tier: PricingTier, plan: ProPlan): number {
  return TIER_PRICES_MINOR[tier][plan];
}

/**
 * Founding and exit offers are not shown in T3: its price is already the
 * floor (founder, 2026-12-21).
 */
export function tierAllowsOffers(tier: PricingTier): boolean {
  return tier !== 'T3';
}

/** The visitor's country from the website's cookie (display and analytics only). */
export function countryFromCookies(cookies: unknown): string | null {
  const jar = cookies as Record<string, unknown> | null | undefined;
  return normalizeCountry(jar?.teyro_country);
}
