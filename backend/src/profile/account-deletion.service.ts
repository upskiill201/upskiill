import { BadGatewayException, ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { firebaseAdmin } from '../auth/firebase-admin';
import { forgetCachedUser } from '../auth/strategy/jwt.strategy';
import { PrismaService } from '../prisma/prisma.service';
import { StripeProClient } from '../pro/stripe/stripe-pro.client';
import { R2StorageService } from '../storage/r2-storage.service';

/**
 * Deletes an account for good.
 *
 *   1. Billing stops first. If Stripe can't confirm it, nothing is deleted:
 *      nobody is ever charged for an account that no longer exists.
 *   2. Everything that is theirs goes in one transaction. Most tables follow
 *      the User row (ON DELETE CASCADE); the ones that don't are named here.
 *   3. The Firebase sign-in and the pictures they uploaded go last, best effort.
 *
 * What money moved (invoices, the earnings ledger) stays, by design: those
 * tables hold only an id that no longer points at anyone.
 */
@Injectable()
export class AccountDeletionService {
  private readonly logger = new Logger(AccountDeletionService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly stripe: StripeProClient,
    private readonly r2: R2StorageService,
  ) {}

  async deleteAccount(userId: string): Promise<{ message: string }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        stripeCustomerId: true,
        whatsappPhone: true,
        _count: { select: { courses: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found');
    const coupons = await this.prisma.coupon.count({ where: { creatorId: userId } });
    // Other people learn from their courses, so a person has to close this one.
    if (user.role === 'ADMIN' || user._count.courses > 0 || coupons > 0) {
      throw new ConflictException({
        code: 'ACCOUNT_HAS_COURSES',
        message: "This account runs courses on Teyro, so we'll close it with you. Write to us from the Help page.",
      });
    }

    await this.stopBilling(userId, user.stripeCustomerId);
    await this.erase(userId, user.email, user.whatsappPhone);

    forgetCachedUser(userId);

    await Promise.all([
      this.forgetSignIn(user.email),
      this.erasePictures(userId),
      // Made outside the migrations, so it may not exist everywhere.
      this.prisma.waitlist
        .deleteMany({ where: { email: { equals: user.email, mode: 'insensitive' } } })
        .catch((err: Error) => this.logger.warn(`Waitlist row left behind: ${err.message}`)),
    ]);
    this.logger.log(`Account ${userId} deleted`);
    return { message: 'Account deleted successfully' };
  }

  /** Ends every card subscription now. Throws unless all of them are over. */
  private async stopBilling(userId: string, customerId: string | null): Promise<void> {
    const [pro, courses] = await Promise.all([
      this.prisma.proSubscription.findMany({
        where: { userId, stripeSubscriptionId: { not: null }, status: { notIn: ['CANCELED', 'EXPIRED'] } },
        select: { stripeSubscriptionId: true },
      }),
      this.prisma.courseSubscription.findMany({
        where: { userId, provider: 'STRIPE', providerSubscriptionId: { not: null }, status: { notIn: ['CANCELLED', 'EXPIRED'] } },
        select: { providerSubscriptionId: true },
      }),
    ]);
    const ids = new Set<string>();
    for (const s of pro) if (s.stripeSubscriptionId) ids.add(s.stripeSubscriptionId);
    for (const s of courses) if (s.providerSubscriptionId) ids.add(s.providerSubscriptionId);
    if (ids.size === 0 && !customerId) return;

    try {
      // Stripe's own list too, in case a webhook never reached us.
      if (customerId) {
        const listed = await this.stripe.stripe.subscriptions
          .list({ customer: customerId, limit: 100 })
          .catch((err: unknown) => {
            if (isGone(err)) return { data: [] };
            throw err;
          });
        for (const s of listed.data) ids.add(s.id);
      }
      for (const id of ids) {
        await this.stripe.stripe.subscriptions.cancel(id, { prorate: false }).catch((err: unknown) => {
          if (!isGone(err)) throw err;
        });
      }
    } catch (err) {
      this.logger.error(`Account ${userId} not deleted: billing could not be stopped: ${(err as Error).message}`);
      throw new BadGatewayException({
        code: 'BILLING_NOT_STOPPED',
        message: "We couldn't stop your payments just now, so we haven't deleted anything. Please try again in a moment.",
      });
    }
  }

  private async erase(userId: string, email: string, phone: string | null): Promise<void> {
    const now = new Date();
    await this.prisma.$transaction(
      async (tx) => {
        // A squad outlives whoever leaves it, unless they were the last one there.
        const seat = await tx.squadMember.findUnique({ where: { userId }, select: { squadId: true, role: true } });
        if (seat) {
          await tx.squadMember.delete({ where: { userId } });
          const next = await tx.squadMember.findFirst({ where: { squadId: seat.squadId }, orderBy: { joinedAt: 'asc' }, select: { id: true } });
          if (!next) await tx.squad.delete({ where: { id: seat.squadId } });
          else if (seat.role === 'OWNER') await tx.squadMember.update({ where: { id: next.id }, data: { role: 'OWNER' } });
        }
        await tx.community.updateMany({
          where: { memberCount: { gt: 0 }, memberships: { some: { userId } } },
          data: { memberCount: { decrement: 1 } },
        });

        // No foreign key points these at the User row, so they have to be asked.
        await tx.proSubscription.updateMany({
          where: { userId, status: { notIn: ['CANCELED', 'EXPIRED'] } },
          data: { status: 'CANCELED', canceledAt: now, endedAt: now, autoRenew: false, cancellationReason: 'account_deleted' },
        });
        await tx.learningPresence.deleteMany({ where: { userId } });
        await tx.networkEvent.deleteMany({ where: { OR: [{ userId }, { authorId: userId }] } });
        await tx.exitSurveyResponse.deleteMany({ where: { userId } });
        await tx.onboardingChallengeClaim.updateMany({ where: { settledByUserId: userId }, data: { phone: null } });
        await tx.whatsappInboundMessage.deleteMany({ where: { OR: [{ userId }, ...(phone ? [{ fromPhone: phone }] : [])] } });
        await tx.whatsappOtp.deleteMany({ where: { OR: [{ claimedBy: userId }, ...(phone ? [{ phone }] : [])] } });
        await tx.emailLog.deleteMany({ where: { OR: [{ userId }, { email }] } });

        // These two refuse to let the User row go while they exist.
        await tx.orderItem.deleteMany({ where: { order: { userId } } });
        await tx.order.deleteMany({ where: { userId } });
        await tx.enrollment.deleteMany({ where: { userId } });
        await tx.user.delete({ where: { id: userId } });
      },
      { timeout: 30_000, maxWait: 10_000 },
    );
  }

  private async forgetSignIn(email: string): Promise<void> {
    try {
      const auth = firebaseAdmin.auth();
      await auth.deleteUser((await auth.getUserByEmail(email)).uid);
    } catch (err) {
      // Most accounts never used Google, so there is usually nothing to find.
      if ((err as { code?: string }).code !== 'auth/user-not-found') this.logger.warn(`Firebase sign-in left behind: ${(err as Error).message}`);
    }
  }

  private async erasePictures(userId: string): Promise<void> {
    for (const prefix of [`avatars/${userId}/`, `community/${userId}/`]) {
      try {
        await this.r2.deletePrefix(prefix);
      } catch (err) {
        this.logger.warn(`Pictures under ${prefix} left behind: ${(err as Error).message}`);
      }
    }
  }
}

const isGone = (err: unknown) => (err as { code?: string } | null)?.code === 'resource_missing';
