import type { ProOffer } from '@prisma/client';
import type { PrismaService } from '../prisma/prisma.service';
import { PRO_EXIT_COUPON_ID, PRO_EXIT_OFFER, proExitOfferPaused } from './pro.config';
import { type PricingTier, tierAllowsOffers, tierForCountry } from './pricing-tiers';

const HOUR_MS = 3_600_000;

/** The learner's live exit offer, if they have one. */
export async function activeExitOffer(prisma: PrismaService, userId: string): Promise<ProOffer | null> {
  const offer = await prisma.proOffer.findUnique({
    where: { userId_kind: { userId, kind: PRO_EXIT_OFFER.kind } },
  });
  if (!offer || offer.status !== 'OFFERED' || offer.expiresAt <= new Date()) return null;
  return offer;
}

/**
 * The once-ever first-year offer: returns the live one, creates it if the
 * learner never had one, and null if it was ever used or allowed to expire.
 * Shared by the paywall (ProPaywallService) and Tey's trial campaign (day 7),
 * so there is only ever one offer per person, whichever door it came through.
 * `created` says whether this call made it (the paywall announces new ones).
 * While the founding offer runs (and through January) no new exit offer is
 * made, so nobody is pushed a second discount right after the first.
 */
export async function getOrCreateExitOffer(
  prisma: PrismaService,
  userId: string,
  tier?: PricingTier,
): Promise<{ offer: ProOffer | null; created: boolean }> {
  // No exit discount in T3 (founder, 2026-12-21). Callers that don't know the
  // learner's tier (Tey's trial campaign) go by the country they signed up from.
  const effectiveTier =
    tier ??
    tierForCountry(
      (await prisma.user.findUnique({ where: { id: userId }, select: { signupCountry: true } }))?.signupCountry,
    );
  if (!tierAllowsOffers(effectiveTier)) return { offer: null, created: false };
  const existing = await prisma.proOffer.findUnique({
    where: { userId_kind: { userId, kind: PRO_EXIT_OFFER.kind } },
  });
  if (existing) {
    return { offer: existing.status === 'OFFERED' && existing.expiresAt > new Date() ? existing : null, created: false };
  }
  if (proExitOfferPaused()) return { offer: null, created: false };
  try {
    const offer = await prisma.proOffer.create({
      data: {
        userId,
        kind: PRO_EXIT_OFFER.kind,
        plan: PRO_EXIT_OFFER.plan,
        percentOff: PRO_EXIT_OFFER.percentOff,
        stripeCouponId: PRO_EXIT_COUPON_ID,
        expiresAt: new Date(Date.now() + PRO_EXIT_OFFER.hours * HOUR_MS),
      },
    });
    return { offer, created: true };
  } catch {
    // Concurrent create lost the unique race: whatever exists is the answer.
    return { offer: await activeExitOffer(prisma, userId), created: false };
  }
}
