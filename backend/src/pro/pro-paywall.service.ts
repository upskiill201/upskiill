import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import type { ExitSurveyReason, Prisma, ProOffer, ProPlan } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { activeExitOffer, getOrCreateExitOffer } from './exit-offer';
import { activeFoundingOffer, getOrCreateFoundingOffer } from './founding-offer';
import { discountedMinor, isFoundingOfferKind } from './pro.config';
import { type PricingTier, tierAllowsOffers, tierPriceMinor } from './pricing-tiers';

const HOUR_MS = 60 * 60 * 1000;

export interface PaywallEventInput {
  sessionId: string;
  moment: string;
  type: string;
  plan?: string;
  offerId?: string;
  attemptId?: string;
  variant?: string;
  errorCode?: string;
  declineCode?: string;
  meta?: Record<string, unknown>;
  clientTs?: string;
}

export type ExitRoute = 'DISCOUNT_OFFER' | 'MONTHLY_PLAN' | 'PROOF' | 'LET_IN' | 'REMINDER' | 'THANKS';

export interface OfferView {
  id: string;
  /** FOUNDING: any plan, for as long as they stay. EXIT: yearly, first year only. */
  kind: 'FOUNDING' | 'EXIT';
  plan: ProPlan;
  /** Plans the discount applies to. */
  plans: ProPlan[];
  percentOff: number;
  /** True when the discount stays on every renewal. */
  forever: boolean;
  firstYearMinor: number;
  renewalMinor: number;
  /** Full and discounted price for each plan the offer covers. */
  prices: Partial<Record<ProPlan, { fullMinor: number; offerMinor: number }>>;
  expiresAt: Date;
}

/** The offer as the paywall shows it, priced in the learner's tier. */
export function offerView(offer: ProOffer, tier: PricingTier = 'T1'): OfferView {
  const founding = isFoundingOfferKind(offer.kind);
  const plans: ProPlan[] = founding ? ['YEARLY', 'MONTHLY'] : [offer.plan];
  const prices: OfferView['prices'] = {};
  for (const p of plans) {
    prices[p] = { fullMinor: tierPriceMinor(tier, p), offerMinor: discountedMinor(p, offer.percentOff, tier) };
  }
  const discounted = discountedMinor(offer.plan, offer.percentOff, tier);
  return {
    id: offer.id,
    kind: founding ? 'FOUNDING' : 'EXIT',
    plan: offer.plan,
    plans,
    percentOff: offer.percentOff,
    forever: founding,
    firstYearMinor: discounted,
    renewalMinor: founding ? discounted : tierPriceMinor(tier, offer.plan),
    prices,
    expiresAt: offer.expiresAt,
  };
}

/**
 * Pure: where each exit-survey answer goes (the playbook's "ask why, then
 * answer it"). The discount is saved for "too expensive" and only once, so
 * closing the paywall never teaches people that X means a coupon.
 */
export function routeExitReason(reason: ExitSurveyReason, discountAvailable: boolean): ExitRoute {
  switch (reason) {
    case 'TOO_EXPENSIVE':
      return discountAvailable ? 'DISCOUNT_OFFER' : 'MONTHLY_PLAN';
    case 'NOT_SURE':
      return 'PROOF';
    case 'JUST_LOOKING':
      return 'LET_IN';
    case 'DECIDE_LATER':
      return 'REMINDER';
    default:
      return 'THANKS';
  }
}

@Injectable()
export class ProPaywallService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly events: EventEmitter2,
  ) {}

  /**
   * The learner's live offer: the founding price first, else an exit offer.
   * None in T3, whose price is already the floor.
   */
  async activeOffer(userId: string, tier: PricingTier = 'T1'): Promise<ProOffer | null> {
    if (!tierAllowsOffers(tier)) return null;
    return (await activeFoundingOffer(this.prisma, userId)) ?? activeExitOffer(this.prisma, userId);
  }

  /**
   * Starts the learner's 24-hour founding window, called only when the
   * paywall is about to show them the founding price. Once ever.
   */
  async startFoundingOffer(userId: string, tier: PricingTier = 'T1'): Promise<ProOffer | null> {
    if (!tierAllowsOffers(tier)) return null;
    const { offer, created } = await getOrCreateFoundingOffer(this.prisma, userId);
    if (offer && created) this.events.emit('pro.founding_offer_shown', { userId, offerId: offer.id });
    return offer;
  }

  /**
   * Creates the once-ever first-year offer. Returns the existing one if it's
   * still live, and null if it was ever used or allowed to expire.
   */
  async getOrCreateExitOffer(userId: string, tier: PricingTier = 'T1'): Promise<ProOffer | null> {
    const { offer, created } = await getOrCreateExitOffer(this.prisma, userId, tier);
    if (offer && created) this.events.emit('pro.offer_shown', { userId, offerId: offer.id });
    return offer;
  }

  async recordEvents(
    who: { userId: string | null; anonymousId: string | null },
    events: PaywallEventInput[],
    context: { country?: string | null; tier?: PricingTier } = {},
  ): Promise<{ ok: true; next?: Record<string, unknown> }> {
    const tier = context.tier ?? 'T1';
    await this.prisma.paywallEvent.createMany({
      data: events.map((e) => ({
        userId: who.userId,
        anonymousId: who.anonymousId,
        sessionId: e.sessionId,
        moment: e.moment,
        type: e.type,
        plan: e.plan ?? null,
        offerId: e.offerId ?? null,
        attemptId: e.attemptId ?? null,
        variant: e.variant ?? null,
        errorCode: e.errorCode ?? null,
        declineCode: e.declineCode ?? null,
        meta: (e.meta ?? undefined) as Prisma.InputJsonValue | undefined,
        clientTs: e.clientTs ? new Date(e.clientTs) : null,
        country: context.country ?? null,
      })),
    });

    // A single close/back-out tells the paywall what to show next.
    if (events.length !== 1 || !who.userId) return { ok: true };
    const [e] = events;

    if (e.type === 'CLOSE') {
      const answered = await this.prisma.exitSurveyResponse.findUnique({ where: { sessionId: e.sessionId } });
      return { ok: true, next: answered ? { type: 'LEAVE' } : { type: 'EXIT_SURVEY' } };
    }

    // Backing out of the sheet, with or without having pressed pay.
    if (e.type === 'SHEET_CLOSE') {
      return { ok: true, next: await this.checkoutRecovery(who.userId, e.attemptId, e.plan, tier) };
    }
    return { ok: true };
  }

  /**
   * Moment 4: they opened the payment sheet and backed out. Same plan first,
   * a smaller plan as the alternative, and (once ever, yearly only) the real
   * first-year discount.
   */
  private async checkoutRecovery(userId: string, attemptId: string | undefined, plan: string | undefined, tier: PricingTier) {
    const attempt = attemptId
      ? await this.prisma.proCheckoutAttempt.findUnique({ where: { id: attemptId } })
      : null;
    if (attempt && attempt.userId === userId && ['CREATED', 'REQUIRES_ACTION'].includes(attempt.status)) {
      await this.prisma.proCheckoutAttempt.update({
        where: { id: attemptId },
        data: { status: 'ABANDONED' },
      });
      this.events.emit('pro.checkout_abandoned', { userId, attemptId, plan: attempt.plan });
    }
    const chosen = (attempt?.plan ?? (plan === 'MONTHLY' ? 'MONTHLY' : 'YEARLY')) as ProPlan;
    // A live founding price covers both plans; otherwise the exit offer (yearly only).
    const offer = !tierAllowsOffers(tier)
      ? null
      : ((await activeFoundingOffer(this.prisma, userId)) ??
        (chosen === 'YEARLY' ? await this.getOrCreateExitOffer(userId, tier) : null));
    return {
      type: 'RECOVERY',
      plan: chosen,
      smallerPlan: chosen === 'YEARLY' ? 'MONTHLY' : null,
      offer: offer ? offerView(offer, tier) : null,
    };
  }

  async exitSurvey(
    userId: string,
    input: { sessionId: string; reason: ExitSurveyReason; freeText?: string; plan?: string; moment?: string },
    tier: PricingTier = 'T1',
  ) {
    const existing = await this.prisma.exitSurveyResponse.findUnique({ where: { sessionId: input.sessionId } });
    if (existing && existing.userId === userId) {
      const offer = existing.offerId ? await this.activeOffer(userId, tier) : null;
      return {
        route: existing.route as ExitRoute,
        offer: offer ? offerView(offer, tier) : null,
        remindAt: existing.remindAt,
      };
    }

    // "Too expensive" while the founding window runs: show that price again
    // rather than stacking a second discount on top of it.
    // No discount in T3: its price is already the floor.
    const offer =
      input.reason === 'TOO_EXPENSIVE' && tierAllowsOffers(tier)
        ? ((await activeFoundingOffer(this.prisma, userId)) ?? (await this.getOrCreateExitOffer(userId, tier)))
        : null;
    const route = routeExitReason(input.reason, !!offer);
    const remindAt = route === 'REMINDER' ? new Date(Date.now() + 24 * HOUR_MS) : null;

    await this.prisma.exitSurveyResponse.create({
      data: {
        userId,
        sessionId: input.sessionId,
        reason: input.reason,
        // Free text only for "something else"; nothing else needs it stored.
        freeText: input.reason === 'OTHER' ? input.freeText?.slice(0, 500) || null : null,
        route,
        offerId: route === 'DISCOUNT_OFFER' ? offer?.id ?? null : null,
        moment: input.moment ?? null,
        plan: input.plan ?? null,
        remindAt,
      },
    });
    if (remindAt) this.events.emit('pro.remind_later', { userId, remindAt });

    return {
      route,
      offer: route === 'DISCOUNT_OFFER' && offer ? offerView(offer, tier) : null,
      remindAt,
      proof: route === 'PROOF' ? await this.proof() : null,
    };
  }

  /**
   * "Not sure it works for me": real numbers only, and only once they're
   * big enough to mean something. Below the threshold the paywall shows the
   * learner's own progress instead.
   */
  async proof(): Promise<{ lessonsCompletedThisWeek: number | null; learnersThisWeek: number | null }> {
    const since = new Date(Date.now() - 7 * 24 * HOUR_MS);
    const [lessons, learners] = await Promise.all([
      this.prisma.userLessonProgress.count({ where: { status: 'completed', completedAt: { gte: since } } }),
      this.prisma.userLessonProgress
        .groupBy({ by: ['userId'], where: { status: 'completed', completedAt: { gte: since } } })
        .then((rows) => rows.length),
    ]);
    return {
      lessonsCompletedThisWeek: lessons >= 500 ? lessons : null,
      learnersThisWeek: learners >= 100 ? learners : null,
    };
  }
}
