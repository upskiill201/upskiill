import type { ProOffer } from '@prisma/client';
import type { PrismaService } from '../prisma/prisma.service';
import { PRO_FOUNDING_COUPON_ID, PRO_FOUNDING_OFFER, proFoundingEndsAt } from './pro.config';

const HOUR_MS = 3_600_000;

export function isLive(offer: ProOffer | null, now: Date = new Date()): offer is ProOffer {
  return !!offer && offer.status === 'OFFERED' && offer.expiresAt > now;
}

function findFounding(prisma: PrismaService, userId: string) {
  return prisma.proOffer.findUnique({ where: { userId_kind: { userId, kind: PRO_FOUNDING_OFFER.kind } } });
}

/** The learner's live founding offer, if their 24 hours are still running. */
export async function activeFoundingOffer(
  prisma: PrismaService,
  userId: string,
  now: Date = new Date(),
): Promise<ProOffer | null> {
  const offer = await findFounding(prisma, userId);
  return isLive(offer, now) ? offer : null;
}

/** A founding member: someone who paid with the founding price. */
export async function isFoundingMember(prisma: PrismaService, userId: string): Promise<boolean> {
  const offer = await findFounding(prisma, userId);
  return offer?.status === 'REDEEMED';
}

/**
 * Starts the learner's 24 hours the first time they are shown the founding
 * price. Once ever: a learner who let it run out never gets a fresh timer
 * (revisiting never resets the clock). Only learners who have never paid for
 * Pro and are not on Pro now, and only before the offer closes for everyone;
 * a window that would run past the close ends at the close.
 */
export async function getOrCreateFoundingOffer(
  prisma: PrismaService,
  userId: string,
  now: Date = new Date(),
): Promise<{ offer: ProOffer | null; created: boolean }> {
  const existing = await findFounding(prisma, userId);
  if (existing) return { offer: isLive(existing, now) ? existing : null, created: false };

  const endsAt = proFoundingEndsAt();
  if (!endsAt || now >= endsAt) return { offer: null, created: false };

  const [paid, live] = await Promise.all([
    prisma.proSubscription.count({ where: { userId, hasPaid: true } }),
    prisma.proSubscription.count({ where: { userId, status: { in: ['TRIALING', 'ACTIVE', 'PAST_DUE'] } } }),
  ]);
  if (paid > 0 || live > 0) return { offer: null, created: false };

  const expiresAt = new Date(Math.min(now.getTime() + PRO_FOUNDING_OFFER.hours * HOUR_MS, endsAt.getTime()));
  try {
    const offer = await prisma.proOffer.create({
      data: {
        userId,
        kind: PRO_FOUNDING_OFFER.kind,
        plan: PRO_FOUNDING_OFFER.plan,
        percentOff: PRO_FOUNDING_OFFER.percentOff,
        stripeCouponId: PRO_FOUNDING_COUPON_ID,
        offeredAt: now,
        expiresAt,
      },
    });
    return { offer, created: true };
  } catch {
    // Two tabs raced the unique (userId, kind): whatever exists is the answer.
    return { offer: await activeFoundingOffer(prisma, userId, now), created: false };
  }
}
