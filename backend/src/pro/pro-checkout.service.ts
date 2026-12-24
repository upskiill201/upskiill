import {
  ConflictException,
  ForbiddenException,
  GoneException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import type { ProPlan } from '@prisma/client';
import { Prisma } from '@prisma/client';
import type Stripe from 'stripe' with { 'resolution-mode': 'import' };
import { PrismaService } from '../prisma/prisma.service';
import { resolveReturnUrl } from '../payment/return-url.util';
import { declineMessage } from './decline-messages';
import { type ProAccess, ProAccessService, trialEligibleFor } from './pro-access.service';
import { ProCatalogService } from './pro-catalog.service';
import { ProSubscriptionSyncService } from './pro-subscription-sync.service';
import {
  isProEnabled,
  PRO_ATTEMPTS_PER_DAY,
  PRO_ATTEMPTS_PER_HOUR,
  PRO_TRIAL_DAYS,
  PRO_EXIT_OFFER,
  PRO_FOUNDING_OFFER,
  discountedMinor,
  isFoundingOfferKind,
  offerCoversPlan,
} from './pro.config';
import { asTier, normalizeCountry, type PricingTier, tierAllowsOffers, tierForCountry, tierPriceMinor } from './pricing-tiers';
import { StripeProClient } from './stripe/stripe-pro.client';
import { idOf } from './stripe/stripe-readers';

export interface SubscribeInput {
  plan: ProPlan;
  confirmationTokenId: string;
  attemptId: string;
  /**
   * What the button said. A learner who tapped "Start my free trial" is
   * never charged today: if this card already had a trial elsewhere, we stop
   * and ask (409 TRIAL_ALREADY_USED) instead of silently billing them.
   */
  expectTrial: boolean;
  offerId?: string;
  paywallSessionId?: string;
  moment?: string;
  returnPath?: string;
  /**
   * The price tier the paywall showed (T1 when the client is older than
   * tiers). The card's country decides the tier charged; when the two
   * differ, nothing is charged and the learner is shown the new price.
   */
  tier?: PricingTier;
}

export interface CheckoutResult {
  attemptId: string;
  intentType: 'setup' | 'payment';
  /** succeeded: Pro is on. requires_action: run 3DS. requires_confirmation: confirm the payment client-side. */
  status: 'succeeded' | 'requires_action' | 'requires_confirmation';
  clientSecret?: string;
  trial: boolean;
  trialEndsAt?: string | null;
  amountDueTodayMinor: number;
  /** Set once Pro is on, so the paywall can celebrate without asking again. */
  access?: ProAccess;
}

/** A checkout attempt row, as much of it as finishing one needs. */
type AttemptRow = Prisma.ProCheckoutAttemptGetPayload<object>;

const HOUR_MS = 60 * 60 * 1000;
/** Setup intent states that will not change on their own. */
const SETUP_SETTLED = new Set<string>(['succeeded', 'requires_payment_method', 'canceled']);

/** Refusals where the bank gave no reason: a bank check may change its mind. */
const SOFT_DECLINES = ['generic_decline', 'do_not_honor', 'transaction_not_allowed', 'authentication_required', 'try_again_later'];

/** The card is fine but something isn't settled yet. The paywall asks again by itself. */
function stillSettling(message: string): ConflictException {
  return new ConflictException({ code: 'CARD_CHECK_PENDING', message });
}

/** 402 with the decline code, a safe message and a hint for the paywall's failure screen. */
function paymentFailed(code?: string | null, declineCode?: string | null): HttpException {
  return new HttpException(
    {
      code: 'PAYMENT_FAILED',
      message: declineMessage(code, declineCode),
      declineCode: declineCode ?? code ?? null,
      next: 'RETRY',
    },
    HttpStatus.PAYMENT_REQUIRED,
  );
}

/**
 * Starts and finishes Pro checkouts. The trial is setup-first: the card is
 * verified with a SetupIntent BEFORE any subscription exists, so there is
 * never a trial without a working card, and the card's fingerprint is known
 * before we decide whether this person already had their free trial.
 */
@Injectable()
export class ProCheckoutService {
  private readonly logger = new Logger(ProCheckoutService.name);
  /** Requests being worked on now, by attempt: a resend joins the first one. */
  private readonly running = new Map<string, { userId: string; work: Promise<CheckoutResult> }>();
  /** Trials being started, one at a time per learner (request vs webhook). */
  private readonly starting = new Map<string, Promise<unknown>>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly client: StripeProClient,
    private readonly catalog: ProCatalogService,
    private readonly access: ProAccessService,
    private readonly sync: ProSubscriptionSyncService,
    private readonly events: EventEmitter2,
  ) {}

  /** Can this learner start a free trial at all (ignoring the card)? */
  async trialEligibleForUser(userId: string): Promise<boolean> {
    return trialEligibleFor(this.prisma, userId);
  }

  /**
   * Safe to send twice with the same attemptId: on a dropped connection the
   * paywall resends, and gets the first request's answer, never a second try
   * at the card.
   */
  subscribe(userId: string, input: SubscribeInput): Promise<CheckoutResult> {
    const same = this.running.get(input.attemptId);
    if (same) {
      return same.userId === userId ? same.work : Promise.reject(new ConflictException('Checkout already used.'));
    }
    const work = this.start(userId, input).finally(() => this.running.delete(input.attemptId));
    this.running.set(input.attemptId, { userId, work });
    return work;
  }

  /** The card form just opened: do the slow, card-free steps before they press pay. */
  async prepare(userId: string): Promise<void> {
    if (!isProEnabled() || !this.client.ready) return;
    try {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, fullName: true, isVerified: true, stripeCustomerId: true, deletedAt: true },
      });
      if (!user || user.deletedAt || !user.isVerified) return;
      await Promise.all([this.catalog.priceId('MONTHLY'), this.ensureCustomer(user)]);
    } catch (err) {
      this.logger.warn(`Checkout warm-up for ${userId}: ${(err as Error).message}`);
    }
  }

  private async start(userId: string, input: SubscribeInput): Promise<CheckoutResult> {
    if (!isProEnabled()) {
      throw new ServiceUnavailableException({ code: 'PRO_DISABLED', message: 'Teyro Pro is not available yet.' });
    }
    const stripe = this.client.stripe; // 503 when keys are unsafe/missing

    // Everything that needs only our own database, asked for at once: the
    // server and the database are far apart, so each question in a row costs.
    const now = Date.now();
    const [user, isPro, existing, recent, eligible] = await Promise.all([
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, fullName: true, isVerified: true, stripeCustomerId: true, deletedAt: true },
      }),
      this.access.hasPro(userId),
      this.prisma.proCheckoutAttempt.findUnique({ where: { id: input.attemptId } }),
      this.prisma.proCheckoutAttempt.findMany({
        where: { userId, createdAt: { gte: new Date(now - 24 * HOUR_MS) } },
        select: { id: true, createdAt: true, status: true, lastDeclineCode: true },
      }),
      this.trialEligibleForUser(userId),
    ]);
    if (!user || user.deletedAt) throw new NotFoundException('Account not found');
    if (!user.isVerified) {
      throw new ForbiddenException({ code: 'EMAIL_NOT_VERIFIED', message: 'Verify your email first.' });
    }
    // A resend of a known attempt comes first: if it worked, that's the
    // answer, not "you're already on Pro".
    if (existing) {
      if (existing.userId !== userId) throw new ConflictException('Checkout already used.');
      const known = await this.resume(existing);
      if (known) return known;
    }
    if (isPro) {
      throw new ConflictException({ code: 'ALREADY_PRO', message: "You're already on Teyro Pro." });
    }

    const others = recent.filter((a) => a.id !== input.attemptId);
    const lastHour = others.filter((a) => a.createdAt.getTime() >= now - HOUR_MS);
    if (lastHour.length >= PRO_ATTEMPTS_PER_HOUR || others.length >= PRO_ATTEMPTS_PER_DAY) {
      throw new HttpException(
        { code: 'TOO_MANY_ATTEMPTS', message: 'Too many payment attempts. Please try again later.' },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    // Refused a moment ago with no reason given: ask the bank to check with
    // them this time (3-D Secure) instead of sending the same silent request.
    const askBank = lastHour.some((a) => a.status === 'FAILED' && SOFT_DECLINES.includes(a.lastDeclineCode ?? ''));

    const ctoken = await stripe.confirmationTokens.retrieve(input.confirmationTokenId);
    const fingerprint = ctoken.payment_method_preview?.card?.fingerprint ?? null;

    // The price follows the country of the bank that issued the card, never
    // the connection (a VPN can't buy a cheaper tier). A different tier from
    // the one shown stops here, before anything is created or charged.
    const cardCountry = normalizeCountry(ctoken.payment_method_preview?.card?.country);
    const tier = await this.chargeTier(cardCountry);
    const shownTier = input.tier ?? 'T1';
    if (tier !== shownTier) {
      throw new ConflictException({
        code: 'PRICE_CHANGED',
        message: 'Your card is from another country, so your price is different. Check the new price before you continue.',
        tier,
        prices: { MONTHLY: tierPriceMinor(tier, 'MONTHLY'), YEARLY: tierPriceMinor(tier, 'YEARLY') },
        next: 'CONFIRM_PRICE',
      });
    }

    const [offer, priceId, customerId, cardClaim] = await Promise.all([
      input.offerId ? this.validOffer(userId, input.offerId, input.plan, existing?.createdAt ?? new Date(), tier) : null,
      this.catalog.priceId(input.plan, tier),
      this.ensureCustomer(user),
      input.expectTrial && eligible && fingerprint
        ? this.prisma.proTrialClaim.findUnique({ where: { cardFingerprint: fingerprint } })
        : null,
    ]);
    const couponId = offer ? await this.catalog.couponIdFor(offer.kind) : null;
    const trial = input.expectTrial && eligible && !(cardClaim && cardClaim.userId !== userId);
    if (input.expectTrial && !trial) {
      throw new ConflictException({
        code: 'TRIAL_ALREADY_USED',
        message: 'This account or card has already had a free trial. You can still subscribe.',
        next: 'PAY_NOW',
      });
    }

    const returnUrl =
      resolveReturnUrl(input.returnPath ?? '/pro/welcome') ?? resolveReturnUrl('/pro/welcome');

    // An existing row here means an earlier try stopped before reaching
    // Stripe (a restart mid-request): carry on with it.
    const attempt = existing ?? (await this.prisma.proCheckoutAttempt.create({
      data: {
        id: input.attemptId,
        userId,
        provider: 'STRIPE',
        plan: input.plan,
        offerId: offer?.id ?? null,
        trial,
        intentType: trial ? 'SETUP' : 'PAYMENT',
        paywallSessionId: input.paywallSessionId ?? null,
        moment: input.moment ?? null,
        pricingTier: tier,
        pricingCountry: cardCountry,
      },
    }));

    if (trial) {
      // One PENDING claim per user; the fingerprint is unique across users,
      // so a card that already started someone else's trial can't claim again.
      try {
        await this.prisma.proTrialClaim.upsert({
          where: { userId },
          create: { userId, status: 'PENDING', cardFingerprint: fingerprint, checkoutAttemptId: input.attemptId },
          update: { status: 'PENDING', cardFingerprint: fingerprint, checkoutAttemptId: input.attemptId },
        });
      } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
          // Another account claimed this card's trial a moment ago.
          await this.failAttempt(input.attemptId, userId, null, 'TRIAL_ALREADY_USED');
          throw new ConflictException({
            code: 'TRIAL_ALREADY_USED',
            message: 'This card has already had a free trial. You can still subscribe.',
            next: 'PAY_NOW',
          });
        } else {
          throw err;
        }
      }
    }

    const metadata = {
      teyro_product: 'pro',
      userId,
      attemptId: input.attemptId,
      plan: input.plan,
      offerId: offer?.id ?? '',
      pricingTier: tier,
      pricingCountry: cardCountry ?? '',
    };

    if (trial) {
      const params: Stripe.SetupIntentCreateParams = {
        customer: customerId,
        usage: 'off_session',
        confirm: true,
        confirmation_token: input.confirmationTokenId,
        return_url: returnUrl,
        automatic_payment_methods: { enabled: true },
        // The saved card comes back with the answer: one trip less.
        expand: ['payment_method'],
        metadata,
      };
      let si: Stripe.SetupIntent;
      try {
        si = await stripe.setupIntents.create(
          askBank ? { ...params, payment_method_options: { card: { request_three_d_secure: 'any' } } } : params,
          { idempotencyKey: `pro-si:${input.attemptId}` },
        ).catch((err: { type?: string }) => {
          // Stripe wouldn't take the extra question for this method: send it plain.
          if (!askBank || err?.type !== 'StripeInvalidRequestError') throw err;
          return stripe.setupIntents.create(params, { idempotencyKey: `pro-si:${input.attemptId}:plain` });
        });
      } catch (err) {
        const declined = (err as { setup_intent?: { id?: string } } | null)?.setup_intent?.id;
        this.logDecline(input.attemptId, err);
        await this.failAttempt(input.attemptId, userId, err, null, null, declined);
        throw this.toCheckoutError(err);
      }
      const amountOff = offer?.percentOff;
      const save = this.prisma.proCheckoutAttempt.update({
        where: { id: input.attemptId },
        data: { stripeSetupIntentId: si.id, ...(si.status === 'requires_action' ? { status: 'REQUIRES_ACTION' as const } : {}) },
      });

      if (si.status === 'succeeded') {
        await save;
        await this.startTrial(attempt, si);
        return this.done(input.attemptId, 'setup', true, input.plan, userId, amountOff, tier);
      }
      await save;
      if (si.status === 'requires_action') {
        return {
          ...this.result(input.attemptId, 'setup', 'requires_action', true, input.plan, amountOff, tier),
          clientSecret: si.client_secret ?? undefined,
        };
      }
      // Not a refusal: the bank is still deciding. finalize() picks it up.
      if (si.status === 'processing') throw stillSettling('Your bank is still checking your card.');
      const e = si.last_setup_error;
      await this.failAttempt(input.attemptId, userId, null, e?.code, e?.decline_code);
      throw paymentFailed(e?.code, e?.decline_code);
    }

    // Pay now: subscription is created incomplete; its first invoice is paid
    // by confirming the invoice's payment client-side with the same token.
    const stale = await this.prisma.proSubscription.findMany({
      where: { userId, status: 'INCOMPLETE', stripeSubscriptionId: { not: null } },
      select: { stripeSubscriptionId: true },
    });
    for (const s of stale) {
      await stripe.subscriptions.cancel(s.stripeSubscriptionId!).catch(() => undefined);
    }

    let sub: Stripe.Subscription;
    try {
      sub = await stripe.subscriptions.create(
        {
          customer: customerId,
          items: [{ price: priceId }],
          payment_behavior: 'default_incomplete',
          payment_settings: { save_default_payment_method: 'on_subscription' },
          discounts: couponId ? [{ coupon: couponId }] : undefined,
          metadata,
          expand: ['latest_invoice.confirmation_secret'],
        },
        { idempotencyKey: `pro-sub:${input.attemptId}` },
      );
    } catch (err) {
      await this.failAttempt(input.attemptId, userId, err);
      throw this.toCheckoutError(err);
    }
    await this.prisma.proCheckoutAttempt.update({
      where: { id: input.attemptId },
      data: { stripeSubscriptionId: sub.id },
    });
    await this.sync.applySubscription(sub);

    const invoice = sub.latest_invoice as Stripe.Invoice | null;
    const secret = invoice?.confirmation_secret?.client_secret;
    if (!secret) {
      throw new ServiceUnavailableException('Could not start the payment. Please try again.');
    }
    return {
      ...this.result(input.attemptId, 'payment', 'requires_confirmation', false, input.plan, offer?.percentOff, tier),
      clientSecret: secret,
      amountDueTodayMinor: invoice?.amount_due ?? tierPriceMinor(tier, input.plan),
    };
  }

  /**
   * Called by the client after 3DS / payment confirmation, and by the
   * setup_intent.succeeded webhook as a backstop. Idempotent.
   */
  async finalize(userId: string | null, attemptId: string) {
    const attempt = await this.prisma.proCheckoutAttempt.findUnique({ where: { id: attemptId } });
    if (!attempt || (userId && attempt.userId !== userId)) throw new NotFoundException('Checkout not found');
    const stripe = this.client.stripe;

    if (attempt.trial && attempt.stripeSetupIntentId) {
      // Right after a bank check (3-D Secure) Stripe can still report the
      // card setup as processing for a moment. Before 2026-12-14 that fell
      // through to "success" with no subscription made: a learner saw the
      // trial start screen and HQ had no trial. Wait briefly for it to settle.
      let si = await stripe.setupIntents.retrieve(attempt.stripeSetupIntentId);
      for (let i = 0; i < 6 && !SETUP_SETTLED.has(si.status); i++) {
        await new Promise((r) => setTimeout(r, 1000));
        si = await stripe.setupIntents.retrieve(attempt.stripeSetupIntentId);
      }
      if (si.status === 'succeeded') {
        await this.startTrial(attempt, si);
      } else if (si.status === 'requires_payment_method' || si.status === 'canceled') {
        const e = si.last_setup_error;
        await this.failAttempt(attempt.id, attempt.userId, null, e?.code, e?.decline_code);
        throw paymentFailed(e?.code, e?.decline_code);
      } else {
        // Never report success without a subscription. The setup_intent
        // webhook (or the learner trying again) finishes it once it settles.
        throw stillSettling("Your bank hasn't finished checking your card yet. Wait a moment, then try again.");
      }
    } else if (attempt.stripeSubscriptionId) {
      // Stripe turns the plan on a moment after the money clears. Answering
      // before that told people nothing was charged when it was.
      let sub = await stripe.subscriptions.retrieve(attempt.stripeSubscriptionId);
      for (let i = 0; i < 6 && sub.status === 'incomplete'; i++) {
        await new Promise((r) => setTimeout(r, 700));
        sub = await stripe.subscriptions.retrieve(attempt.stripeSubscriptionId);
      }
      await this.sync.applySubscription(sub, { markPaid: sub.status === 'active' });
      if (sub.status === 'active' || sub.status === 'trialing') {
        await this.markSucceeded(attempt.id, sub.id, attempt.offerId);
        await this.endReplaced(attempt.userId, sub.id);
      } else if (sub.status === 'incomplete') {
        throw stillSettling("Your payment hasn't been confirmed yet. Wait a moment, then try again.");
      }
    }
    return this.access.getAccess(attempt.userId);
  }

  /**
   * Backstop for trials whose card check finished after the learner's screen
   * gave up (closed tab, slow bank, a missed webhook). A succeeded card setup
   * with no subscription is a learner who said yes to the trial and doesn't
   * have it: start it. Only the last 48 hours, so nobody is surprised by an
   * old attempt. Run by ProMaintenanceService every 15 minutes.
   */
  async reconcilePendingTrials(now: Date = new Date()): Promise<number> {
    const pending = await this.prisma.proCheckoutAttempt.findMany({
      where: {
        trial: true,
        provider: 'STRIPE',
        stripeSetupIntentId: { not: null },
        stripeSubscriptionId: null,
        status: { in: ['CREATED', 'REQUIRES_ACTION', 'ABANDONED'] },
        createdAt: { gte: new Date(now.getTime() - 48 * 60 * 60 * 1000), lt: new Date(now.getTime() - 60 * 1000) },
      },
      orderBy: { createdAt: 'asc' },
      take: 25,
    });
    let started = 0;
    for (const a of pending) {
      try {
        // Already on Pro some other way (a later attempt worked): leave it.
        if ((await this.access.getAccess(a.userId)).isPro) continue;
        const si = await this.client.stripe.setupIntents.retrieve(a.stripeSetupIntentId!);
        if (si.status !== 'succeeded') continue;
        await this.startTrial(a, si);
        started++;
      } catch (err) {
        this.logger.warn(`Trial backstop ${a.id}: ${(err as Error).message}`);
      }
    }
    return started;
  }

  /**
   * Re-entering a known attempt (double tap, refresh, a resend after the
   * connection dropped): report where it stands. Null when it never reached
   * Stripe, so it can carry on.
   */
  private async resume(attempt: AttemptRow): Promise<CheckoutResult | null> {
    const kind = attempt.trial ? 'setup' : 'payment';
    const tier = asTier(attempt.pricingTier);
    if (attempt.status === 'SUCCEEDED') return this.done(attempt.id, kind, attempt.trial, attempt.plan, attempt.userId, undefined, tier);
    if (attempt.status === 'FAILED') {
      if (attempt.lastErrorCode === 'TRIAL_ALREADY_USED') throw this.trialUsed();
      throw paymentFailed(attempt.lastErrorCode, attempt.lastDeclineCode);
    }
    if (attempt.trial && attempt.stripeSetupIntentId) {
      const si = await this.client.stripe.setupIntents.retrieve(attempt.stripeSetupIntentId);
      if (si.status === 'succeeded') {
        await this.startTrial(attempt, si);
        return this.done(attempt.id, kind, true, attempt.plan, attempt.userId, undefined, tier);
      }
      if (si.status === 'requires_action') {
        return {
          ...this.result(attempt.id, kind, 'requires_action', true, attempt.plan, undefined, tier),
          clientSecret: si.client_secret ?? undefined,
        };
      }
      if (si.status === 'processing') throw stillSettling('Your bank is still checking your card.');
      const e = si.last_setup_error;
      await this.failAttempt(attempt.id, attempt.userId, null, e?.code, e?.decline_code);
      throw paymentFailed(e?.code, e?.decline_code);
    }
    if (attempt.stripeSubscriptionId) {
      const sub = await this.client.stripe.subscriptions.retrieve(attempt.stripeSubscriptionId, {
        expand: ['latest_invoice.confirmation_secret'],
      });
      if (sub.status === 'active') {
        await this.finalize(attempt.userId, attempt.id);
        return this.done(attempt.id, kind, false, attempt.plan, attempt.userId, undefined, tier);
      }
      const invoice = sub.latest_invoice as Stripe.Invoice | null;
      const secret = invoice?.confirmation_secret?.client_secret;
      if (sub.status === 'incomplete' && secret) {
        return {
          ...this.result(attempt.id, kind, 'requires_confirmation', false, attempt.plan, undefined, tier),
          clientSecret: secret,
          amountDueTodayMinor: invoice?.amount_due ?? tierPriceMinor(tier, attempt.plan),
        };
      }
    }
    if (attempt.status === 'CREATED' && !attempt.stripeSubscriptionId) return null;
    throw new ConflictException({ code: 'ATTEMPT_USED', message: 'Please start the payment again.' });
  }

  private trialUsed(): ConflictException {
    return new ConflictException({
      code: 'TRIAL_ALREADY_USED',
      message: 'This card has already had a free trial. You can still subscribe.',
      next: 'PAY_NOW',
    });
  }

  /**
   * Starts the trial for a card that passed. The learner's request, their
   * finalize call and Stripe's webhook can all arrive within the same second,
   * so they take turns: the first makes the subscription, the rest see it.
   */
  private async startTrial(attempt: AttemptRow, si: Stripe.SetupIntent): Promise<void> {
    const before = this.starting.get(attempt.userId) ?? Promise.resolve();
    const mine = before.catch(() => undefined).then(() => this.startTrialSubscription(attempt.id, si));
    const tail = mine.catch(() => undefined).finally(() => {
      if (this.starting.get(attempt.userId) === tail) this.starting.delete(attempt.userId);
    });
    this.starting.set(attempt.userId, tail);
    try {
      await mine;
    } catch (err) {
      if (err instanceof HttpException) throw err;
      // Another server (a deploy overlaps two) may have finished it.
      const fresh = await this.prisma.proCheckoutAttempt.findUnique({ where: { id: attempt.id } }).catch(() => null);
      if (fresh?.status === 'SUCCEEDED') return;
      // The card passed, so this is our hiccup and never a refusal. The
      // paywall asks again; the webhook and the 15-minute check back it up.
      this.logger.error(`Trial start ${attempt.id} failed after the card passed`, err as Error);
      throw stillSettling('Your card is fine. Your trial is still starting. Give it a moment.');
    }
  }

  private async startTrialSubscription(attemptId: string, si: Stripe.SetupIntent) {
    const attempt = await this.prisma.proCheckoutAttempt.findUniqueOrThrow({ where: { id: attemptId } });
    if (attempt.status === 'SUCCEEDED' && attempt.stripeSubscriptionId) return;
    const stripe = this.client.stripe;
    const customerId = idOf(si.customer);
    const pmId = idOf(si.payment_method);
    if (!customerId || !pmId) throw new ServiceUnavailableException('Card setup incomplete.');

    // The card's real fingerprint (wallets can hide it on the token).
    const saved = si.payment_method;
    const pm = saved && typeof saved === 'object' ? saved : await stripe.paymentMethods.retrieve(pmId);
    const fingerprint = pm.card?.fingerprint ?? null;
    const [other, own] = await Promise.all([
      fingerprint ? this.prisma.proTrialClaim.findUnique({ where: { cardFingerprint: fingerprint } }) : null,
      this.prisma.proTrialClaim.findUnique({ where: { userId: attempt.userId } }),
    ]);
    if (other && other.userId !== attempt.userId) {
      await this.failAttempt(attemptId, attempt.userId, null, 'TRIAL_ALREADY_USED');
      throw this.trialUsed();
    }
    if (own?.status === 'CLAIMED' && own.checkoutAttemptId !== attemptId) {
      // Two tabs, two cards: one of them already started the trial.
      await this.prisma.proCheckoutAttempt.update({ where: { id: attemptId }, data: { status: 'ABANDONED' } });
      return;
    }

    // The tier decided (and shown) when they pressed pay.
    const tier = asTier(attempt.pricingTier);
    const priceId = await this.catalog.priceId(attempt.plan, tier);
    // Judged at the moment they pressed pay: a bank check that finishes after
    // the countdown hit zero must not lose the price they were shown.
    const offer = attempt.offerId
      ? await this.validOffer(attempt.userId, attempt.offerId, attempt.plan, attempt.createdAt, tier)
      : null;
    const couponId = offer ? await this.catalog.couponIdFor(offer.kind) : null;

    const params: Stripe.SubscriptionCreateParams = {
      customer: customerId,
      items: [{ price: priceId }],
      trial_period_days: PRO_TRIAL_DAYS,
      default_payment_method: pmId,
      trial_settings: { end_behavior: { missing_payment_method: 'cancel' } },
      discounts: couponId ? [{ coupon: couponId }] : undefined,
      metadata: {
        teyro_product: 'pro',
        userId: attempt.userId,
        attemptId,
        plan: attempt.plan,
        offerId: attempt.offerId ?? '',
        pricingTier: tier,
        pricingCountry: attempt.pricingCountry ?? '',
      },
    };
    // The plan carries its own card, so the customer's default can be saved
    // alongside instead of first.
    const [sub] = await Promise.all([
      this.createOnce(customerId, attemptId, params),
      stripe.customers
        .update(customerId, { invoice_settings: { default_payment_method: pmId } })
        .catch((err: Error) => this.logger.warn(`Default card for ${customerId}: ${err.message}`)),
    ]);

    const claim = {
      status: 'CLAIMED' as const,
      cardFingerprint: fingerprint,
      stripeSubscriptionId: sub.id,
      checkoutAttemptId: attemptId,
      claimedAt: new Date(),
    };
    await Promise.all([
      this.sync.applySubscription(sub),
      // Upsert: housekeeping may have released a claim that waited too long.
      this.prisma.proTrialClaim.upsert({
        where: { userId: attempt.userId },
        create: { userId: attempt.userId, ...claim },
        update: claim,
      }),
    ]);
    // Announced once, whoever got here first.
    if (!(await this.markSucceeded(attemptId, sub.id, attempt.offerId))) return;

    const dueAfterTrial = offer
      ? discountedMinor(attempt.plan, offer.percentOff, tier)
      : tierPriceMinor(tier, attempt.plan);
    this.events.emit('pro.trial_started', {
      userId: attempt.userId,
      plan: attempt.plan,
      trialEnd: sub.trial_end ? new Date(sub.trial_end * 1000) : null,
      amountAfterTrialMinor: dueAfterTrial,
    });
  }

  /**
   * One subscription per attempt, even when Stripe answers with an error.
   * Stripe replays a saved error for the same key for a day, so a retry first
   * looks for the subscription and only then asks under a second key.
   */
  private async createOnce(
    customerId: string,
    attemptId: string,
    params: Stripe.SubscriptionCreateParams,
  ): Promise<Stripe.Subscription> {
    const stripe = this.client.stripe;
    try {
      return await stripe.subscriptions.create(params, { idempotencyKey: `pro-sub:${attemptId}` });
    } catch (err) {
      const type = (err as { type?: string } | null)?.type;
      if (type !== 'StripeAPIError' && type !== 'StripeConnectionError' && type !== 'StripeIdempotencyError') throw err;
      await new Promise((r) => setTimeout(r, 800));
      const list = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 20 });
      const made = list.data.find((x) => x.metadata?.attemptId === attemptId);
      if (made) return made;
      return stripe.subscriptions.create(params, { idempotencyKey: `pro-sub:${attemptId}:2` });
    }
  }

  /**
   * They paid for a new plan while an older one was still failing. Stripe
   * keeps retrying the old one, so without this they could pay twice.
   */
  private async endReplaced(userId: string, keepSubscriptionId: string): Promise<void> {
    const old = await this.prisma.proSubscription.findMany({
      where: { userId, provider: 'STRIPE', status: 'PAST_DUE', stripeSubscriptionId: { not: null } },
      select: { stripeSubscriptionId: true },
    });
    for (const { stripeSubscriptionId: id } of old) {
      if (!id || id === keepSubscriptionId) continue;
      try {
        await this.client.stripe.subscriptions.cancel(id, { prorate: false });
        await this.sync.syncSubscription(id);
      } catch (err) {
        this.logger.error(`Could not end replaced subscription ${id}`, err as Error);
      }
    }
  }

  /**
   * After "Update card" for a failed payment. The plan keeps using its own
   * old card until told otherwise, and Stripe may wait days to try again: use
   * the new card and pay the waiting invoice now. Nothing happens when no
   * payment is overdue.
   */
  async retryOverdue(userId: string): Promise<{ paid: boolean }> {
    const stripe = this.client.stripe;
    const row = await this.prisma.proSubscription.findFirst({
      where: { userId, provider: 'STRIPE', status: 'PAST_DUE', stripeSubscriptionId: { not: null } },
      orderBy: { createdAt: 'desc' },
    });
    if (!row?.stripeSubscriptionId || !row.stripeCustomerId) return { paid: await this.access.hasPro(userId) };

    const [customer, sub] = await Promise.all([
      stripe.customers.retrieve(row.stripeCustomerId),
      stripe.subscriptions.retrieve(row.stripeSubscriptionId, { expand: ['latest_invoice'] }),
    ]);
    const card = customer.deleted ? null : idOf(customer.invoice_settings?.default_payment_method);
    const invoice = sub.latest_invoice as Stripe.Invoice | null;
    if (card && card !== idOf(sub.default_payment_method)) {
      await stripe.subscriptions.update(sub.id, { default_payment_method: card });
    }
    if (sub.status === 'past_due' && invoice?.id && invoice.status === 'open') {
      try {
        // Stripe never pays one invoice twice, so a double tap is harmless.
        await stripe.invoices.pay(invoice.id, card ? { payment_method: card } : {});
      } catch (err) {
        const se = err as { type?: string; code?: string; decline_code?: string };
        await this.sync.syncSubscription(sub.id);
        if (se.type === 'StripeCardError') throw paymentFailed(se.code, se.decline_code);
        if (!(await this.access.hasPro(userId))) throw this.toCheckoutError(err);
      }
    }
    const fresh = await stripe.subscriptions.retrieve(sub.id);
    await this.sync.applySubscription(fresh, { markPaid: fresh.status === 'active' });
    return { paid: await this.access.hasPro(userId) };
  }

  /** What the bank really said, for us only: the learner gets a safe message. */
  private logDecline(attemptId: string, err: unknown): void {
    const e = err as Record<string, unknown> | null;
    if (e?.type !== 'StripeCardError') return;
    this.logger.warn(
      `Card refused ${attemptId}: code=${e.code} decline=${e.decline_code} network=${e.network_decline_code ?? '-'} advice=${e.advice_code ?? '-'}`,
    );
  }

  /** True for the caller that finished it, false when it already was. */
  private async markSucceeded(attemptId: string, subscriptionId: string, offerId: string | null): Promise<boolean> {
    const { count } = await this.prisma.proCheckoutAttempt.updateMany({
      where: { id: attemptId, status: { not: 'SUCCEEDED' } },
      data: { status: 'SUCCEEDED', stripeSubscriptionId: subscriptionId },
    });
    if (offerId) {
      await this.prisma.proOffer.updateMany({
        where: { id: offerId, status: 'OFFERED' },
        data: { status: 'REDEEMED', redeemedAt: new Date(), stripeSubscriptionId: subscriptionId },
      });
    }
    return count > 0;
  }

  /**
   * An offer still good for this plan. `at` is when the learner pressed pay
   * (the attempt's creation) for steps that finish later, like a bank check.
   */
  private async validOffer(
    userId: string,
    offerId: string,
    plan: ProPlan,
    at: Date = new Date(),
    tier: PricingTier = 'T1',
  ) {
    const offer = await this.prisma.proOffer.findUnique({ where: { id: offerId } });
    const cap = offer && isFoundingOfferKind(offer.kind) ? PRO_FOUNDING_OFFER.percentOff : PRO_EXIT_OFFER.percentOff;
    if (
      !offer ||
      offer.userId !== userId ||
      offer.status !== 'OFFERED' ||
      offer.expiresAt <= at ||
      !offerCoversPlan(offer, plan) ||
      offer.percentOff > cap ||
      // No offers in T3: its price is already the floor.
      !tierAllowsOffers(tier)
    ) {
      throw new GoneException({ code: 'OFFER_EXPIRED', message: 'This offer has ended.' });
    }
    return offer;
  }

  /**
   * The tier a card pays: its issuing country's tier, or T1 when the card has
   * no country or that tier's Stripe prices aren't set up yet (the paywall
   * shows T1 then too, so the two always agree).
   */
  private async chargeTier(cardCountry: string | null): Promise<PricingTier> {
    const tier = tierForCountry(cardCountry);
    return (await this.catalog.tierReady(tier)) ? tier : 'T1';
  }

  /** The user's Stripe customer, created once and stored. Never searched by email. */
  private async ensureCustomer(user: {
    id: string;
    email: string;
    fullName: string;
    stripeCustomerId: string | null;
  }): Promise<string> {
    if (user.stripeCustomerId) return user.stripeCustomerId;
    const customer = await this.client.stripe.customers.create(
      { email: user.email, name: user.fullName, metadata: { userId: user.id, teyro_product: 'pro' } },
      { idempotencyKey: `pro-cus:${user.id}` },
    );
    const updated = await this.prisma.user.updateMany({
      where: { id: user.id, stripeCustomerId: null },
      data: { stripeCustomerId: customer.id },
    });
    if (updated.count === 0) {
      // A concurrent request stored one first; use theirs.
      const fresh = await this.prisma.user.findUnique({ where: { id: user.id }, select: { stripeCustomerId: true } });
      return fresh!.stripeCustomerId!;
    }
    return customer.id;
  }

  private async failAttempt(
    attemptId: string,
    userId: string,
    err: unknown,
    code?: string | null,
    declineCode?: string | null,
    setupIntentId?: string,
  ) {
    const se = err as { code?: string; decline_code?: string } | null;
    const errorCode = code ?? se?.code ?? 'unknown';
    const decline = declineCode ?? se?.decline_code ?? null;
    await this.prisma.proCheckoutAttempt
      .update({ where: { id: attemptId }, data: { status: 'FAILED', lastErrorCode: errorCode, lastDeclineCode: decline, ...(setupIntentId ? { stripeSetupIntentId: setupIntentId } : {}) } })
      .catch(() => undefined);
    // A failed card never keeps the trial reserved.
    await this.prisma.proTrialClaim
      .deleteMany({ where: { userId, status: 'PENDING', checkoutAttemptId: attemptId } })
      .catch(() => undefined);
    this.events.emit('pro.checkout_failed', { userId, attemptId, code: errorCode, declineCode: decline });
  }

  private toCheckoutError(err: unknown): HttpException {
    const se = err as { type?: string; code?: string; decline_code?: string } | null;
    if (se?.type === 'StripeCardError') {
      return paymentFailed(se.code, se.decline_code);
    }
    if (err instanceof HttpException) return err;
    this.logger.error('Pro checkout error', err as Error);
    return new ServiceUnavailableException({
      code: 'PRO_CHECKOUT_ERROR',
      message: 'Something went wrong starting your payment. No money was taken. Please try again.',
    });
  }

  /** A finished checkout, with the access it gave. */
  private async done(
    attemptId: string,
    intentType: 'setup' | 'payment',
    trial: boolean,
    plan: ProPlan,
    userId: string,
    percentOff?: number,
    tier: PricingTier = 'T1',
  ): Promise<CheckoutResult> {
    return {
      ...this.result(attemptId, intentType, 'succeeded', trial, plan, percentOff, tier),
      access: await this.access.getAccess(userId),
    };
  }

  private result(
    attemptId: string,
    intentType: 'setup' | 'payment',
    status: CheckoutResult['status'],
    trial: boolean,
    plan: ProPlan,
    percentOff?: number,
    tier: PricingTier = 'T1',
  ): CheckoutResult {
    const full = tierPriceMinor(tier, plan);
    const discounted = percentOff ? Math.round(full * (1 - percentOff / 100)) : full;
    return {
      attemptId,
      intentType,
      status,
      trial,
      trialEndsAt: trial ? new Date(Date.now() + PRO_TRIAL_DAYS * 24 * HOUR_MS).toISOString() : null,
      amountDueTodayMinor: trial ? 0 : discounted,
    };
  }
}
