/**
 * "Pro" is the server's name for a paid plan. Learners never read that word
 * here (founder, 2026-12-16): everyone in the app has one, so it's "your plan".
 *
 * Teyro has no free plan: without Pro the app is one locked screen. The
 * server decides who needs Pro and who has it, and refuses lessons itself;
 * this is the same answer, shown kindly.
 */
import useSWR from 'swr';
import type { ProPlans, ProStatus } from '@/lib/pro/api';
import { formatDay } from '@/lib/pro/copy';
import type { Me } from '~/shared/course-types';
import { storage } from './storage';

export const PRO_STATUS = '/api/pro/status';

export const useProPlans = () => useSWR<ProPlans>('/api/pro/plans');
export const useProStatus = () => useSWR<ProStatus>(PRO_STATUS);

export type Gate = 'open' | 'locked' | 'checking';

export function gateFor(me: Me | undefined, pro: ProStatus | undefined, failed: boolean): Gate {
  if (pro?.isPro) return 'open';
  // No answer is not a no: a server hiccup must never lock everyone out.
  if (!me || !pro) return failed ? 'open' : 'checking';
  return me.access?.proRequired && pro.enabled ? 'locked' : 'open';
}

export function useProGate(signedIn: boolean): Gate {
  const me = useSWR<Me>(signedIn ? '/api/auth/me' : null, { revalidateOnFocus: false });
  // Checked again whenever the app comes back, so Pro bought elsewhere opens it.
  const pro = useSWR<ProStatus>(signedIn ? PRO_STATUS : null);
  if (!signedIn) return 'open';
  return gateFor(me.data, pro.data, me.error !== undefined || pro.error !== undefined);
}

/** One line on their plan, in words. */
export function planLine(pro: ProStatus): string {
  const day = (at: string | null) => (at ? formatDay(new Date(at)) : null);
  if (pro.source === 'AMBASSADOR') return 'Earned with your friends';
  if (pro.inGrace) return 'Your last payment failed';
  const trial = pro.status === 'TRIALING' ? day(pro.trialEndsAt) : null;
  if (trial) return pro.cancelAtPeriodEnd ? `Trial ends ${trial}` : `Trial until ${trial}`;
  const end = day(pro.currentPeriodEnd ?? pro.accessUntil);
  if (!end) return 'Every course is open';
  return pro.autoRenew && !pro.cancelAtPeriodEnd ? `Renews ${end}` : `Yours until ${end}`;
}

// ── Straight from onboarding ────────────────────────────────────────────────

const JOINED = 'just-joined';

/** What they told us before signing up, so the Pro screen can talk about their plan. */
export interface Joined {
  goal: string | null;
  course: string | null;
  tasted: boolean;
}

export const rememberJoined = (j: Joined) => storage.set(JOINED, JSON.stringify(j));

export function readJoined(): Joined | null {
  try {
    return JSON.parse(storage.get(JOINED) ?? 'null') as Joined | null;
  } catch {
    return null;
  }
}
