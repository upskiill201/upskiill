import { ConflictException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import type { ProPlan } from '@prisma/client';
import { MesombProvider } from '../payment/providers/mesomb.provider';
import { PrismaService } from '../prisma/prisma.service';
import { isLive } from './founding-offer';
import { ProAccessService } from './pro-access.service';
import { PRO_MESOMB_SENTINEL, ProGrantService } from './pro-grant.service';
import { discountedMinor, isProEnabled, PRO_FOUNDING_OFFER, PRO_PRICES_MINOR } from './pro.config';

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

    // The founding price: inside their 24 hours, or a founding member paying
    // again (Mobile Money never renews by itself, so every payment is a renewal).
    const founding = await this.prisma.proOffer.findUnique({
      where: { userId_kind: { userId, kind: PRO_FOUNDING_OFFER.kind } },
    });
    const foundingPrice = !!founding && (founding.status === 'REDEEMED' || isLive(founding));
    const amountUsdMinor = foundingPrice
      ? discountedMinor(input.plan, founding.percentOff)
      : PRO_PRICES_MINOR[input.plan];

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
        ? { couponId: founding.id, couponDiscountUsd: (PRO_PRICES_MINOR[input.plan] - amountUsdMinor) / 100 }
        : {}),
    });

    if (result.status === 'ACTIVE' && result.subscriptionId) {
      await this.grants.grantMesombPro({
        userId,
        plan: input.plan,
        amountUsdMinor,
        providerReference: result.subscriptionId,
      });
      if (foundingPrice) await this.grants.redeemFoundingOffer(userId, founding.id);
      return { status: 'ACTIVE' as const, message: 'Payment confirmed. Welcome to Teyro Pro!' };
    }
    return { status: 'PENDING' as const, message: result.message };
  }
}
