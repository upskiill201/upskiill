/**
 * Social campaign attribution (founder, 2026-12-06).
 *
 * Our social accounts send viewers to a landing page (e.g. /money for
 * "Money with Teyro" on Instagram, TikTok and YouTube). The landing page
 * stamps the device here; onboarding reads it back so Teyro HQ can
 * follow one device from the landing page all the way into the app:
 *
 *   landing view → landing button → onboarding → sign-up → trial → app
 *
 * The device's funnel id IS its onboarding anonymousId (lib/onboarding/v3/store
 * starts a fresh flow with it), so every step lands in onboarding_events under
 * one id. Landing screens use steps prefixed `lp_` so the regular
 * onboarding funnel can leave them out.
 *
 * Nothing personal is stored: a campaign name, a platform and a random id.
 */

import { V3_STORAGE_KEY } from '@/lib/onboarding/v3/store';

export type CampaignSrc = 'instagram' | 'tiktok' | 'youtube' | 'other';

export interface Campaign {
  campaign: string;
  src: CampaignSrc;
  funnelId: string;
  at: string;
}

const KEY = 'teyro:campaign';
/** Attribution window: a device that landed more than 30 days ago is organic again. */
const WINDOW_MS = 30 * 86_400_000;

function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/**
 * Which platform sent the visitor: the bio link's `?s=` / `utm_source` first
 * (each account's bio carries its own), then the in-app browser's user agent
 * as a fallback for links shared without the tag.
 */
export function campaignSrc(search: string, userAgent = ''): CampaignSrc {
  const p = new URLSearchParams(search);
  const raw = (p.get('s') ?? p.get('src') ?? p.get('utm_source') ?? '').toLowerCase();
  if (/^(ig|insta|instagram)/.test(raw)) return 'instagram';
  if (/^(tt|tiktok)/.test(raw)) return 'tiktok';
  if (/^(yt|youtube)/.test(raw)) return 'youtube';
  if (raw) return 'other';
  const ua = userAgent.toLowerCase();
  if (ua.includes('instagram')) return 'instagram';
  if (ua.includes('musical_ly') || ua.includes('bytedance') || ua.includes('tiktok')) return 'tiktok';
  return 'other';
}

/**
 * The course each campaign's visitors start on: already selected on
 * onboarding's "I want to learn…" screen, so they only tap Continue.
 */
export const CAMPAIGN_COURSE_SLUG: Record<string, string> = {
  money: 'make-money-work-for-you',
};

export function readCampaign(): Campaign | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Campaign;
    if (!c?.funnelId || Date.now() - Date.parse(c.at) > WINDOW_MS) return null;
    return c;
  } catch {
    return null;
  }
}

/** An onboarding flow already running on this device keeps its id. */
function existingOnboardingId(): string | null {
  try {
    const raw = window.localStorage.getItem(V3_STORAGE_KEY);
    return raw ? ((JSON.parse(raw) as { anonymousId?: string }).anonymousId ?? null) : null;
  } catch {
    return null;
  }
}

/** Stamp this device as arriving from `campaign` (latest visit wins the platform). */
export function captureCampaign(campaign: string, search: string, userAgent: string): Campaign {
  const prev = readCampaign();
  const c: Campaign = {
    campaign,
    src: campaignSrc(search, userAgent),
    funnelId: prev?.funnelId ?? existingOnboardingId() ?? uuid(),
    at: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    /* private mode: the page still works, the steps after it go unattributed */
  }
  return c;
}

const VISITOR_KEY = 'teyro:visitor';

/**
 * The website's device id (2026-12-10). Every page view and button tap on the
 * public site is stamped with it, and a fresh onboarding flow adopts it as its
 * anonymousId, so HQ can follow one device from the page it first read to the
 * app. A campaign device and a running onboarding flow keep the id they have.
 */
export function visitorId(): string {
  const known = readCampaign()?.funnelId ?? existingOnboardingId();
  if (known) return known;
  try {
    const stored = window.localStorage.getItem(VISITOR_KEY);
    if (stored) return stored;
    const id = uuid();
    window.localStorage.setItem(VISITOR_KEY, id);
    return id;
  } catch {
    return uuid();
  }
}

/** The stored website id, without minting one (onboarding's fresh flow). */
export function storedVisitorId(): string | null {
  try {
    return window.localStorage.getItem(VISITOR_KEY);
  } catch {
    return null;
  }
}

/** "money:instagram": the `source` stamped on every onboarding event this device sends. */
export function campaignSource(): string | undefined {
  const c = readCampaign();
  return c ? `${c.campaign}:${c.src}` : undefined;
}
