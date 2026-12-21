/**
 * Buying Pro inside the app. Apple only allows its own payments here, and
 * those need the Apple Developer Program and the products set up in App Store
 * Connect. Until then `canBuy` is false and the Pro screen says so plainly.
 */
import type { ProPlan } from '@/lib/pro/api';

export const canBuy = false;

/** Resolves true once Pro is on. */
export function buy(plan: ProPlan): Promise<boolean> {
  return Promise.reject(new Error(`Apple payments aren't set up yet (${plan})`));
}
