/**
 * Teyro Pro client API. Every call goes through the same-origin /api proxy so
 * the httpOnly session cookie travels with it.
 */

export type ProPlan = 'MONTHLY' | 'YEARLY';

export type PaywallMoment =
  | 'ONBOARDING'
  | 'LOCKED_LESSON'
  | 'DAILY_LIMIT'
  | 'OUT_OF_HEARTS'
  | 'AFTER_SUCCESS'
  | 'RETURN_AFTER_BREAK'
  | 'DEEP_LINK'
  | 'SETTINGS'
  | 'STREAK_REPAIR'
  | 'PRO_REQUIRED';

export interface PlanView {
  plan: ProPlan;
  priceMinor: number;
  interval: 'year' | 'month';
  perMonthMinor: number;
  savingsPct: number;
}

export interface OfferView {
  id: string;
  /** FOUNDING: any plan, for as long as they stay. EXIT: yearly, first year only. */
  kind: 'FOUNDING' | 'EXIT';
  plan: ProPlan;
  /** Plans the discount applies to. */
  plans: ProPlan[];
  percentOff: number;
  /** The discount stays on every renewal. */
  forever: boolean;
  firstYearMinor: number;
  renewalMinor: number;
  prices: Partial<Record<ProPlan, { fullMinor: number; offerMinor: number }>>;
  expiresAt: string;
}

/** Price tier by country (backend pricing-tiers.ts): T1 full price, T2 ~60%, T3 ~30%. */
export type PricingTier = 'T1' | 'T2' | 'T3';

export interface ProPlans {
  enabled: boolean;
  checkoutReady: boolean;
  currency: 'USD';
  /** The tier these prices are for, from the visitor's country. A card from another country can change it at checkout. */
  tier?: PricingTier;
  country?: string | null;
  trialDays: number;
  trialEligible: boolean;
  plans: PlanView[];
  offer: OfferView | null;
  /** Old per-course plans that stop renewing once Pro is paid for (you keep each to its end). */
  courseRenewals?: { title: string; renewsAt: string }[];
  mobileMoney: {
    enabled: boolean;
    trial: boolean;
    autoRenew: boolean;
    /** What Mobile Money charges (its country's tier, founding price included). */
    tier?: PricingTier;
    plans?: PlanView[];
    foundingPrice?: boolean;
  };
  /** Paid at the founding price: Mobile Money keeps charging it. */
  foundingMember?: boolean;
}

export interface FreeTier {
  cap: number;
  usedToday: number;
  remaining: number;
  resetsAt: string;
  freeCourseId: string | null;
}

export type ProBanner =
  | { type: 'TRIAL_ENDING'; at: string }
  | { type: 'PAYMENT_FAILED'; graceUntil: string | null }
  | { type: 'CANCELED_ENDING'; at: string | null }
  | { type: 'ACCESS_PAUSED' }
  | { type: 'PREPAID_ENDING'; at: string };

export interface ProStatus {
  enabled: boolean;
  isPro: boolean;
  /** AMBASSADOR = earned with friends who keep learning: no plan, no billing. */
  source?: 'SUBSCRIPTION' | 'AMBASSADOR' | null;
  status: string | null;
  plan: ProPlan | null;
  provider: 'STRIPE' | 'MESOMB' | null;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  autoRenew: boolean;
  inGrace: boolean;
  graceUntil: string | null;
  accessUntil: string | null;
  banner: ProBanner | null;
  recovery: { attemptId: string; plan: ProPlan } | null;
  offer: OfferView | null;
}

export interface CheckoutResult {
  attemptId: string;
  intentType: 'setup' | 'payment';
  status: 'succeeded' | 'requires_action' | 'requires_confirmation';
  clientSecret?: string;
  trial: boolean;
  trialEndsAt?: string | null;
  amountDueTodayMinor: number;
  /** Set when Pro is already on: nothing left to ask. */
  access?: ProStatus;
}

/** An API error with the server's code and any extra fields (reason, next, …). */
export class ProApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
    readonly body: Record<string, unknown>,
  ) {
    super(message);
  }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
  });
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = (body.error ?? {}) as { code?: string; message?: string };
    throw new ProApiError(
      err.message || 'Something went wrong. Please try again.',
      res.status,
      err.code || String(res.status),
      body,
    );
  }
  return body as T;
}

const post = <T>(path: string, body: unknown, init?: RequestInit) =>
  call<T>(path, { method: 'POST', body: JSON.stringify(body), ...init });

/** A connection that hangs is given up after this, and asked again (lib/pro/checkout). */
const patience = (): RequestInit =>
  typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? { signal: AbortSignal.timeout(30_000) } : {};

export const proApi = {
  /** `show` only when the paywall is opening: it starts the founding countdown. */
  plans: (opts: { show?: boolean } = {}) => call<ProPlans>(opts.show ? '/pro/plans?show=1' : '/pro/plans'),
  status: () => call<ProStatus>('/pro/status'),
  subscribe: (body: {
    plan: ProPlan;
    confirmationTokenId: string;
    attemptId: string;
    expectTrial: boolean;
    offerId?: string;
    paywallSessionId?: string;
    moment?: PaywallMoment;
    returnPath?: string;
    tier?: PricingTier;
  }) => post<CheckoutResult>('/pro/subscribe', body, patience()),
  /** After "Update card": charges the new card for a payment that failed. */
  retryPayment: () => post<{ paid: boolean }>('/pro/retry-payment', {}),
  finalize: (attemptId: string) => post<ProStatus>('/pro/subscribe/finalize', { attemptId }, patience()),
  mobileMoney: (body: { plan: ProPlan; phone: string; service: string; country?: string }) =>
    post<{ status: 'ACTIVE' | 'PENDING'; message: string }>('/pro/mobile-money', body),
  exitSurvey: (body: {
    sessionId: string;
    reason: ExitReason;
    freeText?: string;
    plan?: ProPlan;
    moment?: PaywallMoment;
  }) =>
    post<{
      route: ExitRoute;
      offer: OfferView | null;
      remindAt: string | null;
      proof?: { lessonsCompletedThisWeek: number | null; learnersThisWeek: number | null } | null;
    }>('/pro/exit-survey', body),
  portal: (flow?: 'payment_method_update' | 'manage', returnPath?: string) =>
    post<{ url: string }>('/pro/portal', { flow, returnPath }),
};

export type ExitReason = 'TOO_EXPENSIVE' | 'NOT_SURE' | 'JUST_LOOKING' | 'DECIDE_LATER' | 'OTHER';
export type ExitRoute = 'DISCOUNT_OFFER' | 'MONTHLY_PLAN' | 'PROOF' | 'LET_IN' | 'REMINDER' | 'THANKS';

export type PaywallEventType =
  | 'VIEW'
  | 'CLOSE'
  | 'PLAN_SELECT'
  | 'SHEET_OPEN'
  | 'SHEET_CLOSE'
  | 'PAYMENT_SUBMIT'
  | 'PAYMENT_FAILED'
  | 'PAYMENT_SUCCEEDED'
  | 'OFFER_SHOWN'
  | 'OFFER_ACCEPTED'
  | 'OFFER_DISMISSED'
  | 'RECOVERY_SHOWN'
  | 'RECOVERY_ACCEPTED'
  | 'RECOVERY_DISMISSED'
  | 'SURVEY_SHOWN'
  | 'MOBILE_MONEY_OPEN'
  | 'SCROLL_DEPTH'
  | 'PLANS_SEEN'
  | 'TIMELINE_SEEN'
  | 'CTA_TAP'
  | 'TERMS_OPEN'
  | 'PRIVACY_OPEN'
  | 'APP_HIDDEN'
  | 'APP_RETURN'
  | 'SCREEN_LEFT'
  | 'CARD_ERROR'
  | 'MOBILE_MONEY_STEP'
  // 2026-12-23: the two-screen paywall and what happens on the card form.
  | 'VALUE_CONTINUE'
  | 'SHEET_READY'
  | 'CARD_STARTED'
  | 'RECOVERY_REASON';

export interface PaywallNext {
  type: 'EXIT_SURVEY' | 'LEAVE' | 'RECOVERY';
  plan?: ProPlan;
  smallerPlan?: ProPlan | null;
  offer?: OfferView | null;
}

/**
 * Records one paywall event. Analytics must never break the paywall, so
 * failures resolve to null; CLOSE and SHEET_CLOSE return what to show next.
 */
export async function trackPaywall(event: {
  sessionId: string;
  moment: PaywallMoment;
  type: PaywallEventType;
  plan?: ProPlan;
  offerId?: string;
  attemptId?: string;
  errorCode?: string;
  declineCode?: string;
  meta?: Record<string, unknown>;
}): Promise<PaywallNext | null> {
  try {
    const res = await post<{ ok: true; next?: PaywallNext }>('/pro/paywall-events', {
      events: [{ ...event, clientTs: new Date().toISOString() }],
    });
    return res.next ?? null;
  } catch {
    return null;
  }
}

/**
 * The same event, sent so it survives the page closing (tab closed, app
 * swiped away): a keepalive request the browser finishes on its own.
 */
export function trackPaywallOnExit(event: Parameters<typeof trackPaywall>[0]): void {
  try {
    void fetch('/api/pro/paywall-events', {
      method: 'POST',
      credentials: 'include',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ events: [{ ...event, clientTs: new Date().toISOString() }] }),
    }).catch(() => undefined);
  } catch {
    /* the page is going away: nothing to do */
  }
}

/** UUID v4 for checkout attempts and paywall sessions. */
export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}
