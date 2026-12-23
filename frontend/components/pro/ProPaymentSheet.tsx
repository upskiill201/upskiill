'use client';

/**
 * Teyro Pro payment sheet: Apple Pay / Google Pay buttons on top (Stripe's
 * Express Checkout Element: one tap, no typing) and Stripe's Payment Element
 * for a card below, inside our own bottom sheet, so the paywall knows when someone
 * backs out (moment 4: checkout recovery) or their card is declined.
 *
 * Loaded before it's asked for (2026-12-23): the paywall mounts this sheet
 * parked and invisible, so Stripe's form is ready when someone taps instead
 * of starting to load then, and a card they typed is still there if they go
 * back and return.
 *
 * Flow (server confirms, setup-first for trials):
 *   elements.submit → createConfirmationToken → POST /pro/subscribe
 *     succeeded              → finalize → onSuccess
 *     requires_action        → stripe.handleNextAction (3DS) → finalize
 *     requires_confirmation  → stripe.confirmPayment (pay-now plans) → finalize
 *   402 PAYMENT_FAILED       → onFailed (decline screen)
 *   409 TRIAL_ALREADY_USED   → ask before charging (never charge a "free trial" tap)
 *   409 PRICE_CHANGED        → the card's country has another price: show it,
 *                              nothing charged; their next press pays that price
 */

import { Elements, ExpressCheckoutElement, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import {
  loadStripe,
  type Stripe,
  type StripeElementsOptions,
  type StripeExpressCheckoutElementConfirmEvent,
} from '@stripe/stripe-js';
import { motion, useReducedMotion } from 'framer-motion';
import { Glyph } from '@/components/art/Glyph';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  newId,
  proApi,
  ProApiError,
  type PaywallMoment,
  type PricingTier,
  type ProPlan,
  type ProStatus,
} from '@/lib/pro/api';
import { formatDay, formatPrice } from '@/lib/pro/copy';
import { playHaptic } from '@/lib/haptics';
import styles from './ProPaywall.module.css';

let stripePromise: Promise<Stripe | null> | null = null;
function getStripe() {
  if (!stripePromise) stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY || '');
  return stripePromise;
}

/** Stripe can't read CSS variables, so the theme resolves them at mount. */
function cssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export interface SheetPlan {
  plan: ProPlan;
  trial: boolean;
  trialDays: number;
  /** What is charged after the trial / today (offer applied). */
  amountMinor: number;
  /** Full price the plan renews at. */
  renewalMinor: number;
  offerId?: string;
  /** Percent off from the offer, so a price change can re-apply it. */
  offerPercentOff?: number;
  /** The price tier shown; the server checks it against the card's country. */
  tier?: PricingTier;
}

export interface SheetFailure {
  message: string;
  declineCode?: string | null;
  code: string;
}

interface Props {
  /** False = parked: loaded and invisible, waiting for the tap. */
  open: boolean;
  sheet: SheetPlan;
  moment: PaywallMoment;
  paywallSessionId: string;
  /** Called when the learner closes the sheet without paying. attemptId if they had pressed pay. */
  onClose: (attemptId: string | null, seen: Record<string, unknown>) => void;
  /** The price in the visitor's own currency, when the paywall showed one. */
  localAmount?: string | null;
  /** What happened on the form: it became ready, they started typing a card. For HQ. */
  onFormSeen?: (type: 'SHEET_READY' | 'CARD_STARTED', meta: Record<string, unknown>) => void;
  onSuccess: (status: ProStatus, trial: boolean) => void;
  onFailed: (failure: SheetFailure, attemptId: string | null) => void;
  onTrialUsed: () => void;
  onSubmit: (attemptId: string) => void;
  /** A card problem caught before any charge (bad number, incomplete form): for HQ. */
  onCardError?: (message: string, code: string | null) => void;
}

/** Is the app in dark mode right now (lib/theme: <html data-theme="dark">)? */
function isDark(): boolean {
  return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';
}

/** Follows <html data-theme> live: the app can switch to dark at night, mid-visit. */
function subscribeTheme(onChange: () => void): () => void {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => obs.disconnect();
}
function useDarkTheme(): boolean {
  return useSyncExternalStore(subscribeTheme, isDark, () => false);
}

/**
 * Stripe's form, styled from the app's own tokens for the theme in use.
 * Before 2026-12-14 it used Stripe's light theme with --color-ink as the text
 * colour, and --color-ink is near-white in dark mode: at night people typed
 * white text into white boxes and couldn't see their card number.
 */
function stripeAppearance(dark: boolean) {
  const brand = cssVar('--color-brand', '#0172FD');
  const border = cssVar('--border', dark ? '#26315A' : '#E2E8F0');
  const text = cssVar('--text-primary', dark ? '#E6EAF5' : '#071233');
  return {
    theme: dark ? ('night' as const) : ('stripe' as const),
    variables: {
      colorPrimary: brand,
      colorBackground: cssVar('--bg-card', dark ? '#151C38' : '#FFFFFF'),
      colorText: text,
      colorTextSecondary: cssVar('--text-secondary', dark ? '#A3AECB' : '#475569'),
      colorTextPlaceholder: cssVar('--text-muted', dark ? '#6F7B9E' : '#94A3B8'),
      colorDanger: cssVar('--error-red', '#EF4444'),
      colorIcon: cssVar('--text-secondary', dark ? '#A3AECB' : '#475569'),
      borderRadius: '12px',
      // 16px stops iOS zooming into the field and is easier to read.
      fontSizeBase: '16px',
      spacingUnit: '5px',
      fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    },
    rules: {
      '.Input': { border: `2px solid ${border}`, boxShadow: 'none', padding: '14px' },
      '.Input:focus': { borderColor: brand, boxShadow: `0 0 0 3px ${brand}33` },
      '.Input--invalid': { borderColor: cssVar('--error-red', '#EF4444') },
      '.Label': { fontWeight: '700', color: text, marginBottom: '6px' },
      '.Tab': { border: `2px solid ${border}`, boxShadow: 'none' },
      '.Tab--selected': { borderColor: brand, boxShadow: `0 0 0 1px ${brand}` },
    },
  };
}

/**
 * Finishes the checkout, giving a slow bank check time to land (founder,
 * 2026-12-14: a learner must never be told a trial started when it didn't,
 * and never be told it failed when the bank is still deciding). Asks again
 * every 3 seconds for about 20 seconds while the server answers
 * CARD_CHECK_PENDING; anything else is final.
 */
async function finalizeWithPatience(attemptId: string): Promise<ProStatus> {
  for (let i = 0; ; i++) {
    try {
      return await proApi.finalize(attemptId);
    } catch (err) {
      if (!(err instanceof ProApiError) || err.code !== 'CARD_CHECK_PENDING' || i >= 3) throw err;
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

export default function ProPaymentSheet(props: Props) {
  const { open, sheet } = props;
  const reduce = useReducedMotion();
  // The live theme: Stripe's iframes can't read our CSS, so the form is
  // re-created in the right colours whenever the app flips light/dark.
  const dark = useDarkTheme();

  const options = useMemo<StripeElementsOptions>(() => {
    const appearance = stripeAppearance(dark);
    // A trial only saves the card (setup); paying now needs the amount.
    return sheet.trial
      ? { mode: 'setup', currency: 'usd', appearance }
      : { mode: 'subscription', currency: 'usd', amount: sheet.amountMinor, appearance };
  }, [sheet.trial, sheet.amountMinor, dark]);

  return (
    <motion.div
      className={`${styles.sheetBackdrop} ${open ? '' : styles.sheetParked}`}
      inert={!open}
      aria-hidden={!open}
      initial={false}
      animate={{ opacity: open ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label="Payment details"
        initial={false}
        animate={{ y: open || reduce ? 0 : 48 }}
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      >
        <Elements key={`${dark ? 'dark' : 'light'}-${sheet.trial ? 'trial' : 'pay'}`} stripe={getStripe()} options={options}>
          <SheetBody {...props} />
        </Elements>
      </motion.div>
    </motion.div>
  );
}

function SheetBody({
  open,
  sheet: shown,
  localAmount,
  onFormSeen,
  moment,
  paywallSessionId,
  onClose,
  onSuccess,
  onFailed,
  onTrialUsed,
  onSubmit,
  onCardError,
}: Props) {
  // The price in the sheet. It changes only when the card's country has
  // another price (PRICE_CHANGED): the learner sees it before paying.
  const [sheet, setSheet] = useState<SheetPlan>(shown);
  useEffect(() => setSheet(shown), [shown]);
  const stripe = useStripe();
  const elements = useElements();
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [slow, setSlow] = useState(false);
  // Apple Pay / Google Pay only show where the device has one set up
  // (and the domain is registered in Stripe); the divider follows them.
  const [wallets, setWallets] = useState<string[]>([]);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const attemptRef = useRef<string | null>(null);

  // What HQ needs to tell "changed their mind" from "the form never came".
  const openedAt = useRef(0);
  const readyLogged = useRef(false);
  const typed = useRef(false);
  useEffect(() => {
    if (!open) return;
    openedAt.current = Date.now();
    attemptRef.current = null;
    setInlineError(null);
  }, [open]);
  useEffect(() => {
    if (!open || !ready || readyLogged.current) return;
    readyLogged.current = true;
    onFormSeen?.('SHEET_READY', { ms: Date.now() - openedAt.current, wallets });
  }, [open, ready, wallets, onFormSeen]);
  const close = () => {
    if (busy) return;
    onClose(attemptRef.current, { ms: Date.now() - openedAt.current, ready, typed: typed.current, wallets });
  };
  // Escape closes it, like tapping the cross.
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const trialEnd = useMemo(() => new Date(Date.now() + sheet.trialDays * 86_400_000), [sheet.trialDays]);
  const intervalWord = sheet.plan === 'YEARLY' ? 'year' : 'month';
  const dark = useDarkTheme();
  // Apple Pay shows the trial and the renewal on its own sheet.
  const applePay = sheet.trial
    ? {
        recurringPaymentRequest: {
          paymentDescription: 'Teyro Pro',
          managementURL: `${typeof window !== 'undefined' ? window.location.origin : ''}/dashboard/settings`,
          trialBilling: {
            amount: 0,
            label: `${sheet.trialDays}-day free trial`,
            recurringPaymentEndDate: trialEnd,
          },
          regularBilling: {
            amount: sheet.amountMinor,
            label: `Teyro Pro ${sheet.plan === 'YEARLY' ? 'yearly' : 'monthly'}`,
            recurringPaymentStartDate: trialEnd,
            recurringPaymentIntervalUnit: (sheet.plan === 'YEARLY' ? 'year' : 'month') as 'year' | 'month',
            recurringPaymentIntervalCount: 1,
          },
        },
      }
    : undefined;

  // A bank check (3-D Secure) can take a while: say so instead of a frozen button.
  useEffect(() => {
    if (!busy) {
      setSlow(false);
      return;
    }
    const t = window.setTimeout(() => setSlow(true), 5000);
    return () => window.clearTimeout(t);
  }, [busy]);

  /**
   * One path for the card form and the wallet buttons. `wallet` is the Apple
   * Pay / Google Pay confirm event: its sheet is told when something fails.
   */
  async function pay(wallet?: StripeExpressCheckoutElementConfirmEvent) {
    if (!stripe || !elements || busy) {
      wallet?.paymentFailed({ reason: 'fail' });
      return;
    }
    setBusy(true);
    setInlineError(null);
    playHaptic('medium');

    const { error: submitError } = await elements.submit();
    if (submitError) {
      // Field-level problems (incomplete card) stay inline: no attempt yet.
      wallet?.paymentFailed({ reason: 'fail' });
      setInlineError(submitError.message ?? 'Check your card details.');
      onCardError?.(submitError.message ?? 'Check your card details.', submitError.code ?? null);
      setBusy(false);
      return;
    }
    const { error: tokenError, confirmationToken } = await stripe.createConfirmationToken({ elements });
    if (tokenError || !confirmationToken) {
      wallet?.paymentFailed({ reason: 'fail' });
      setInlineError(tokenError?.message ?? 'Check your card details.');
      onCardError?.(tokenError?.message ?? 'Check your card details.', tokenError?.code ?? null);
      setBusy(false);
      return;
    }

    const attemptId = newId();
    attemptRef.current = attemptId;
    onSubmit(attemptId);
    try {
      sessionStorage.setItem('teyro:pro-attempt', attemptId);
    } catch {
      /* private mode: the 3DS return page falls back to /pro/status */
    }

    try {
      const result = await proApi.subscribe({
        plan: sheet.plan,
        confirmationTokenId: confirmationToken.id,
        attemptId,
        expectTrial: sheet.trial,
        offerId: sheet.offerId,
        paywallSessionId,
        moment,
        returnPath: '/pro/welcome',
        tier: sheet.tier,
      });

      if (result.status === 'requires_action' && result.clientSecret) {
        const { error } = await stripe.handleNextAction({ clientSecret: result.clientSecret });
        if (error) throw error;
      } else if (result.status === 'requires_confirmation' && result.clientSecret) {
        const { error } = await stripe.confirmPayment({
          clientSecret: result.clientSecret,
          confirmParams: {
            confirmation_token: confirmationToken.id,
            return_url: `${window.location.origin}/pro/welcome`,
          },
          redirect: 'if_required',
        });
        if (error) throw error;
      }

      const status = await finalizeWithPatience(attemptId);
      // Never celebrate a trial the server doesn't have (2026-12-13: one
      // learner saw "trial started" with no subscription behind it).
      if (!status.isPro) {
        throw new ProApiError(
          "Your trial didn't start yet. Nothing was charged. Try again in a moment.",
          409,
          'NOT_ACTIVE_YET',
          {},
        );
      }
      playHaptic('success');
      onSuccess(status, result.trial);
    } catch (err) {
      setBusy(false);
      wallet?.paymentFailed({ reason: 'fail' });
      if (err instanceof ProApiError) {
        if (err.code === 'TRIAL_ALREADY_USED') {
          onTrialUsed();
          return;
        }
        if (err.code === 'PRICE_CHANGED') {
          const tier = err.body.tier as PricingTier | undefined;
          const full = (err.body.prices as Partial<Record<ProPlan, number>> | undefined)?.[sheet.plan];
          if (tier && typeof full === 'number') {
            // Offers don't apply in T3 (its price is already the floor).
            const pct = tier !== 'T3' ? sheet.offerPercentOff : undefined;
            const amount = pct ? Math.round(full * (1 - pct / 100)) : full;
            const keepsDiscount = sheet.renewalMinor === sheet.amountMinor;
            setSheet({
              ...sheet,
              tier,
              amountMinor: amount,
              renewalMinor: pct && keepsDiscount ? amount : full,
              offerId: pct ? sheet.offerId : undefined,
              offerPercentOff: pct,
            });
            setInlineError(
              `Your card is from another country, so your price is ${formatPrice(amount)} a ${intervalWord}. Nothing was charged. Press the button again to continue at this price.`,
            );
            return;
          }
        }
        onFailed(
          { message: err.message, code: err.code, declineCode: (err.body.declineCode as string) ?? null },
          attemptId,
        );
        return;
      }
      // Stripe.js errors (3DS failed, card declined on confirm)
      const se = err as { message?: string; code?: string; decline_code?: string };
      onFailed(
        {
          message: se.message || 'Your card was declined. Try another card or payment method.',
          code: se.code || 'card_error',
          declineCode: se.decline_code ?? null,
        },
        attemptId,
      );
    }
  }

  return (
    <div className={styles.sheetInner}>
      <div className={styles.sheetHeader}>
        <div>
          <p className={styles.sheetEyebrow}>Teyro Pro · {sheet.plan === 'YEARLY' ? 'Yearly' : 'Monthly'}</p>
          <h2 className={styles.sheetTitle}>
            {sheet.trial ? 'Start my free trial' : `${formatPrice(sheet.amountMinor)} today`}
          </h2>
        </div>
        <button
          type="button"
          className={styles.sheetClose}
          aria-label="Close payment"
          disabled={busy}
          onClick={close}
        >
          <Glyph name="close" size={20} strokeWidth={3} />
        </button>
      </div>

      {sheet.trial ? (
        <div className={styles.due}>
          <p className={styles.dueRow}>
            <strong>Due today</strong>
            <strong className={styles.dueZero}>{formatPrice(0)}</strong>
          </p>
          <p className={styles.dueRow}>
            <span>Due {formatDay(trialEnd)}, only if you stay</span>
            <span>
              {formatPrice(sheet.amountMinor)}
              {localAmount && !localAmount.startsWith('$') ? ` (about ${localAmount})` : ''}
            </span>
          </p>
          <p className={styles.dueWhy}>
            Why a card? So your lessons don&rsquo;t stop when the free days end. We remind you 2 days before.
          </p>
        </div>
      ) : (
        <ul className={styles.sheetPerks}>
          {[`${formatPrice(sheet.amountMinor)} today, then every ${intervalWord}`, 'Cancel anytime in Settings'].map((t) => (
            <li key={t}>
              <Glyph name="checkCircle" size={16} strokeWidth={2.6} />
              {t}
            </li>
          ))}
        </ul>
      )}

      {!loadFailed && (
        <div className={wallets.length > 0 ? styles.sheetWallets : undefined}>
          <ExpressCheckoutElement
            options={{
              buttonHeight: 52,
              buttonType: sheet.trial
                ? { applePay: 'subscribe', googlePay: 'subscribe' }
                : { applePay: 'buy', googlePay: 'pay' },
              buttonTheme: dark ? { applePay: 'white', googlePay: 'white' } : { applePay: 'black', googlePay: 'black' },
              // Apple Pay and Google Pay only: Link, PayPal and the rest stay out.
              paymentMethods: { applePay: 'always', googlePay: 'always', link: 'never', paypal: 'never', amazonPay: 'never', klarna: 'never' },
              layout: { maxColumns: 1, overflow: 'never' },
              applePay,
            }}
            onReady={({ availablePaymentMethods }) => {
              const on = availablePaymentMethods
                ? Object.entries(availablePaymentMethods).filter(([, v]) => v).map(([k]) => k)
                : [];
              setWallets(on);
            }}
            onClick={({ resolve }) => {
              playHaptic('light');
              resolve();
            }}
            onConfirm={(event) => void pay(event)}
          />
          {wallets.length > 0 && (
            <p className={styles.sheetOr}>
              <span>or pay with card</span>
            </p>
          )}
        </div>
      )}

      <div className={styles.sheetElement}>
        {!ready && !loadFailed && (
          <div className={styles.sheetLoading} role="status">
            <span className={styles.sheetLoadingBar} />
            <span className={styles.sheetLoadingBar} />
            <span>Loading the secure card form…</span>
          </div>
        )}
        {loadFailed ? (
          <div className={styles.sheetLoadFail} role="alert">
            <p>The card form didn&rsquo;t load. Check your connection, then try again.</p>
            <button
              type="button"
              className={styles.sheetRetry}
              onClick={() => {
                setLoadFailed(false);
                setReady(false);
                setFormKey((k) => k + 1);
              }}
            >
              Try again
            </button>
          </div>
        ) : (
        <PaymentElement
          key={formKey}
          onLoadError={(e) => {
            setLoadFailed(true);
            onCardError?.(e.error?.message ?? 'The card form failed to load', 'element_load_failed');
          }}
          onReady={() => setReady(true)}
          onChange={(e) => {
            if (e.empty || typed.current) return;
            typed.current = true;
            onFormSeen?.('CARD_STARTED', { method: e.value.type, ms: Date.now() - openedAt.current });
          }}
          options={{
            layout: 'tabs',
            // The wallets have their own big buttons above when the device has them.
            // Link stays out, as it does above: one form, one decision.
            wallets: wallets.length > 0 ? { applePay: 'never', googlePay: 'never', link: 'never' } : { link: 'never' },
            applePay,
          }}
        />
        )}
      </div>

      {inlineError && <p className={styles.sheetError}>{inlineError}</p>}

      <button
        type="button"
        className={`${styles.cta} ${styles.ctaGreen}`}
        disabled={!stripe || !ready || busy}
        onClick={() => void pay()}
      >
        {busy ? 'Checking your card…' : sheet.trial ? 'Start my free trial' : `Pay ${formatPrice(sheet.amountMinor)}`}
      </button>
      {slow && (
        <p className={styles.sheetWait} role="status">
          Your bank may ask you to confirm in a pop-up or in its app. Keep this screen open.
        </p>
      )}

      <p className={styles.sheetFine}>
        <Glyph name="lock" size={13} strokeWidth={2.6} />
        {sheet.trial
          ? `Nothing is charged today. Then ${formatPrice(sheet.amountMinor)} every ${intervalWord} from ${formatDay(trialEnd)}${
              sheet.renewalMinor !== sheet.amountMinor ? ` (${formatPrice(sheet.renewalMinor)} from the second year)` : ''
            }. Cancel anytime in Settings.`
          : `Charged today, then every ${intervalWord}. Cancel anytime in Settings.`}
      </p>
    </div>
  );
}
