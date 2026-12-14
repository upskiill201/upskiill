'use client';

/**
 * Onboarding gate (founder, 2026-12-03): the free trial is the way into the
 * app. Signup happens before the paywall, so without this a learner could
 * leave the paywall (back button, new tab, typing /dashboard) and use the app
 * with an account and no trial.
 *
 * Only accounts created after the gate went live (the server's
 * `onboarding.trialRequired`); everyone already in the app is left alone.
 *
 * A signed-in learner whose onboarding v3 isn't finished and who isn't on Pro
 * (trial or paid) is sent back to /onboarding, which resumes them on the way
 * to the paywall (lib/onboarding/v3/resume.ts). Lets them through when:
 *   - onboarding is complete (older flows, and anyone who already finished);
 *   - Pro is on (they started the trial, then closed the tab at install);
 *   - Pro isn't open at all (no trial to take);
 *   - the Pro status can't be read (a backend blip must not lock everyone out).
 *
 * The paywall itself falls back to closable when this learner can't start a
 * trial (checkout off, trial already used); onboarding then completes as
 * before and this gate opens.
 *
 * Pro lock (founder, 2026-12-14: "there is no free plan in Teyro"): once
 * onboarding is done, a learner the server marks `access.proRequired` (every
 * learner since 2026-12-14; staff and creators excepted) and who isn't on Pro goes to /pro,
 * which shows the paywall with no way out. The lesson server refuses them
 * too (pro-required.ts), so this is the friendly half, not the only lock.
 */

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useMe } from '@/hooks/useMe';
import { proApi } from '@/lib/pro/api';

/** The app itself. /onboarding, /pro and /dev stay reachable. */
const GATED = ['/dashboard', '/learn', '/audio-settings'];

interface MeOnboarding {
  onboarding?: {
    complete: boolean;
    step: number;
    version: 2 | 3;
    /** New accounts only (server cutoff): learners already in the app are never gated. */
    trialRequired?: boolean;
  } | null;
  access?: { proRequired?: boolean; trialEnded?: boolean } | null;
}

export default function OnboardingGate() {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const { me, isValidating } = useMe();
  const checking = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const gated = GATED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const onboarding = (me as MeOnboarding | undefined)?.onboarding;
  const unfinished =
    !!onboarding && onboarding.version === 3 && !onboarding.complete && onboarding.trialRequired === true;
  const proRequired = (me as MeOnboarding | undefined)?.access?.proRequired === true;
  const mustCheck = unfinished || proRequired;
  // Read at answer time, not captured: the user can revalidate mid-check.
  const latest = useRef({ gated, unfinished, proRequired, pathname });
  useEffect(() => {
    latest.current = { gated, unfinished, proRequired, pathname };
  }, [gated, unfinished, proRequired, pathname]);

  useEffect(() => {
    // Only on fresh data: a cached user from before "enter" still says unfinished.
    if (!gated || !mustCheck || isValidating || checking.current) return;
    checking.current = true;
    // Not cancelled by a re-render (a user revalidation mid-check used to
    // cancel it and leave the gate open); it re-reads the latest state instead.
    proApi
      .status()
      .then((pro) => {
        const now = latest.current;
        if (!mounted.current || !now.gated || !pro.enabled || pro.isPro) return;
        if (now.unfinished) {
          router.replace('/onboarding?resume=1');
        } else if (now.proRequired) {
          router.replace(`/pro?m=PRO_REQUIRED&returnTo=${encodeURIComponent(now.pathname)}`);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        checking.current = false;
      });
  }, [gated, mustCheck, isValidating, router]);

  return null;
}
