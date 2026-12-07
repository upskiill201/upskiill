/**
 * Creator partners (founder, 2026-12-07). Each creator has a tracked link,
 * teyro.app/<code>, and a backup ?ref=<code> that works on any Teyro link.
 * Both stamp the device as campaign `<code>` (lib/acquisition/campaign.ts), so
 * every onboarding event it sends carries `source = "<code>:<platform>"` and
 * the backend credits the account it signs up with (backend/src/partner).
 * Attribution window: 30 days from the click; the latest link wins.
 *
 * Adding a creator: the code here, the entry in backend/src/partner/partners.ts,
 * and a one-line page at app/<code>/page.tsx.
 */

import { captureCampaign, type Campaign } from './campaign';
import { flushOnboarding, trackOnboarding } from '@/lib/onboarding/v3/track';

export const CREATOR_CODES = ['bless'] as const;

export function isCreatorCode(code: string | null | undefined): boolean {
  return !!code && (CREATOR_CODES as readonly string[]).includes(code.toLowerCase());
}

/** `/bless` (the tracked link itself), for the header and footer to step aside. */
export function isCreatorLink(pathname: string | null | undefined): boolean {
  return !!pathname && isCreatorCode(pathname.replace(/^\/|\/$/g, ''));
}

/** Credit this device to a creator and log the visit (step `lp_<code>`, as campaign landings do). */
export function captureCreator(code: string): Campaign {
  const slug = code.toLowerCase();
  const c = captureCampaign(slug, window.location.search, navigator.userAgent);
  trackOnboarding(c.funnelId, `lp_${slug}`, 'VIEW', { answerValue: c.src });
  flushOnboarding();
  return c;
}
