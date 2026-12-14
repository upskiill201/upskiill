import type { PrismaService } from '../prisma/prisma.service';
import { trialGateApplies } from '../user-onboarding/trial-gate';
import { isProEnabled } from './pro.config';

/**
 * Teyro has no free plan (founder, 2026-12-14: "there is no free plan in
 * Teyro, only paid plans, Teyro is a premium app"). Who must be on Pro to
 * use the app at all:
 *   - every account created since the trial gate went live (they get in by
 *     starting the trial; when it ends unpaid, the app locks again);
 *   - anyone who ever had a trial or a plan that has since ended
 *     (trial not converted, card failed past grace, cancelled, Mobile Money
 *     month over).
 * Learners who joined before the gate and never had Pro keep the old daily
 * free lessons for now; moving them is the founder's call.
 *
 * Only says Pro is *required*: a learner who has Pro (or an old course plan)
 * passes anyway. Staff and creators are never locked out.
 */
export function proRequiredByAge(user: { role?: string | null; createdAt?: Date | null }): boolean {
  if (!isProEnabled()) return false;
  if (user.role && user.role !== 'STUDENT') return false;
  return trialGateApplies(user.createdAt ?? null);
}

export interface ProLock {
  /** No free plan for this learner: without Pro the app is locked. */
  required: boolean;
  /** Their last Pro was a free trial that ended without a payment. */
  trialEnded: boolean;
}

export async function proLockFor(
  prisma: PrismaService,
  user: { id: string; role?: string | null; createdAt?: Date | null },
): Promise<ProLock> {
  if (!isProEnabled() || (user.role && user.role !== 'STUDENT')) return { required: false, trialEnded: false };
  // INCOMPLETE rows are checkouts nobody finished: they never granted Pro.
  const last = await prisma.proSubscription.findFirst({
    where: { userId: user.id, status: { not: 'INCOMPLETE' } },
    orderBy: { createdAt: 'desc' },
    select: { trialEnd: true, hasPaid: true },
  });
  return {
    required: trialGateApplies(user.createdAt ?? null) || !!last,
    trialEnded: !!last && !!last.trialEnd && !last.hasPaid,
  };
}

export async function proRequiredFor(
  prisma: PrismaService,
  user: { id: string; role?: string | null; createdAt?: Date | null },
): Promise<boolean> {
  if (proRequiredByAge(user)) return true;
  return (await proLockFor(prisma, user)).required;
}
