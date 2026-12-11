'use client';

/**
 * The website's half of Teyro HQ's funnel (founder, 2026-12-10: "we need to
 * see what's going on on the website … and the conversion to onboarding").
 *
 * On every public page it records a view, and every tap on a link into
 * onboarding, into the same table onboarding already reports to
 * (onboarding_events, step `lp_site`). One device id runs through both
 * (lib/acquisition/campaign visitorId), so HQ → Website follows a visitor
 * from the page they first read, through onboarding, sign-up and the trial.
 *
 * Nothing personal: the page path, where the visit came from (search,
 * Instagram, direct…) and a random device id. App screens are left out;
 * /money has its own campaign tracker.
 */

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { campaignSource, visitorId } from '@/lib/acquisition/campaign';
import { flushOnboarding, trackOnboarding } from '@/lib/onboarding/v3/track';

export const SITE_STEP = 'lp_site';

/** App screens and pages with their own tracking: not "the website". */
const NOT_SITE = [
  '/onboarding', '/dashboard', '/learn', '/admin', '/creator', '/pro', '/login', '/signup',
  '/money', '/dev', '/launch', '/start', '/join', '/forgot-password', '/reset-password',
  '/verify-email', '/role-select', '/my-courses', '/my-learning', '/leaderboards', '/quests',
  '/shop', '/profile', '/certificates', '/student', '/explore', '/audio-settings', '/bless',
];
const isSite = (path: string) => !NOT_SITE.some((p) => path === p || path.startsWith(`${p}/`));

/** Links that count as "tapped into onboarding". */
const INTO_ONBOARDING = ['/onboarding', '/start', '/signup', '/join'];
const leadsIn = (path: string) => INTO_ONBOARDING.some((p) => path === p || path.startsWith(`${p}/`));

const CHANNEL_KEY = 'teyro:site-channel';
const SEEN_KEY = 'teyro:site-seen';

/** Where this visit came from, decided once per tab session on the first page. */
function channel(): string {
  try {
    const kept = window.sessionStorage.getItem(CHANNEL_KEY);
    if (kept) return kept;
  } catch {
    /* storage blocked: work it out every time */
  }
  const p = new URLSearchParams(window.location.search);
  const tag = (p.get('utm_source') ?? p.get('s') ?? '').toLowerCase();
  let host = '';
  try {
    host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
  } catch {
    host = '';
  }
  const ua = navigator.userAgent.toLowerCase();
  const from = `${tag} ${host}`;
  let c = 'direct';
  // A friend's invite link (?ref=CODE, components/referral) beats the rest.
  if (p.get('ref') && !tag) c = 'friend';
  else if (/^(ig|insta)|instagram/.test(from) || ua.includes('instagram')) c = 'instagram';
  else if (/^(tt)|tiktok/.test(from) || ua.includes('musical_ly') || ua.includes('bytedance')) c = 'tiktok';
  else if (/^(yt)|youtube|youtu\.be/.test(from)) c = 'youtube';
  else if (/facebook|fb\.|^fb/.test(from) || ua.includes('fban') || ua.includes('fbav')) c = 'facebook';
  else if (/(^|\.)x\.com|twitter|t\.co$/.test(from)) c = 'x';
  else if (/linkedin|lnkd/.test(from)) c = 'linkedin';
  else if (/whatsapp|wa\.me/.test(from)) c = 'whatsapp';
  else if (/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/.test(from)) c = 'ai';
  else if (/google|bing|duckduckgo|yahoo|ecosia|brave|yandex|baidu/.test(from)) c = 'search';
  else if (/mail|newsletter/.test(from)) c = 'email';
  else if (host && host !== window.location.hostname.replace(/^www\./, '')) c = 'other';
  else if (tag) c = 'other';
  try {
    window.sessionStorage.setItem(CHANNEL_KEY, c);
  } catch {
    /* fine */
  }
  return c;
}

/** One view per page per tab session: a refresh is not a new reader. */
function firstViewThisSession(path: string): boolean {
  try {
    const seen = new Set<string>(JSON.parse(window.sessionStorage.getItem(SEEN_KEY) ?? '[]'));
    if (seen.has(path)) return false;
    seen.add(path);
    window.sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-200)));
  } catch {
    /* storage blocked: count it */
  }
  return true;
}

const page = (path: string) => (path.length > 120 ? path.slice(0, 120) : path) || '/';
const source = () => campaignSource() ?? `site:${channel()}`;

export default function SiteTracker() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    if (!isSite(pathname) || !firstViewThisSession(pathname)) return;
    trackOnboarding(visitorId(), SITE_STEP, 'VIEW', { answerKey: 'page', answerValue: page(pathname), source: source() });
  }, [pathname]);

  // Taps into onboarding, from any button or link on any page: one listener,
  // so no "Get started" can be missed.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const here = window.location.pathname;
      if (!isSite(here)) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      let to: URL;
      try {
        to = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (to.origin !== window.location.origin) return;
      const login = to.pathname === '/login' || to.pathname.startsWith('/login/');
      if (!login && !leadsIn(to.pathname)) return;
      trackOnboarding(visitorId(), SITE_STEP, 'ANSWER', {
        answerKey: login ? 'login' : 'cta',
        answerValue: page(here),
        source: source(),
      });
      flushOnboarding();
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
