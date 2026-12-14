import type { PrismaService } from '../prisma/prisma.service';
import { isProEnabled } from './pro.config';

/**
 * Teyro has no free plan (founder, 2026-12-14: "there is no free plan in
 * Teyro, only paid plans, Teyro is a premium app"; the same day, learners who
 * joined before the trial gate lost the old free daily lessons too). Every
 * learner must be on Pro to use the app: a free trial for whoever can still
 * have one, otherwise a paid plan. Old per-course plans keep their course
 * until they end (lesson-access.policy).
 *
 * Only says Pro is *required*: a learner who has Pro (or an old course plan)
 * passes anyway. Staff and creators are never locked out.
 */
export interface ProLock {
  /** No free plan for this learner: without Pro the app is locked. */
  required: boolean;
  /** Their last Pro was a free trial that ended without a payment. */
  trialEnded: boolean;
}

function lockApplies(user: { role?: string | null }): boolean {
  if (!isProEnabled()) return false;
  return !user.role || user.role === 'STUDENT';
}

export async function proLockFor(
  prisma: PrismaService,
  user: { id: string; role?: string | null; createdAt?: Date | null },
): Promise<ProLock> {
  if (!lockApplies(user)) return { required: false, trialEnded: false };
  // INCOMPLETE rows are checkouts nobody finished: they never granted Pro.
  const last = await prisma.proSubscription.findFirst({
    where: { userId: user.id, status: { not: 'INCOMPLETE' } },
    orderBy: { createdAt: 'desc' },
    select: { trialEnd: true, hasPaid: true },
  });
  return { required: true, trialEnded: !!last && !!last.trialEnd && !last.hasPaid };
}

export async function proRequiredFor(
  _prisma: PrismaService,
  user: { id: string; role?: string | null; createdAt?: Date | null },
): Promise<boolean> {
  return lockApplies(user);
}
