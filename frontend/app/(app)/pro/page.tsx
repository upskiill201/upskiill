'use client';

/**
 * /pro — the paywall as a page, for deep links from push, email, Settings
 * and anywhere that can't open it in place.
 *
 *   /pro?m=DAILY_LIMIT&returnTo=/learn/abc
 *
 * `m` picks the moment (and with it the headline); anything unknown falls
 * back to DEEP_LINK. Leaving or subscribing returns to `returnTo`.
 */

import { useRouter } from 'next/navigation';
import { useMe } from '@/hooks/useMe';
import { useEffect, useState } from 'react';
import ProPaywall from '@/components/pro/ProPaywall';
import { proApi, type PaywallMoment } from '@/lib/pro/api';
import { usePaywallContext } from '@/lib/pro/usePaywallContext';
import { sanitizeReturnTo } from '@/lib/return-to';

const MOMENTS: PaywallMoment[] = [
  'ONBOARDING',
  'LOCKED_LESSON',
  'DAILY_LIMIT',
  'OUT_OF_HEARTS',
  'AFTER_SUCCESS',
  'RETURN_AFTER_BREAK',
  'DEEP_LINK',
  'SETTINGS',
  'STREAK_REPAIR',
  'PRO_REQUIRED',
];

export default function ProPage() {
  const router = useRouter();
  const [params] = useState(() =>
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams(),
  );
  const moment = (MOMENTS as string[]).includes(params.get('m') ?? '')
    ? (params.get('m') as PaywallMoment)
    : 'DEEP_LINK';
  const returnTo = sanitizeReturnTo(params.get('returnTo'));
  const context = usePaywallContext(params.get('course'));
  // Teyro has no free plan for this learner (server: access.proRequired):
  // the paywall has no way out until Pro is on. Read from the server, never
  // from the URL, so a link can't lock or unlock anyone.
  const { me } = useMe();
  const access = (me as { access?: { proRequired?: boolean; trialEnded?: boolean } } | undefined)?.access;
  // Only on the lock's own screen: Pro members opening /pro from Settings never see it.
  const payRequired = moment === 'PRO_REQUIRED' && access?.proRequired === true;

  // Already on Pro (paid in another tab, the trial started late): the lock
  // has nothing to ask for, so go straight back.
  useEffect(() => {
    if (moment !== 'PRO_REQUIRED') return;
    let live = true;
    proApi
      .status()
      .then((pro) => {
        if (live && pro.isPro) router.replace(returnTo);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [moment, returnTo, router]);

  return (
    <ProPaywall
      moment={moment}
      context={{ ...context, trialEnded: access?.trialEnded === true }}
      payRequired={payRequired}
      onDismiss={() => {
        if (!payRequired) router.replace(returnTo);
      }}
      onPro={() => router.replace(returnTo)}
    />
  );
}
