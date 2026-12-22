/**
 * Buying a plan inside the app. Each phone only allows its own store's
 * payments: Apple's on iPhone, Google Play Billing on Android. RevenueCat
 * speaks to both and tells our server who has a plan, so the rest of the app
 * never asks which store it was.
 *
 * To switch a store on (needs its developer account, and the two plans made
 * there and in RevenueCat):
 *  1. `npx expo install react-native-purchases`
 *  2. put the store's public RevenueCat key in .env (`store.key` below)
 *  3. in `buy`: configure once with `store.key` and the learner's own id, take
 *     the current offering's `PACKAGE[plan]` and purchase it
 *  4. make `canBuy` true where `store.key` is set
 * Until then `canBuy` is false and the plan screen says so plainly.
 */
import { Platform } from 'react-native';
import type { ProPlan } from '@/lib/pro/api';

const APPLE = { name: 'Apple', place: 'the App Store', key: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY };
const GOOGLE = { name: 'Google Play', place: 'Google Play', key: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY };

/** The store this phone pays through. */
export const store = Platform.OS === 'android' ? GOOGLE : APPLE;

/** What RevenueCat calls each plan, in both stores. */
export const PACKAGE = { MONTHLY: 'monthly', YEARLY: 'annual' } as const satisfies Record<ProPlan, string>;

export const canBuy = false;

/** Resolves true once the plan is on. */
export function buy(plan: ProPlan): Promise<boolean> {
  return Promise.reject(new Error(`${store.name} payments aren't set up yet (${PACKAGE[plan]})`));
}
