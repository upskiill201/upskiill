import { ConflictException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import type { ProPlan } from '@prisma/client';
import { MesombProvider } from '../payment/providers/mesomb.provider';
import { PrismaService } from '../prisma/prisma.service';
import { isLive } from './founding-offer';
import { ProAccessService } from './pro-access.service';
import { PRO_MESOMB_SENTINEL, ProGrantService } from './pro-grant.service';
import { getDefaultMesombCountry } from '../payment/mesomb-countries';
import { discountedMinor, isProEnabled, PRO_FOUNDING_OFFER } from './pro.config';
import { normalizeCountry, type PricingTier, tierAllowsOffers, tierForCountry, tierPriceMinor } from './pricing-tiers';

/**
 * Prepaid Pro over Mobile Money: a month or a year up front, no trial (a
 * wallet can't be held for a later charge) and no auto-renewal. Settlement
 * is the signed MeSomb webhook (PaymentService routes the TEYRO_PRO
 * reference here); a synchronous SUCCESS grants at once.
 */
@Injectable()
export class ProMesombService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mesomb: MesombProvider,
    private readonly access: ProAccessService,
    private readonly grants: ProGrantService,
  ) {}

  async start(
    userId: string,
    input: { plan: ProPlan; phone: string; service: string; country?: string },
  ) {
    if (!isProEnabled()) {
      throw new ServiceUnavailableException({ code: 'PRO_DISABLED', message: 'Teyro Pro is not available yet.' });
    }
    const current = await this.access.getAccess(userId);
    // Renewing prepaid Pro early is fine (it stacks); paying again on top of
    // a card subscription would charge twice for the same access.
    if (current.isPro && current.provider === 'STRIPE') {
      throw new ConflictException({ code: 'ALREADY_PRO', message: "You're already on Teyro Pro." });
    }

    const quote = await this.quote(userId, input.plan, input.country);
    const { amountUsdMinor, fullMinor, foundingPrice, founding } = quote;

    const result = await this.mesomb.createSubscription({
      userId,
      courseId: PRO_MESOMB_SENTINEL,
      plan: input.plan,
      price: amountUsdMinor / 100,
      phone: input.phone,
      service: input.service,
      country: input.country,
      // Rides in the collect reference so the webhook can mark the offer used.
      ...(foundingPrice
        ? { couponId: founding!.id, couponDiscountUsd: (fullMinor - amountUsdMinor) / 100 }
        : {}),
    });

    if (result.status === 'ACTIVE' && result.subscriptionId) {
      await this.grants.grantMesombPro({
        userId,
        plan: input.plan,
        amountUsdMinor,
        providerReference: result.subscriptionId,
        pricingTier: quote.tier,
        pricingCountry: quote.country,
      });
      if (foundingPrice) await this.grants.redeemFoundingOffer(userId, founding!.id);
      return { status: 'ACTIVE' as const, message: 'Payment confirmed. Welcome to Teyro Pro!' };
    }
    return { status: 'PENDING' as const, message: result.message };
  }

  /**
   * What a Mobile Money payment costs, in US cents: the wallet country's tier
   * price (all Mobile Money countries are T3), less the founding price where
   * the tier has offers. The paywall shows this same number.
   */
  async quote(userId: string | null, plan: ProPlan, walletCountry?: string | null) {
    const country = normalizeCountry(walletCountry) ?? getDefaultMesombCountry().code;
    const tier: PricingTier = tierForCountry(country);
    const fullMinor = tierPriceMinor(tier, plan);
    // The founding price: inside their 24 hours, or a founding member paying
    // again (Mobile Money never renews by itself, so every payment is a renewal).
    const founding =
      userId && tierAllowsOffers(tier)
        ? await this.prisma.proOffer.findUnique({ where: { userId_kind: { userId, kind: PRO_FOUNDING_OFFER.kind } } })
        : null;
    const foundingPrice = !!founding && (founding.status === 'REDEEMED' || isLive(founding));
    const amountUsdMinor = foundingPrice ? discountedMinor(plan, founding.percentOff, tier) : fullMinor;
    return { tier, country, fullMinor, amountUsdMinor, foundingPrice, founding };
  }
}
