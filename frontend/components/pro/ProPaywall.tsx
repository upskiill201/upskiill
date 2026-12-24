'use client';

/**
 * Teyro Pro paywall: one full-page takeover for every moment in the
 * founder's playbook ("your paywall is four moments, not one screen").
 *
 *   1. Onboard / Lock: the plans screen, headline built from the learner's
 *      goal and the moment that brought them here.
 *   3. Exit: closing asks one question and answers it (real 30% first-year
 *      offer only for "too expensive", once ever).
 *   4. Checkout: backing out of the payment sheet offers the same plan again
 *      or a smaller one; a declined card gets its own screen.
 *   5. Last door (founder, 2026-10-29): however they leave (closed, survey
 *      skipped, offer declined), the free way in is offered once: invite
 *      friends who keep learning and earn Pro (the ambassador programme).
 *   6. Trial required (founder, 2026-12-03, onboarding only): with
 *      `trialRequired`, a learner who can start a free trial has two ways
 *      forward: start the trial with their card, or pay with Mobile Money
 *      where it's offered. No close button, no survey, no "Not now", no free
 *      door. The billing line, prices and "Cancel anytime" stay word for word.
 *      Whoever can't start a trial (Pro off, card checkout off, trial already
 *      used) keeps the normal, closable paywall: the gate is the trial, never
 *      a forced payment.
 *
 *   7. Two short screens (founder, 2026-12-23: "our paywall is too long"):
 *      first what they get, then how the free trial works with the plans and
 *      the button, each fitting a phone without scrolling. The card form is
 *      loaded quietly behind them, so it's ready the moment they tap, and
 *      whoever closes it is asked once what stopped them and gets a straight
 *      answer.
 *
 * Everything shown is real: prices and savings come from /pro/plans, the
 * offer countdown from the server's expiry, the trial dates from today.
 */

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Art, type ArtName } from '@/components/art/Art';
import { Glyph } from '@/components/art/Glyph';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ambassadorApi, type AmbassadorProgramme } from '@/lib/ambassador';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { captureEvent } from '@/lib/analytics';
import { fireConfetti } from '@/lib/confetti';
import { celebrationHaptic, playHaptic } from '@/lib/haptics';
import { playClaimArpeggio, playScenePop, playWhoosh } from '@/lib/audio/celebrationAudio';
import {
  newId,
  proApi,
  trackPaywall,
  trackPaywallOnExit,
  type ExitReason,
  type ExitRoute,
  type OfferView,
  type PaywallEventType,
  type PaywallMoment,
  type ProPlan,
  type ProPlans,
  type ProStatus,
} from '@/lib/pro/api';
import {
  benefitsFor,
  ctaFor,
  formatDay,
  formatPrice,
  headlineFor,
  planLabel,
  pointsFor,
  type PaywallContext,
  type StopReason,
} from '@/lib/pro/copy';
import { forgetPlans, peekPlans } from '@/lib/pro/warm';
import { useLocalPricing } from '@/lib/localPrice';
import { MOMO_COUNTRIES } from '@/lib/mesomb-countries.client';
import ProMobileMoney from './ProMobileMoney';
import ProPaymentSheet, { type SheetFailure, type SheetPlan } from './ProPaymentSheet';
import styles from './ProPaywall.module.css';

export type PaywallDismissal = 'closed' | 'let_in' | 'remind_later' | 'thanks';

interface Props {
  moment: PaywallMoment;
  context?: PaywallContext;
  /** The learner left without Pro. */
  onDismiss: (why: PaywallDismissal) => void;
  /** Pro is on (trial or paid). */
  onPro: (status: ProStatus) => void;
  /** Seconds before the close button appears (Adapty: a short delay lifts conversion). */
  closeDelaySeconds?: number;
  /**
   * They chose to earn Pro by inviting friends (offered as they leave).
   * Without it, the paywall joins them and opens /dashboard/ambassador.
   */
  onAmbassador?: () => void;
  /**
   * Onboarding: starting the free trial is the only way forward whenever this
   * learner can start one (see 6. above). Falls back to the normal paywall
   * when no trial is possible.
   */
  trialRequired?: boolean;
  /**
   * The app's Pro lock (founder, 2026-12-14: "there is no free plan in
   * Teyro"): the trial ended unpaid, the plan ran out, or a new account never
   * started one. No close button and no free door: the trial if they can
   * still have one, otherwise a plan. Only when card checkout is on, so a
   * Stripe outage never traps anyone.
   */
  payRequired?: boolean;
}

type View =
  | 'plans'
  | 'survey'
  | 'offer'
  | 'monthly'
  | 'proof'
  | 'note'
  | 'recovery'
  | 'failed'
  | 'trialUsed'
  | 'momo'
  | 'ambassador'
  | 'success';

const TEY = '/User onbarding Assets/tey';
/** Teyro's own illustrations (components/art), never a stock icon. */
const BENEFIT_ART: Record<string, ArtName> = {
  plan: 'target',
  courses: 'books',
  habit: 'calendar',
  practice: 'bulb',
  certificate: 'certificate',
  people: 'friends',
  limits: 'infinity',
};

/** Asked once someone closes the card form: one tap, then an honest answer. */
const STOPS: { reason: StopReason; label: string; art: ArtName }[] = [
  { reason: 'CARD_SURPRISE', label: "I didn't expect to need a card", art: 'card' },
  { reason: 'CHARGE_WORRY', label: "I'm worried I'll be charged", art: 'bell' },
  { reason: 'NO_CARD', label: "I don't have a card", art: 'wallet' },
  { reason: 'TOO_EXPENSIVE', label: "It's too expensive", art: 'coins' },
  { reason: 'FORM_PROBLEM', label: "The form didn't work", art: 'question' },
];

const REASONS: { reason: ExitReason; label: string; art: ArtName }[] = [
  { reason: 'TOO_EXPENSIVE', label: "It's too expensive", art: 'wallet' },
  { reason: 'NOT_SURE', label: "I'm not sure it's for me", art: 'question' },
  { reason: 'JUST_LOOKING', label: "I'm just looking around", art: 'compass' },
  { reason: 'DECIDE_LATER', label: "I'll decide later", art: 'hourglass' },
  { reason: 'OTHER', label: 'Something else', art: 'bubbles' },
];

export default function ProPaywall({
  moment,
  context = {},
  onDismiss: dismiss,
  onPro,
  closeDelaySeconds = 3,
  onAmbassador,
  trialRequired = false,
  payRequired = false,
}: Props) {
  const reduce = useReducedMotion();
  const router = useRouter();
  const [ambassador, setAmbassador] = useState<AmbassadorProgramme | null>(null);
  const [joining, setJoining] = useState(false);
  const exitOffered = useRef(false);
  const leavingWhy = useRef<PaywallDismissal>('closed');

  // Is the free way in open to this learner? (On, and not already an ambassador.)
  useEffect(() => {
    let cancelled = false;
    Promise.all([ambassadorApi.programme(), ambassadorApi.me()])
      .then(([programme, me]) => {
        if (!cancelled && programme.enabled && !me.isAmbassador && !me.pro.active) setAmbassador(programme);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  // Trial required and a trial is possible: there is no way out (set below,
  // once the plans say whether this learner can start a trial).
  const lockedRef = useRef(false);

  // Every way out passes the ambassador offer once, then really leaves.
  const onDismiss = useCallback(
    (why: PaywallDismissal) => {
      if (lockedRef.current) return;
      if (ambassador && !exitOffered.current) {
        exitOffered.current = true;
        leavingWhy.current = why;
        setView('ambassador');
        captureEvent('paywall_ambassador_shown', { moment });
        return;
      }
      dismiss(why);
    },
    [ambassador, dismiss, moment],
  );

  async function chooseAmbassador() {
    if (joining) return;
    captureEvent('paywall_ambassador_chosen', { moment });
    playHaptic('light');
    if (onAmbassador) {
      onAmbassador();
      return;
    }
    setJoining(true);
    try {
      await ambassadorApi.join('APP');
      dismiss('closed');
      router.push('/dashboard/ambassador');
    } catch {
      setJoining(false);
    }
  }
  const sessionId = useMemo(() => newId(), []);
  const [plans, setPlans] = useState<ProPlans | null>(peekPlans);
  const [loadError, setLoadError] = useState(false);
  const [view, setView] = useState<View>('plans');
  // Onboarding opens on Monthly (founder, 2026-12-13): the smaller number
  // first. Every other moment still opens on the yearly saving.
  const [selected, setSelected] = useState<ProPlan>(moment === 'ONBOARDING' ? 'MONTHLY' : 'YEARLY');
  // The plans view's two screens: 1 = what you get, 2 = how the trial works + plans.
  const [step, setStep] = useState<1 | 2>(1);
  const [stop, setStop] = useState<StopReason | null>(null);
  const [sheet, setSheet] = useState<SheetPlan | null>(null);
  // A new number gives a fresh card form (after a decline, or for another card).
  const [formRound, setFormRound] = useState(0);
  const [offer, setOffer] = useState<OfferView | null>(null);
  const [failure, setFailure] = useState<SheetFailure | null>(null);
  const [note, setNote] = useState<{ title: string; body: string; why: PaywallDismissal } | null>(null);
  const [proof, setProof] = useState<{ lessonsCompletedThisWeek: number | null; learnersThisWeek: number | null } | null>(null);
  const [otherText, setOtherText] = useState('');
  const [otherOpen, setOtherOpen] = useState(false);
  const [surveyBusy, setSurveyBusy] = useState(false);
  const [showClose, setShowClose] = useState(closeDelaySeconds <= 0);
  const [proStatus, setProStatus] = useState<ProStatus | null>(null);
  const [startedTrial, setStartedTrial] = useState(false);
  const viewed = useRef(false);

  const track = useCallback(
    (
      type: PaywallEventType,
      extra: {
        plan?: ProPlan;
        offerId?: string;
        attemptId?: string;
        errorCode?: string;
        declineCode?: string;
        meta?: Record<string, unknown>;
      } = {},
    ) => {
      captureEvent(`paywall_${type.toLowerCase()}`, { moment, ...extra });
      return trackPaywall({ sessionId, moment, type, ...extra });
    },
    [moment, sessionId],
  );

  useEffect(() => {
    let cancelled = false;
    proApi
      .plans({ show: true })
      .then((p) => {
        if (cancelled) return;
        setPlans(p);
        if (p.offer) setOffer(p.offer);
      })
      // Prices fetched ahead are still on screen: nothing to report.
      .catch(() => !cancelled && !peekPlans() && setLoadError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!plans || viewed.current) return;
    viewed.current = true;
    void track('VIEW', { meta: { trialEligible: !!plans.trialEligible, checkoutReady: plans.checkoutReady } });
    playWhoosh('up');
  }, [plans, track]);

  // ── Everything else people do here (founder, 2026-12-13) ────────────────
  // How far they scroll, whether the plans and the trial timeline were ever
  // on screen, leaving the app and coming back, and how long they stayed.
  const scrollRef = useRef<HTMLDivElement | null>(null);
  // State, not refs: the second screen mounts after the first has animated out.
  const [plansEl, setPlansEl] = useState<HTMLElement | null>(null);
  const [timelineEl, setTimelineEl] = useState<HTMLElement | null>(null);
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  const maxDepth = useRef(0);
  const depthSent = useRef(new Set<number>());
  const seen = useRef(new Set<string>());
  const hiddenAt = useRef<number | null>(null);
  const live = useRef({ view: 'plans' as string, selected: 'YEARLY' as ProPlan });
  live.current = { view: view === 'plans' ? (step === 1 ? 'value' : 'plans') : view, selected };

  useEffect(() => {
    const el = scrollRef.current;
    if (!plans || !el) return;
    const onScroll = () => {
      const room = el.scrollHeight - el.clientHeight;
      const depth = room <= 0 ? 100 : Math.round((el.scrollTop / room) * 100);
      if (depth > maxDepth.current) maxDepth.current = depth;
      for (const mark of [25, 50, 75, 100]) {
        if (depth >= mark && !depthSent.current.has(mark)) {
          depthSent.current.add(mark);
          void track('SCROLL_DEPTH', { meta: { depth: mark, ms: Date.now() - shownAt.current } });
        }
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [plans, track]);

  useEffect(() => {
    if (!plans || view !== 'plans' || typeof IntersectionObserver === 'undefined') return;
    const targets: [Element | null, 'PLANS_SEEN' | 'TIMELINE_SEEN'][] = [
      [plansEl, 'PLANS_SEEN'],
      [timelineEl, 'TIMELINE_SEEN'],
    ];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const type = (e.target as HTMLElement).dataset.seen as 'PLANS_SEEN' | 'TIMELINE_SEEN' | undefined;
          if (!type || !e.isIntersecting || seen.current.has(type)) continue;
          seen.current.add(type);
          void track(type, { meta: { ms: Date.now() - shownAt.current } });
        }
      },
      { threshold: 0.6 },
    );
    for (const [el, type] of targets) {
      if (!el || seen.current.has(type)) continue;
      (el as HTMLElement).dataset.seen = type;
      io.observe(el);
    }
    return () => io.disconnect();
  }, [plans, view, plansEl, timelineEl, track]);

  // Every screen starts at its top.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [step, view]);

  useEffect(() => {
    if (!plans) return;
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        hiddenAt.current = Date.now();
        trackPaywallOnExit({
          sessionId,
          moment,
          type: 'APP_HIDDEN',
          plan: live.current.selected,
          meta: { view: live.current.view, ms: Date.now() - shownAt.current, maxDepth: maxDepth.current },
        });
      } else if (hiddenAt.current !== null) {
        void track('APP_RETURN', { meta: { awayMs: Date.now() - hiddenAt.current, view: live.current.view } });
        hiddenAt.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [plans, sessionId, moment, track]);

  // Leaving the paywall for good (it unmounts, or the page itself goes).
  useEffect(() => {
    if (!plans) return;
    let sent = false;
    const leave = (how: string) => {
      if (sent) return;
      sent = true;
      trackPaywallOnExit({
        sessionId,
        moment,
        type: 'SCREEN_LEFT',
        plan: live.current.selected,
        meta: {
          how,
          view: live.current.view,
          ms: Date.now() - shownAt.current,
          maxDepth: maxDepth.current,
          seen: [...seen.current],
        },
      });
    };
    const onPageHide = () => leave('page_closed');
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      leave('left_screen');
    };
  }, [plans, sessionId, moment]);

  useEffect(() => {
    if (showClose) return;
    const t = window.setTimeout(() => setShowClose(true), closeDelaySeconds * 1000);
    return () => window.clearTimeout(t);
  }, [closeDelaySeconds, showClose]);

  // The price in the visitor's currency, for countries with a display rate.
  const localPricing = useLocalPricing();
  // Prices in the visitor's own currency where we have a rate (founder,
  // 2026-12-21); cards are still charged in US dollars, and the page says so.
  const showPrice = (minor: number) => (localPricing.country ? localPricing.format(minor / 100) : formatPrice(minor));
  const planOf = (p: ProPlan) => plans?.plans.find((x) => x.plan === p) ?? null;
  const yearly = planOf('YEARLY');
  const monthly = planOf('MONTHLY');
  // The Christmas founding price (founder, 2026-12-17): both plans, 30% off
  // for as long as they stay, inside a real 24-hour window. When the server's
  // countdown reaches zero the full prices come back in place.
  const founding = offer?.kind === 'FOUNDING' ? offer : null;
  const foundingLeft = useCountdown(founding?.expiresAt ?? null);
  const foundingEnded = useRef(false);
  useEffect(() => {
    if (founding && foundingLeft !== null && foundingLeft <= 0) {
      foundingEnded.current = true;
      setOffer(null);
    }
  }, [founding, foundingLeft]);
  /** What this plan costs this learner now: the founding price while it runs. */
  const priceOf = (p: ProPlan): number =>
    founding?.prices[p]?.offerMinor ?? planOf(p)?.priceMinor ?? 0;
  const trialEligible = !!plans?.trialEligible;
  const trialDays = plans?.trialDays ?? 7;
  // Locked only when the trial is really on offer: Pro open, card checkout on,
  // and this learner hasn't had one. Anything else would be a forced payment.
  const locked =
    (trialRequired && !!plans?.enabled && !!plans?.checkoutReady && trialEligible) ||
    (payRequired && !!plans?.enabled && !!plans?.checkoutReady);
  lockedRef.current = locked;
  // Pro covers every course, so an old course plan stops renewing once Pro is paid for.
  const renewals = plans?.courseRenewals ?? [];
  const renewalNote =
    renewals.length === 1
      ? `Your ${renewals[0].title} plan stops renewing once Pro is paid for. You keep it until ${new Date(renewals[0].renewsAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}, at no extra charge.`
      : renewals.length > 1
        ? `Your ${renewals.length} course plans stop renewing once Pro is paid for. You keep each one until it ends, at no extra charge.`
        : null;
  const headline = headlineFor(moment, context);
  const benefits = benefitsFor(moment, context);
  const points = pointsFor(moment, context);
  const value = context.value ?? null;

  const buildSheet = useCallback(
    (plan: ProPlan, opts: { offer?: OfferView | null; trial?: boolean } = {}): SheetPlan | null => {
      const p = plans?.plans.find((x) => x.plan === plan);
      if (!p) return null;
      // A live founding price applies to every checkout without being asked for.
      const candidate = opts.offer === undefined ? founding : opts.offer;
      const useOffer = candidate && candidate.plans.includes(plan) ? candidate : null;
      const offerMinor = useOffer?.prices[plan]?.offerMinor;
      return {
        plan,
        trial: opts.trial ?? trialEligible,
        trialDays,
        amountMinor: offerMinor ?? p.priceMinor,
        renewalMinor: useOffer?.forever && offerMinor ? offerMinor : p.priceMinor,
        offerId: useOffer?.id,
        offerPercentOff: useOffer?.percentOff,
        tier: plans?.tier ?? 'T1',
      };
    },
    [plans, trialEligible, trialDays, founding],
  );

  const openSheet = useCallback(
    (plan: ProPlan, opts: { offer?: OfferView | null; trial?: boolean } = {}) => {
      const next = buildSheet(plan, opts);
      if (!next) return;
      setSheet(next);
      playHaptic('light');
      void track('SHEET_OPEN', { plan, offerId: next.offerId });
    },
    [buildSheet, track],
  );

  // The card form, loaded behind the paywall from the start. Before this it
  // began loading only after the tap: seconds of grey boxes on a phone
  // connection, and two in three people left the form within ten seconds.
  const warmSheet = useMemo(() => buildSheet(selected), [buildSheet, selected]);

  const close = useCallback(async () => {
    playHaptic('light');
    const next = await track('CLOSE');
    if (next?.type === 'EXIT_SURVEY') {
      setView('survey');
      void track('SURVEY_SHOWN');
      return;
    }
    onDismiss('closed');
  }, [track, onDismiss]);

  async function answer(reason: ExitReason) {
    if (surveyBusy) return;
    if (reason === 'OTHER' && !otherOpen) {
      setOtherOpen(true);
      return;
    }
    setSurveyBusy(true);
    playHaptic('selection');
    try {
      const res = await proApi.exitSurvey({
        sessionId,
        reason,
        freeText: reason === 'OTHER' ? otherText.trim() || undefined : undefined,
        plan: selected,
        moment,
      });
      routeTo(res.route, res.offer, res.proof ?? null);
    } catch {
      onDismiss('closed');
    } finally {
      setSurveyBusy(false);
    }
  }

  function routeTo(
    route: ExitRoute,
    newOffer: OfferView | null,
    proofData: { lessonsCompletedThisWeek: number | null; learnersThisWeek: number | null } | null,
  ) {
    switch (route) {
      case 'DISCOUNT_OFFER':
        if (newOffer) {
          setOffer(newOffer);
          setView('offer');
          void track('OFFER_SHOWN', { offerId: newOffer.id, plan: newOffer.plan });
          playScenePop(0);
          return;
        }
        setView('monthly');
        return;
      case 'MONTHLY_PLAN':
        setView('monthly');
        return;
      case 'PROOF':
        setProof(proofData);
        setView('proof');
        return;
      case 'REMINDER':
        setNote({ title: "Got it. We'll remind you tomorrow", body: 'Keep learning for free in the meantime.', why: 'remind_later' });
        setView('note');
        return;
      case 'LET_IN':
        onDismiss('let_in');
        return;
      default:
        setNote({ title: 'Thanks for telling us', body: 'It helps us make Teyro better for you.', why: 'thanks' });
        setView('note');
    }
  }

  async function onSheetClosed(attemptId: string | null, seenForm: Record<string, unknown>) {
    const plan = sheet?.plan ?? selected;
    setSheet(null);
    const next = await track('SHEET_CLOSE', { plan, attemptId: attemptId ?? undefined, meta: seenForm });
    if (next?.type === 'RECOVERY') {
      if (next.offer) setOffer(next.offer);
      setStop(null);
      setView('recovery');
      void track('RECOVERY_SHOWN', { plan, offerId: next.offer?.id });
    }
  }

  function onSucceeded(status: ProStatus, trial: boolean) {
    setSheet(null);
    forgetPlans();
    setProStatus(status);
    setStartedTrial(trial);
    setView('success');
    void track('PAYMENT_SUCCEEDED', { plan: status.plan ?? undefined });
    captureEvent(trial ? 'pro_trial_started' : 'pro_subscribed', { moment, plan: status.plan });
    celebrationHaptic('big');
    playClaimArpeggio();
    if (!reduce) {
      fireConfetti({ particleCount: 140, spread: 90, origin: { y: 0.35 } });
    }
  }

  function onFailed(f: SheetFailure, attemptId: string | null) {
    setSheet(null);
    setFormRound((r) => r + 1);
    setFailure(f);
    setView('failed');
    playHaptic('error');
    void track('PAYMENT_FAILED', {
      plan: selected,
      attemptId: attemptId ?? undefined,
      errorCode: f.code,
      declineCode: f.declineCode ?? undefined,
    });
  }

  // ── Render ────────────────────────────────────────────────────────────────
  if (loadError) {
    return (
      <Shell onClose={() => dismiss('closed')} showClose={!trialRequired && !payRequired}>
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Plans didn&apos;t load</h2>
          <p className={styles.panelBody}>Check your connection and try again.</p>
          <button type="button" className={styles.cta} onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </Shell>
    );
  }

  const goOn = (
    <button
      type="button"
      className={`${styles.cta} ${styles.ctaGreen}`}
      onClick={() => {
        playHaptic('light');
        void track('VALUE_CONTINUE', { meta: { ms: Date.now() - shownAt.current } });
        setStep(2);
      }}
    >
      Continue
    </button>
  );
  const valueScreen = (
            <div className={styles.valueView}>
              <motion.div
                className={styles.hero}
                initial={reduce ? false : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                <Image src={`${TEY}/cheering.webp`} alt="" width={128} height={128} priority className={styles.valueTey} />
                <span className={styles.proPill}>PRO</span>
              </motion.div>

              <h1 className={styles.title}>{headline.title}</h1>
              {value?.outcome ? (
                <p className={styles.valueOutcome}>{value.outcome}</p>
              ) : (
                <p className={styles.subtitle}>{headline.sub}</p>
              )}

              <ul className={styles.points} aria-label="What you get">
                {points.map((p, i) => (
                  <motion.li
                    key={p.key}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.07 }}
                  >
                    <Art name={BENEFIT_ART[p.key] ?? 'spark'} size={36} />
                    <span>{p.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
  );

  // What they get needs no prices, so it shows at once; the prices arrive
  // while they read. Same shape as the full render below, so nothing blinks.
  if ((!plans || !yearly || !monthly) && step === 1) {
    return (
      <Shell
        onClose={() => dismiss('closed')}
        showClose={false}
        scrollRef={scrollRef}
        dock={
          <div className={styles.dock}>
            <div className={styles.dockInner}>
              {goOn}
              <p className={styles.reassure}>&nbsp;</p>
            </div>
          </div>
        }
      >
        <AnimatePresence mode="wait">
          <motion.div key="plans-1" className={styles.viewWrap}>
            {valueScreen}
          </motion.div>
        </AnimatePresence>
        {null}
      </Shell>
    );
  }

  if (!plans || !yearly || !monthly) {
    return (
      <Shell onClose={() => dismiss('closed')} showClose={false}>
        <div className={styles.skeleton} aria-busy="true" aria-label="Loading plans">
          <div className={styles.skelHero} />
          <div className={styles.skelLine} />
          <div className={styles.skelLineShort} />
          <div className={styles.skelCard} />
          <div className={styles.skelCard} />
        </div>
      </Shell>
    );
  }

  if (!plans.enabled) {
    return (
      <Shell onClose={() => dismiss('closed')} showClose>
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Teyro Pro is almost here</h2>
          <p className={styles.panelBody}>Pro isn&apos;t open yet. Keep learning for free and we&apos;ll let you know.</p>
          <button type="button" className={styles.cta} onClick={() => dismiss('closed')}>
            Keep learning
          </button>
        </div>
      </Shell>
    );
  }

  const chosen = selected === 'YEARLY' ? yearly : monthly;
  // Mobile Money charges the founding price inside the window and, for a
  // founding member, on every later payment (the server decides the amount).
  // The server says what Mobile Money charges (its country's price tier, with
  // the founding price where that tier has it); older servers didn't, so the
  // card prices less the founding discount are the fallback.
  const momoPct = founding?.percentOff ?? (plans.foundingMember ? 30 : null);
  const momoPlans =
    plans.mobileMoney.plans ??
    (momoPct
      ? plans.plans.map((p) => ({ ...p, priceMinor: Math.round(p.priceMinor * (1 - momoPct / 100)) }))
      : plans.plans);
  const momoFounding = plans.mobileMoney.foundingPrice ?? (!!founding || !!plans.foundingMember);
  const trialEnd = new Date(Date.now() + trialDays * 86_400_000);
  const reminder = new Date(trialEnd.getTime() - 2 * 86_400_000);

  // The plans view's button lives outside the scroll (founder, 2026-12-04:
  // "the cta button is stable"): pinned to the bottom on every screen size,
  // never scrolled past, never jumping when the content above changes.
  // Founder, 2026-12-21: in Mobile Money countries (Cameroon and the rest),
  // Mobile Money is the main button and the card comes second.
  const momoFirst =
    plans.mobileMoney.enabled && !!plans.country && MOMO_COUNTRIES.some((c) => c.code === plans.country);
  const momoChosen = momoPlans.find((p) => p.plan === selected) ?? chosen;
  const openMomo = () => {
    setView('momo');
    void track('MOBILE_MONEY_OPEN', { plan: selected });
  };

  const dock =
    view === 'plans' && step === 1 ? (
      <div className={styles.dock}>
        <div className={styles.dockInner}>
          {goOn}
          <p className={styles.reassure}>
            {trialEligible
              ? momoFirst
                ? `Next: Mobile Money, or ${trialDays} days free with a card.`
                : `Free for ${trialDays} days. You pay $0 today.`
              : 'Next: choose monthly or yearly.'}
          </p>
        </div>
      </div>
    ) : view === 'plans' && momoFirst ? (
      <div className={styles.dock}>
        <div className={styles.dockInner}>
          <button
            type="button"
            className={`${styles.cta} ${styles.ctaGreen}`}
            onClick={() => {
              void track('CTA_TAP', {
                plan: selected,
                meta: { momoFirst: true, ms: Date.now() - shownAt.current, maxDepth: maxDepth.current },
              });
              openMomo();
            }}
          >
            <Art name="wallet" size={22} /> Start with Mobile Money
          </button>
          <p className={styles.reassure}>
            {`${showPrice(momoChosen.priceMinor)} a ${selected === 'YEARLY' ? 'year' : 'month'}, paid from your phone.`}
          </p>
          {plans.checkoutReady && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => {
                void track('CTA_TAP', {
                  plan: selected,
                  meta: { momoFirst: true, card: true, ms: Date.now() - shownAt.current, maxDepth: maxDepth.current },
                });
                openSheet(selected);
              }}
            >
              {trialEligible ? 'Start my free trial with a card' : 'Pay with a card'}
            </button>
          )}
        </div>
      </div>
    ) : view === 'plans' ? (
      <div className={styles.dock}>
        <div className={styles.dockInner}>
          <button
            type="button"
            className={`${styles.cta} ${styles.ctaGreen}`}
            onClick={() => {
              void track('CTA_TAP', {
                plan: selected,
                meta: { enabled: plans.checkoutReady, ms: Date.now() - shownAt.current, maxDepth: maxDepth.current },
              });
              if (!plans.checkoutReady) return;
              openSheet(selected);
            }}
            aria-disabled={!plans.checkoutReady}
            data-disabled={!plans.checkoutReady || undefined}
          >
            {ctaFor({ trial: trialEligible, trialDays, plan: selected, dueTodayMinor: priceOf(selected) })}
          </button>
          <p className={styles.reassure}>
            {!plans.checkoutReady
              ? 'Card payments are switched off in this environment.'
              : founding
                ? trialEligible
                  ? `$0 today. Next you add a card: we charge ${showPrice(priceOf(selected))} on ${formatDay(trialEnd)}. Cancel before then and pay nothing.`
                  : 'Your founding price stays for as long as you stay. Cancel anytime in 2 taps.'
                : trialEligible
                  ? `$0 today. Next you add a card: we charge ${showPrice(chosen.priceMinor)} on ${formatDay(trialEnd)}. Cancel before then and pay nothing.`
                  : 'Cancel anytime in 2 taps.'}
          </p>
          {plans.mobileMoney.enabled && (
            <button
              type="button"
              className={styles.ghostLink}
              onClick={openMomo}
            >
              <Art name="wallet" size={20} /> Pay with Mobile Money instead
            </button>
          )}
        </div>
      </div>
    ) : null;

  return (
    <Shell
      onClose={view === 'plans' ? close : () => onDismiss('closed')}
      showClose={!locked && showClose && view !== 'success'}
      dock={dock}
      scrollRef={scrollRef}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={view === 'plans' ? `plans-${step}` : view}
          className={styles.viewWrap}
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          {view === 'plans' && step === 1 && valueScreen}

          {view === 'plans' && step === 2 && (
            <div className={styles.startView}>
              <button type="button" className={styles.stepBack} aria-label="Back" onClick={() => setStep(1)}>
                <Glyph name="back" size={20} strokeWidth={3} />
              </button>
              <h1 className={styles.startTitle}>
                {!trialEligible
                  ? 'Choose your plan'
                  : momoFirst
                    ? 'Two ways to start'
                    : `How your ${trialDays} free days work`}
              </h1>
              {trialEligible && momoFirst && (
                <p className={styles.subtitle}>
                  Mobile Money now, or {trialDays} days free with a card:
                </p>
              )}

              {trialEligible && (
                <div ref={setTimelineEl}>
                  <TrialTimeline
                    reminder={reminder}
                    charge={trialEnd}
                    amount={showPrice(priceOf(selected))}
                    interval={selected === 'YEARLY' ? 'year' : 'month'}
                  />
                </div>
              )}
              {founding && foundingLeft !== null && foundingLeft > 0 ? (
                <FoundingPanel percentOff={founding.percentOff} leftMs={foundingLeft} />
              ) : (
                foundingEnded.current && (
                  <p className={styles.foundingEnded} role="status">
                    Your founding price has ended.
                  </p>
                )
              )}

              <div ref={setPlansEl} className={styles.planPair} role="radiogroup" aria-label="Choose a plan">
                <PlanCard
                  active={selected === 'YEARLY'}
                  onClick={() => {
                    if (selected !== 'YEARLY') void track('PLAN_SELECT', { plan: 'YEARLY', meta: { from: selected } });
                    setSelected('YEARLY');
                  }}
                  label="Yearly"
                  badge={yearly.savingsPct > 0 ? `Save ${yearly.savingsPct}%` : 'Best value'}
                  price={`${showPrice(Math.ceil(priceOf('YEARLY') / 12))}/mo`}
                  strike={founding ? showPrice(yearly.priceMinor) : undefined}
                  detail={`${showPrice(priceOf('YEARLY'))} a year`}
                />
                <PlanCard
                  active={selected === 'MONTHLY'}
                  onClick={() => {
                    if (selected !== 'MONTHLY') void track('PLAN_SELECT', { plan: 'MONTHLY', meta: { from: selected } });
                    setSelected('MONTHLY');
                  }}
                  label="Monthly"
                  price={`${showPrice(priceOf('MONTHLY'))}/mo`}
                  strike={founding ? showPrice(monthly.priceMinor) : undefined}
                  detail="Pay monthly"
                />
              </div>

              {localPricing.country ? (
                <p className={styles.fine}>
                  Prices in {localPricing.currency === 'XAF' || localPricing.currency === 'XOF' ? 'FCFA' : localPricing.currency}{' '}
                  at today&apos;s rate. Cards are charged {formatPrice(priceOf(selected))} {selected === 'YEARLY' ? 'a year' : 'a month'}.
                </p>
              ) : (
                plans.tier &&
                plans.tier !== 'T1' && <p className={styles.fine}>Prices set for your country, charged in US dollars.</p>
              )}
              {renewalNote && <p className={styles.fine}>{renewalNote}</p>}
              <p className={styles.fine}>
                Teyro Pro renews automatically until you cancel. Manage or cancel anytime in Settings.{' '}
                <a href="/terms" target="_blank" rel="noreferrer" onClick={() => void track('TERMS_OPEN')}>
                  Terms
                </a>{' '}
                ·{' '}
                <a href="/privacy" target="_blank" rel="noreferrer" onClick={() => void track('PRIVACY_OPEN')}>
                  Privacy
                </a>
              </p>
            </div>
          )}

          {view === 'survey' && (
            <div className={styles.panel}>
              <Image src={`${TEY}/thinking.webp`} alt="" width={96} height={96} className={styles.panelTey} />
              <h2 className={styles.panelTitle}>Before you go, what&apos;s holding you back?</h2>
              <div className={styles.reasons}>
                {REASONS.map(({ reason, label, art }) => (
                  <button
                    key={reason}
                    type="button"
                    className={styles.reason}
                    disabled={surveyBusy}
                    onClick={() => answer(reason)}
                  >
                    <Art name={art} size={36} />
                    {label}
                  </button>
                ))}
              </div>
              {otherOpen && (
                <div className={styles.otherBox}>
                  <textarea
                    value={otherText}
                    maxLength={500}
                    placeholder="Tell us in a few words (optional)"
                    onChange={(e) => setOtherText(e.target.value)}
                  />
                  <button type="button" className={styles.cta} disabled={surveyBusy} onClick={() => answer('OTHER')}>
                    Send
                  </button>
                </div>
              )}
              <button type="button" className={styles.ghostLink} onClick={() => onDismiss('closed')}>
                Skip
              </button>
            </div>
          )}

          {view === 'offer' && offer && (
            <OfferPanel
              offer={offer}
              trialEligible={trialEligible}
              trialDays={trialDays}
              onAccept={() => {
                const plan = offer.plans.includes(selected) ? selected : offer.plan;
                void track('OFFER_ACCEPTED', { offerId: offer.id, plan });
                setSelected(plan);
                openSheet(plan, { offer });
              }}
              onDecline={() => {
                void track('OFFER_DISMISSED', { offerId: offer.id });
                onDismiss('closed');
              }}
            />
          )}

          {view === 'monthly' && (
            <div className={styles.panel}>
              <Image src={`${TEY}/pointing.webp`} alt="" width={96} height={96} className={styles.panelTey} />
              <h2 className={styles.panelTitle}>Start smaller: month by month</h2>
              <p className={styles.panelBody}>
                {showPrice(priceOf('MONTHLY'))} a month, cancel whenever you like.
                {trialEligible ? ` Your first ${trialDays} days are free.` : ''}
              </p>
              <button
                type="button"
                className={`${styles.cta} ${styles.ctaGreen}`}
                onClick={() => {
                  setSelected('MONTHLY');
                  openSheet('MONTHLY');
                }}
              >
                {ctaFor({ trial: trialEligible, trialDays, plan: 'MONTHLY', dueTodayMinor: priceOf('MONTHLY') })}
              </button>
              <button type="button" className={styles.ghostLink} onClick={() => onDismiss('closed')}>
                Not now
              </button>
            </div>
          )}

          {view === 'proof' && (
            <div className={styles.panel}>
              <Image src={`${TEY}/tablet.webp`} alt="" width={96} height={96} className={styles.panelTey} />
              <h2 className={styles.panelTitle}>Try it before you decide</h2>
              <p className={styles.panelBody}>
                {trialEligible
                  ? `Use everything free for ${trialDays} days. We remind you 2 days before it ends, and you can cancel in 2 taps.`
                  : 'Cancel anytime in 2 taps. No questions.'}
              </p>
              {(proof?.lessonsCompletedThisWeek || proof?.learnersThisWeek) && (
                <div className={styles.proofRow}>
                  {proof.learnersThisWeek && (
                    <span>
                      <strong>{proof.learnersThisWeek.toLocaleString()}</strong> people learned this week
                    </span>
                  )}
                  {proof.lessonsCompletedThisWeek && (
                    <span>
                      <strong>{proof.lessonsCompletedThisWeek.toLocaleString()}</strong> lessons finished
                    </span>
                  )}
                </div>
              )}
              <ul className={styles.benefitsCompact}>
                {benefits.slice(0, 3).map((b) => (
                  <li key={b.key}>
                    <Art name={BENEFIT_ART[b.key] ?? 'spark'} size={26} /> {b.title}
                  </li>
                ))}
              </ul>
              <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={() => openSheet(selected)}>
                {ctaFor({ trial: trialEligible, trialDays, plan: selected, dueTodayMinor: priceOf(selected) })}
              </button>
              <button type="button" className={styles.ghostLink} onClick={() => onDismiss('closed')}>
                Not now
              </button>
            </div>
          )}

          {view === 'note' && note && (
            <div className={styles.panel}>
              <span className={styles.noteIcon}>
                <Art name="bell" size={72} />
              </span>
              <h2 className={styles.panelTitle}>{note.title}</h2>
              <p className={styles.panelBody}>{note.body}</p>
              <button type="button" className={styles.cta} onClick={() => onDismiss(note.why)}>
                Keep learning
              </button>
            </div>
          )}

          {view === 'recovery' && (
            <StopPanel
              stop={stop}
              trial={trialEligible}
              trialDays={trialDays}
              chargeDay={formatDay(trialEnd)}
              remindDay={formatDay(reminder)}
              selected={selected}
              monthlyPrice={showPrice(priceOf('MONTHLY'))}
              yearlyMonthPrice={showPrice(Math.ceil(priceOf('YEARLY') / 12))}
              yearlyPrice={showPrice(priceOf('YEARLY'))}
              mobileMoney={plans.mobileMoney.enabled}
              exitOffer={selected === 'YEARLY' && offer?.kind === 'EXIT' ? offer : null}
              offerPrice={offer ? showPrice(offer.firstYearMinor) : ''}
              onStop={(reason) => {
                playHaptic('selection');
                setStop(reason);
                void track('RECOVERY_REASON', { plan: selected, meta: { reason } });
              }}
              onContinue={(plan) => {
                setSelected(plan);
                if (stop === 'FORM_PROBLEM') setFormRound((r) => r + 1);
                void track('RECOVERY_ACCEPTED', { plan, meta: { reason: stop } });
                openSheet(plan);
              }}
              onOffer={() => {
                if (!offer) return;
                void track('OFFER_ACCEPTED', { offerId: offer.id, plan: 'YEARLY' });
                openSheet('YEARLY', { offer });
              }}
              onMomo={openMomo}
              onBack={() => {
                setStep(2);
                setView('plans');
              }}
              onLeave={
                locked
                  ? null
                  : () => {
                      void track('RECOVERY_DISMISSED', { plan: selected, meta: { reason: stop } });
                      onDismiss('closed');
                    }
              }
            />
          )}

          {view === 'failed' && failure && (
            <div className={styles.panel}>
              <span className={styles.failIcon}>
                <Art name="card" size={72} />
              </span>
              <h2 className={styles.panelTitle}>
                {failure.code === 'CONNECTION_LOST'
                  ? 'The connection dropped'
                  : failure.code === 'CARD_CHECK_PENDING' || failure.code === 'NOT_ACTIVE_YET'
                    ? 'Still waiting for your bank'
                    : trialEligible
                      ? "Your card wasn't accepted"
                      : "That payment didn't go through"}
              </h2>
              <p className={styles.panelBody}>{failure.message}</p>
              <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={() => openSheet(selected, { offer })}>
                Try again
              </button>
              {plans.mobileMoney.enabled && (
                <button type="button" className={styles.secondaryBtn} onClick={() => setView('momo')}>
                  Pay with Mobile Money instead
                </button>
              )}
              {locked ? (
                <button type="button" className={styles.ghostLink} onClick={() => setView('plans')}>
                  Back to plans
                </button>
              ) : (
                <button type="button" className={styles.ghostLink} onClick={() => onDismiss('closed')}>
                  Not now
                </button>
              )}
            </div>
          )}

          {view === 'trialUsed' && (
            <div className={styles.panel}>
              <span className={styles.noteIcon}>
                <Art name="card" size={72} />
              </span>
              <h2 className={styles.panelTitle}>This card already had a free trial</h2>
              <p className={styles.panelBody}>
                Free trials are one per person and per card. You can still join Pro today: nothing was charged.
              </p>
              <button
                type="button"
                className={`${styles.cta} ${styles.ctaGreen}`}
                onClick={() => openSheet(selected, { trial: false, offer })}
              >
                Subscribe for {showPrice(offer?.prices[selected]?.offerMinor ?? chosen.priceMinor)}
              </button>
              {locked ? (
                // The trial is one per person and per card: another card may still start it.
                <button type="button" className={styles.ghostLink} onClick={() => openSheet(selected)}>
                  Use a different card
                </button>
              ) : (
                <button type="button" className={styles.ghostLink} onClick={() => onDismiss('closed')}>
                  Not now
                </button>
              )}
            </div>
          )}

          {view === 'momo' && (
            <ProMobileMoney
              plans={momoPlans}
              foundingPrice={momoFounding}
              initialPlan={selected}
              visitorCountry={plans.country ?? null}
              onBack={() => setView('plans')}
              onPro={(status) => onSucceeded(status, false)}
              onStep={(step, meta) => void track('MOBILE_MONEY_STEP', { meta: { step, ...meta } })}
            />
          )}

          {view === 'ambassador' && ambassador && (
            <div className={styles.panel}>
              <span className={styles.noteIcon}>
                <Art name="friends" size={88} />
              </span>
              <h2 className={styles.panelTitle}>Or get Pro free, with friends</h2>
              <p className={styles.panelBody}>
                Invite {ambassador.friendsForPro} friends to learn on Teyro. While they keep learning, you keep Pro. No card needed.
              </p>
              <ol className={styles.ambassadorSteps}>
                <li>
                  <span>1</span> Share your invite link
                </li>
                <li>
                  <span>2</span> Each friend keeps a {ambassador.qualifyStreak}-day streak
                </li>
                <li>
                  <span>3</span> Pro stays on while {ambassador.friendsForPro} of them keep learning
                </li>
              </ol>
              <button type="button" className={`${styles.cta} ${styles.ctaWhite}`} disabled={joining} onClick={() => void chooseAmbassador()}>
                {joining ? 'One moment…' : 'Invite friends for Pro'}
              </button>
              <button
                type="button"
                className={styles.ghostLink}
                onClick={() => {
                  captureEvent('paywall_ambassador_declined', { moment });
                  dismiss(leavingWhy.current);
                }}
              >
                No thanks, keep learning free
              </button>
            </div>
          )}

          {view === 'success' && (
            <div className={styles.panel}>
              <motion.div
                initial={reduce ? false : { scale: 0.6, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 12 }}
              >
                <Image src={`${TEY}/cheering.webp`} alt="" width={140} height={140} className={styles.panelTey} />
              </motion.div>
              <h2 className={styles.panelTitle}>Welcome to Teyro Pro</h2>
              <p className={styles.panelBody}>
                {startedTrial && proStatus?.trialEndsAt
                  ? `Your free trial runs until ${formatDay(new Date(proStatus.trialEndsAt))}. We'll remind you on ${formatDay(
                      new Date(new Date(proStatus.trialEndsAt).getTime() - 2 * 86_400_000),
                    )}.`
                  : 'Every course is open. No limits, unlimited hearts.'}
              </p>
              <button
                type="button"
                className={`${styles.cta} ${styles.ctaGreen}`}
                onClick={() => proStatus && onPro(proStatus)}
              >
                Let&apos;s go
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {(sheet || (warmSheet && plans.checkoutReady && view !== 'success')) && (
        <ProPaymentSheet
          key={`form-${formRound}`}
          open={!!sheet}
          sheet={(sheet ?? warmSheet)!}
          localAmount={localPricing.country ? showPrice((sheet ?? warmSheet)!.amountMinor) : null}
          moment={moment}
          paywallSessionId={sessionId}
          onClose={onSheetClosed}
          onSubmit={(attemptId) => void track('PAYMENT_SUBMIT', { plan: sheet?.plan ?? selected, attemptId, offerId: sheet?.offerId })}
          onFormSeen={(type, meta) => void track(type, { plan: sheet?.plan ?? selected, meta })}
          onCardError={(message, code) =>
            void track('CARD_ERROR', { plan: sheet?.plan ?? selected, errorCode: code ?? undefined, meta: { message: message.slice(0, 160) } })
          }
          onSuccess={onSucceeded}
          onFailed={onFailed}
          onTrialUsed={() => {
            setSheet(null);
            setFormRound((r) => r + 1);
            setView('trialUsed');
          }}
        />
      )}
    </Shell>
  );
}

function Shell({
  children,
  onClose,
  showClose,
  dock,
  scrollRef,
}: {
  children: React.ReactNode;
  onClose: () => void;
  showClose: boolean;
  /** Pinned below the scroll (the plans view's button). */
  dock?: React.ReactNode;
  /** The scrolling area, so the paywall can see how far people read. */
  scrollRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label="Teyro Pro">
      <div className={styles.glow} aria-hidden />
      <AnimatePresence>
        {showClose && (
          <motion.button
            type="button"
            className={styles.close}
            aria-label="Close"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <Glyph name="close" size={20} strokeWidth={3.2} />
          </motion.button>
        )}
      </AnimatePresence>
      <div ref={scrollRef} className={`${styles.scroll} ${dock ? styles.scrollDocked : ''}`}>
        {children}
      </div>
      {dock}
    </div>
  );
}

function PlanCard(props: {
  active: boolean;
  onClick: () => void;
  label: string;
  price: string;
  detail: string;
  badge?: string;
  /** The full price, struck through while the founding price runs. */
  strike?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={props.active}
      className={`${styles.pairCard} ${props.active ? styles.pairCardOn : ''}`}
      onClick={props.onClick}
    >
      <span className={styles.pairTop}>
        <span className={styles.planLabel}>{props.label}</span>
        <span className={`${styles.pairRadio} ${props.active ? styles.pairRadioOn : ''}`} aria-hidden>
          {props.active && <Glyph name="check" size={12} strokeWidth={4} />}
        </span>
      </span>
      <span className={styles.pairPrice}>{props.price}</span>
      <span className={styles.planDetail}>
        {props.strike && <s>{props.strike}</s>} {props.detail}
      </span>
      {props.badge && <span className={styles.pairBadge}>{props.badge}</span>}
    </button>
  );
}

/** Playbook: remove the fear of forgetting to cancel, right on the paywall. */
function TrialTimeline(props: { reminder: Date; charge: Date; amount: string; interval: string }) {
  const steps = [
    { art: 'gift' as ArtName, title: 'Today', body: 'You pay $0 and everything opens.' },
    { art: 'bell' as ArtName, title: formatDay(props.reminder), body: 'We remind you it ends in 2 days.' },
    { art: 'card' as ArtName, title: formatDay(props.charge), body: `${props.amount} a ${props.interval}, only if you stay.` },
  ];
  return (
    <ol className={`${styles.timeline} ${styles.timelineShort}`} aria-label="How your free trial works">
      {steps.map((s, i) => (
        <li key={s.title} className={styles.timelineStep}>
          <span className={`${styles.timelineDot} ${i === 0 ? styles.timelineDotNow : ''}`}>
            <Art name={s.art} size={26} />
          </span>
          <span>
            <strong>{s.title}</strong>
            <span className={styles.timelineBody}>{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * After someone closes the card form: one question, then a straight answer to
 * that worry. Nothing here is a trick: every line repeats the real terms.
 */
function StopPanel(props: {
  stop: StopReason | null;
  trial: boolean;
  trialDays: number;
  chargeDay: string;
  remindDay: string;
  selected: ProPlan;
  monthlyPrice: string;
  yearlyMonthPrice: string;
  yearlyPrice: string;
  mobileMoney: boolean;
  exitOffer: OfferView | null;
  offerPrice: string;
  onStop: (reason: StopReason) => void;
  onContinue: (plan: ProPlan) => void;
  onOffer: () => void;
  onMomo: () => void;
  onBack: () => void;
  onLeave: (() => void) | null;
}) {
  const go = props.trial ? 'Continue my free trial' : `Continue with ${planLabel(props.selected)}`;

  if (!props.stop) {
    return (
      <div className={styles.panel}>
        <Image src={`${TEY}/thinking.webp`} alt="" width={88} height={88} className={styles.panelTey} />
        <h2 className={styles.panelTitle}>What stopped you?</h2>
        <p className={styles.panelBody}>Nothing was charged. Tap one and we&apos;ll help.</p>
        <div className={styles.stops}>
          {STOPS.map(({ reason, label, art }) => (
            <button key={reason} type="button" className={styles.stop} onClick={() => props.onStop(reason)}>
              <Art name={art} size={30} />
              {label}
            </button>
          ))}
        </div>
        <button type="button" className={styles.ghostLink} onClick={() => props.onContinue(props.selected)}>
          Nothing, take me back to the card form
        </button>
        {props.onLeave && (
          <button type="button" className={styles.ghostLink} onClick={props.onLeave}>
            Not now
          </button>
        )}
      </div>
    );
  }

  const answer: Record<StopReason, { art: ArtName; title: string; body: string }> = {
    CARD_SURPRISE: {
      art: 'card',
      title: 'Why we ask for a card',
      body: props.trial
        ? `It keeps your lessons open after day ${props.trialDays}, and keeps it to one free trial each. You pay $0 today, and nothing at all if you cancel before ${props.chargeDay}.`
        : 'It pays for your plan and keeps your lessons open. You can cancel in 2 taps.',
    },
    CHARGE_WORRY: {
      art: 'bell',
      title: "You won't be caught out",
      body: props.trial
        ? `We remind you on ${props.remindDay}. Cancel in Settings before ${props.chargeDay} and you pay nothing. You keep the rest of your free days either way.`
        : 'You see the price before you pay, and you can cancel the next payment anytime in Settings.',
    },
    NO_CARD: {
      art: 'wallet',
      title: 'A debit card works too',
      body: props.mobileMoney
        ? 'So does Mobile Money, if you have it: you pay for a month or a year up front, and it never renews by itself.'
        : 'Any Visa or Mastercard debit card is fine. If your phone has Apple Pay or Google Pay set up, that works as well.',
    },
    TOO_EXPENSIVE: {
      art: 'coins',
      title: props.trial ? `Your first ${props.trialDays} days cost nothing` : 'There is a smaller price',
      body:
        props.selected === 'YEARLY'
          ? `After that, Monthly is ${props.monthlyPrice} a month and you can stop whenever you like.`
          : `After that, Yearly works out at ${props.yearlyMonthPrice} a month (${props.yearlyPrice} a year) instead of ${props.monthlyPrice}.`,
    },
    FORM_PROBLEM: {
      art: 'question',
      title: "Sorry about that. Let's try again",
      body: "We'll load a fresh form. If it still doesn't work, check your connection or try another card. Nothing was charged.",
    },
  };
  const a = answer[props.stop];
  const other: ProPlan = props.selected === 'YEARLY' ? 'MONTHLY' : 'YEARLY';

  return (
    <div className={styles.panel}>
      <span className={styles.noteIcon}>
        <Art name={a.art} size={80} />
      </span>
      <h2 className={styles.panelTitle}>{a.title}</h2>
      <p className={styles.panelBody}>{a.body}</p>
      {props.stop === 'TOO_EXPENSIVE' ? (
        <>
          {props.exitOffer && (
            <button type="button" className={styles.offerChip} onClick={props.onOffer}>
              Take {props.exitOffer.percentOff}% off your first year: {props.offerPrice}
            </button>
          )}
          <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={() => props.onContinue(other)}>
            {props.trial ? `Try ${planLabel(other)} free` : `Choose ${planLabel(other)}`}
          </button>
          <button type="button" className={styles.secondaryBtn} onClick={() => props.onContinue(props.selected)}>
            Stay with {planLabel(props.selected)}
          </button>
        </>
      ) : props.stop === 'NO_CARD' && props.mobileMoney ? (
        <>
          <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={props.onMomo}>
            Pay with Mobile Money
          </button>
          <button type="button" className={styles.secondaryBtn} onClick={() => props.onContinue(props.selected)}>
            Use a debit card
          </button>
        </>
      ) : (
        <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={() => props.onContinue(props.selected)}>
          {go}
        </button>
      )}
      <button type="button" className={styles.ghostLink} onClick={props.onBack}>
        Back to plans
      </button>
      {props.onLeave && (
        <button type="button" className={styles.ghostLink} onClick={props.onLeave}>
          Not now
        </button>
      )}
    </div>
  );
}

/** A real offer with a real deadline: the countdown is the server's expiry. */
function OfferPanel(props: {
  offer: OfferView;
  trialEligible: boolean;
  trialDays: number;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const [left, setLeft] = useState(() => new Date(props.offer.expiresAt).getTime() - Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setLeft(new Date(props.offer.expiresAt).getTime() - Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [props.offer.expiresAt]);
  const expired = left <= 0;
  const h = Math.max(0, Math.floor(left / 3_600_000));
  const m = Math.max(0, Math.floor((left % 3_600_000) / 60_000));
  const s = Math.max(0, Math.floor((left % 60_000) / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className={styles.panel}>
      <Image src={`${TEY}/badge.webp`} alt="" width={96} height={96} className={styles.panelTey} />
      {props.offer.forever ? (
        <>
          <span className={styles.offerBadge}>Founding member price</span>
          <h2 className={styles.panelTitle}>{props.offer.percentOff}% off for as long as you stay</h2>
          <p className={styles.offerPrice}>
            <span className={styles.offerOld}>{formatPrice(props.offer.prices.YEARLY?.fullMinor ?? 0)}</span>
            <strong>{formatPrice(props.offer.prices.YEARLY?.offerMinor ?? 0)}</strong>
            <span className={styles.offerPer}>a year</span>
          </p>
          <p className={styles.panelBody}>
            Or {formatPrice(props.offer.prices.MONTHLY?.offerMinor ?? 0)} a month. Every renewal stays at this price.
            {props.trialEligible ? ` Still starts with ${props.trialDays} days free.` : ''}
          </p>
        </>
      ) : (
        <>
          <span className={styles.offerBadge}>One-time offer</span>
          <h2 className={styles.panelTitle}>{props.offer.percentOff}% off your first year</h2>
          <p className={styles.offerPrice}>
            <span className={styles.offerOld}>{formatPrice(props.offer.renewalMinor)}</span>
            <strong>{formatPrice(props.offer.firstYearMinor)}</strong>
            <span className={styles.offerPer}>for your first year</span>
          </p>
          <p className={styles.panelBody}>
            Then {formatPrice(props.offer.renewalMinor)} a year.
            {props.trialEligible ? ` Still starts with ${props.trialDays} days free.` : ''} Shown once, just for you.
          </p>
        </>
      )}
      {!expired ? (
        <p className={styles.countdown} aria-live="polite">
          Ends in {pad(h)}:{pad(m)}:{pad(s)}
        </p>
      ) : (
        <p className={styles.countdown}>This offer has ended.</p>
      )}
      <button type="button" className={`${styles.cta} ${styles.ctaGold}`} disabled={expired} onClick={props.onAccept}>
        {props.offer.forever ? 'Keep my founding price' : `Claim ${props.offer.percentOff}% off`}
      </button>
      <button type="button" className={styles.ghostLink} onClick={props.onDecline}>
        No thanks
      </button>
    </div>
  );
}

/** Milliseconds left until `expiresAt`, ticking every second; null with no deadline. */
function useCountdown(expiresAt: string | null): number | null {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [expiresAt]);
  return expiresAt ? new Date(expiresAt).getTime() - now : null;
}

/**
 * The founding price, on the plans themselves. The deadline is the server's
 * and real: at zero the price goes back up, and a revisit never restarts it.
 */
function FoundingPanel({ percentOff, leftMs }: { percentOff: number; leftMs: number }) {
  const h = Math.floor(leftMs / 3_600_000);
  const m = Math.floor((leftMs % 3_600_000) / 60_000);
  const sec = Math.floor((leftMs % 60_000) / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <section className={styles.founding} aria-label="Founding member price">
      <span className={styles.foundingArt} aria-hidden>
        <Art name="gift" size={30} />
      </span>
      <span className={styles.foundingText}>
        <strong className={styles.foundingLine}>Founding price: {percentOff}% off, for good</strong>
        <span className={styles.foundingTimer} aria-live="off">
          Ends in {pad(h)}:{pad(m)}:{pad(sec)}
        </span>
      </span>
    </section>
  );
}
