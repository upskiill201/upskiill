/**
 * Creator partners (founder, 2026-12-07): creators who post about Teyro and
 * earn a one-off bounty for each paying learner they send.
 *
 *   tracked link   teyro.app/<code>          (frontend/app/<code>/page.tsx)
 *   backup         ?ref=<code> on any link   (components/referral/ReferralCapture)
 *   window         30 days from the click    (lib/acquisition/campaign.ts)
 *
 * A click stamps the device as campaign `<code>`; every onboarding event it
 * sends then carries `source = "<code>:<platform>"`, and those events are tied
 * to the account at sign-up. That is all the attribution there is.
 *
 * Adding a creator: an entry here, the same code in
 * frontend/lib/acquisition/creators.ts, and a one-line page at
 * frontend/app/<code>/page.tsx. Their private dashboard link is listed in
 * Teyro HQ → Campaigns.
 */
import type { PricingTier } from '../pro/pricing-tiers';

export interface Partner {
  code: string;
  name: string;
  /** Sign-ups before this day are not theirs (the deal hadn't started). */
  startsAt: string;
  /** One-off bounty per paying learner, in US cents, by the plan of their first payment. */
  bountyMonthlyCents: number;
  bountyYearlyCents: number;
  /**
   * Bounty by the learner's price tier (src/pro/pricing-tiers.ts). A tier not
   * listed pays the flat amounts above. Partners signed on the flat $5 / $18
   * keep it until they've had their 14 days' notice; then add
   * `tierBounty: SCALED_TIER_BOUNTY` here.
   */
  tierBounty?: Partial<Record<PricingTier, { monthlyCents: number; yearlyCents: number }>>;
}

/**
 * The bounty scaled to each tier's price, keeping today's share of it
 * (founder, 2026-12-21): T2 $3 / $11, T3 $1.50 / $5.50. For new partners, and
 * for signed partners once their notice period has run.
 */
export const SCALED_TIER_BOUNTY: Partner['tierBounty'] = {
  T2: { monthlyCents: 300, yearlyCents: 1100 },
  T3: { monthlyCents: 150, yearlyCents: 550 },
};

/** One-off bounty for a paying learner, by the plan and tier of their first payment. */
export function bountyCents(partner: Partner, plan: 'MONTHLY' | 'YEARLY', tier: PricingTier = 'T1'): number {
  const scaled = partner.tierBounty?.[tier];
  if (scaled) return plan === 'YEARLY' ? scaled.yearlyCents : scaled.monthlyCents;
  return plan === 'YEARLY' ? partner.bountyYearlyCents : partner.bountyMonthlyCents;
}

export const PARTNERS: Partner[] = [
  {
    code: 'bless',
    name: 'Bless',
    startsAt: '2026-12-07T00:00:00Z',
    bountyMonthlyCents: 500,
    bountyYearlyCents: 1800,
  },
];

export const partnerByCode = (code: string): Partner | undefined =>
  PARTNERS.find((p) => p.code === code.toLowerCase());
