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

export interface Partner {
  code: string;
  name: string;
  /** Sign-ups before this day are not theirs (the deal hadn't started). */
  startsAt: string;
  /** One-off bounty per paying learner, in US cents, by the plan of their first payment. */
  bountyMonthlyCents: number;
  bountyYearlyCents: number;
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
