import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { createHash, randomBytes } from 'crypto';
import { OnboardingFlowService } from '../onboarding-flow/onboarding-flow.service';
import { sanitizeLearnerAnswers } from './dto/upsert-onboarding-session.dto';
import { PrismaService } from '../prisma/prisma.service';
import { ProAccessService } from '../pro/pro-access.service';
import { isProEnabled } from '../pro/pro.config';
import { stripeKeyProblem } from '../pro/stripe/stripe-pro.client';
import { XpAwardedEvent } from '../league/events/xp-awarded.event';
import { normalisePhone, maskPhone } from '../whatsapp/phone.util';
import {
  COMMITMENT_TO_DAILY_GOAL_XP,
  PREFERRED_TIME_TO_HOUR,
  answersAreComplete,
  trackForCategory,
  readChallengeClaim,
  readLegacyWhatsapp,
  type DailyCommitment,
  type OnboardingAnswersV2,
  type PreferredTime,
} from './onboarding-answers';

/** One-time reward paid by the onboarding Step 9 shape challenge. */
export const ONBOARDING_CHALLENGE_XP = 25;
export const ONBOARDING_CHALLENGE_COINS = 25;

/** How long a pre-signup claim token stays redeemable after Step 9. */
export const ONBOARDING_CLAIM_TTL_DAYS = 30;

/**
 * The free-trial gate is for new learners only (founder, 2026-12-03:
 * "nothing needs to happen to users already in the app"). Accounts created
 * before this moment are never gated, whatever state their onboarding is
 * in. Set ONBOARDING_TRIAL_GATE_FROM (ISO date) to the deploy time on
 * Render to move it; the default is when the founder shipped it to production.
 */
const DEFAULT_TRIAL_GATE_FROM = '2026-12-03T17:45:00Z';
export function trialGateFrom(): Date {
  const raw = process.env.ONBOARDING_TRIAL_GATE_FROM;
  const at = raw ? new Date(raw) : new Date(DEFAULT_TRIAL_GATE_FROM);
  return Number.isNaN(at.getTime()) ? new Date(DEFAULT_TRIAL_GATE_FROM) : at;
}
/** Is this account new enough to need the free trial to get in? */
export function trialGateApplies(createdAt: Date | null | undefined): boolean {
  return !!createdAt && createdAt.getTime() >= trialGateFrom().getTime();
}

@Injectable()
export class UserOnboardingService {
  private readonly logger = new Logger(UserOnboardingService.name);

  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2,
    // Onboarding v3: the lesson played before signup, and its analytics.
    private onboardingFlow: OnboardingFlowService,
    // The free-trial gate on completion (trialGateOpen).
    private proAccess: ProAccessService,
  ) {}

  /**
   * The onboarding trial gate, mirroring the paywall's lock (ProPaywall
   * `trialRequired`). Open when the learner is Pro (free trial, paid or
   * Mobile Money), or when no trial was possible for them: Pro switched off,
   * card checkout unavailable, or a trial already used. Locking those would
   * force a payment, not a free trial. Always open for accounts created
   * before the gate (trialGateApplies).
   */
  async trialGateOpen(userId: string): Promise<boolean> {
    if (!isProEnabled()) return true;
    if (stripeKeyProblem(process.env.STRIPE_SECRET_KEY) !== null) return true;
    // Fresh read: a trial that started seconds ago must count.
    this.proAccess.invalidate(userId);
    if (await this.proAccess.hasPro(userId)) return true;
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { createdAt: true },
    });
    if (!trialGateApplies(user?.createdAt)) return true;
    return !(await this.proAccess.trialEligible(userId));
  }

  /** Get the session for a user. Returns null if no session exists yet. */
  async getSession(userId: string) {
    return this.prisma.onboardingSession.findUnique({
      where: { userId },
    });
  }

  /**
   * Upsert the session for a user.
   * Creates a new row on first call, updates on subsequent calls.
   * Only the fields provided in the payload are written — other fields are untouched.
   */
  async upsertSession(
    userId: string,
    payload: {
      currentStep?: number;
      completedSteps?: number[];
      answers?: any;
      onboardingComplete?: boolean;
      completedAt?: Date | null;
    },
  ) {
    const now = new Date();

    // A client-sent `onboardingComplete` is a CLAIM, not a fact. Honour it
    // only when the answers actually satisfy every required question —
    // otherwise a crafted request could mark onboarding done with an empty
    // profile and walk straight into the app.
    const claimsComplete = payload.onboardingComplete === true;
    const answersOk =
      claimsComplete && answersAreComplete(payload.answers as OnboardingAnswersV2);
    // Founder, 2026-12-03: the free trial is the way in. Onboarding ends at
    // the paywall, so completion also needs Pro (trial, paid or Mobile
    // Money) whenever a trial was really on offer to this learner.
    const trialOk = answersOk && (await this.trialGateOpen(userId));
    const complete =
      payload.onboardingComplete === undefined ? undefined : answersOk && trialOk;
    const completedAt =
      complete === undefined ? payload.completedAt : complete ? now : null;

    if (claimsComplete && !answersOk) {
      this.logger.warn(
        `Refused onboardingComplete for user ${userId}: required answers missing`,
      );
    } else if (claimsComplete && !trialOk) {
      this.logger.warn(
        `Refused onboardingComplete for user ${userId}: no free trial or Pro yet`,
      );
    }

    const session = await this.prisma.onboardingSession.upsert({
      where: { userId },
      create: {
        userId,
        currentStep: payload.currentStep ?? 1,
        completedSteps: payload.completedSteps ?? [],
        answers: payload.answers ?? {},
        onboardingComplete: complete ?? false,
        completedAt: completedAt ?? null,
      },
      update: {
        ...(payload.currentStep !== undefined && {
          currentStep: payload.currentStep,
        }),
        ...(payload.completedSteps !== undefined && {
          completedSteps: payload.completedSteps,
        }),
        ...(payload.answers !== undefined && { answers: payload.answers }),
        ...(complete !== undefined && { onboardingComplete: complete }),
        ...(completedAt !== undefined && { completedAt }),
        updatedAt: now,
      },
    });

    // Steps 6 and 9 run BEFORE sign-up, so their successes live only in the
    // client's answers until an authenticated sync lands. Reconcile both:
    // bind the WhatsApp number if a verified OTP record backs it, and settle
    // the deferred challenge reward if a valid claim proof is present.
    // Both are best-effort and never fail the sync.
    await this.applyPreSignupAnswers(userId, payload.answers);

    return session;
  }

  /**
   * Run BOTH pre-signup reconciliations (WhatsApp binding + deferred
   * challenge reward settlement) against an account that just appeared.
   * Called from every authenticated session sync and from the signup paths.
   */
  async applyPreSignupAnswers(userId: string, answers: any): Promise<void> {
    if (!answers) return;
    // Legacy proofs read their own v1 keys ('6', '9') from the raw answers.
    await this.reconcileWhatsappVerification(userId, answers);
    await this.settlePendingChallengeReward(userId, answers);
    // Everything that writes the profile or pays out reads validated answers.
    const clean = sanitizeLearnerAnswers(answers) as any;
    await this.applyLearningPreferences(userId, clean);
    // v3: everything this device did before signup now belongs to the
    // account, and the lesson they played becomes their real lesson 1.
    await this.onboardingFlow.linkAnonymousEvents(userId, clean.anonymousId);
    await this.onboardingFlow.settleLessonClaim(
      userId,
      clean.lesson?.claimToken,
      Number(clean.lesson?.timezoneOffset) || 0,
    );
  }

  /**
   * Land the onboarding answers the rest of the app actually runs on.
   *
   * Before this existed the daily-goal answer was write-only: it sat in the
   * `answers` JSON and nothing read it, so every learner ran on the schema
   * default of 20 XP/day no matter what they picked in onboarding.
   *
   * Only three things graduate out of the blob, because only three are
   * consumed elsewhere:
   *   dailyCommitment    -> StudentProfile.dailyGoalXp
   *   category/interests -> StudentProfile.learningTrack / learningInterests
   *   preferredTime      -> TeyNotificationPrefs.preferredHour
   *
   * Barriers and prior attempts deliberately stay in the blob: they
   * personalize Tey's dialogue, they are not profile settings, and
   * self-reported difficulty should not be copied across extra tables.
   *
   * Absent answers are omitted rather than written as nulls, so a partial
   * onboarding can never blank a profile value that already holds something
   * better. Best-effort — must never fail the signup or sync that called it.
   */
  async applyLearningPreferences(userId: string, rawAnswers: any): Promise<void> {
    try {
      const answers = (rawAnswers ?? {}) as OnboardingAnswersV2;

      const dailyGoalXp =
        answers.dailyCommitment !== undefined
          ? COMMITMENT_TO_DAILY_GOAL_XP[answers.dailyCommitment as DailyCommitment]
          : undefined;
      // v3 categories are course categories ("Personal Finance"); only Coding
      // and AI have a v2 learning track, which the dashboard still reads.
      const learningTrack = trackForCategory(answers.category) ?? undefined;
      const learningInterests =
        Array.isArray(answers.interests) && answers.interests.length > 0
          ? answers.interests
          : undefined;

      if (dailyGoalXp !== undefined || learningTrack || learningInterests) {
        const data = {
          ...(dailyGoalXp !== undefined && { dailyGoalXp }),
          ...(learningTrack && { learningTrack }),
          ...(learningInterests && { learningInterests }),
        };
        // Upsert because the profile may not exist yet on a fresh signup.
        // `create` carries only userId plus these values, so every other
        // column keeps its schema default (starter XP, hearts, coins).
        await this.prisma.studentProfile.upsert({
          where: { userId },
          create: { userId, ...data },
          update: data,
        });
      }

      // `no-preference` maps to null on purpose: an absent preferredHour
      // lets the scheduler use the learner's inferred habit rather than
      // pinning everyone who didn't care to one arbitrary hour.
      if (answers.preferredTime !== undefined) {
        const preferredHour =
          PREFERRED_TIME_TO_HOUR[answers.preferredTime as PreferredTime];
        if (preferredHour !== null && preferredHour !== undefined) {
          await this.prisma.teyNotificationPrefs.upsert({
            where: { userId },
            create: { userId, preferredHour },
            update: { preferredHour },
          });
        }
      }
    } catch (err) {
      this.logger.warn(
        `Could not apply learning preferences for user ${userId}: ${String(err)}`,
      );
    }
  }

  /**
   * Bind an anonymously-verified WhatsApp number (Step 6, pre-signup) to the
   * account that just authenticated. Only fires when:
   *  - the account isn't already verified with a number,
   *  - the whatsapp_otps row for that exact phone carries a recent
   *    `verifiedAt` stamp from the OTP service (client claims alone never bind),
   *  - no OTHER account has claimed the number first.
   * Best-effort — must never fail the session sync.
   */
  private async reconcileWhatsappVerification(userId: string, answers: any) {
    try {
      // v1-only: onboarding v2 never collects a phone number, so this binds
      // numbers captured before the migration and no-ops for everyone else.
      const legacy = readLegacyWhatsapp(answers);
      if (!legacy) return;

      const phone = normalisePhone(String(legacy.phone));
      if (!phone) return;

      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { whatsappVerified: true, whatsappPhone: true },
      });
      if (!user || user.whatsappVerified) return;

      const otp = await this.prisma.whatsappOtp.findUnique({
        where: { phone },
      });
      if (!otp?.verifiedAt) return; // no server-side proof of verification

      // Proof must be fresh (30 days) and unclaimed by someone else. The
      // conditional updateMany is the claim: exactly one account can win.
      const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
      if (Date.now() - otp.verifiedAt.getTime() > thirtyDaysMs) return;
      if (otp.claimedBy && otp.claimedBy !== userId) return;

      const claimed = await this.prisma.whatsappOtp.updateMany({
        where: { phone, OR: [{ claimedBy: null }, { claimedBy: userId }] },
        data: { claimedBy: userId },
      });
      if (claimed.count !== 1) return;

      await this.prisma.user.update({
        where: { id: userId },
        data: { whatsappPhone: phone, whatsappVerified: true },
      });
      this.logger.log(
        `[Onboarding] Bound anonymously-verified WhatsApp ${maskPhone(phone)} to user.`,
      );
    } catch (err: any) {
      this.logger.warn(
        `[Onboarding] WhatsApp verification reconciliation skipped: ${err?.message}`,
      );
    }
  }

  /**
   * SHA-256 of a raw claim token. The raw token exists only in the client's
   * onboarding answers — storage keeps hashes so a DB leak can't redeem them.
   */
  private hashClaimToken(raw: string): string {
    return createHash('sha256').update(raw).digest('hex');
  }

  /**
   * Ledger-level payout shared by EVERY entry path: the authenticated
   * challenge-complete endpoint, signup reconciliation, and session-sync
   * settlement. Idempotency comes from the partial unique index on
   * gem_transactions (userId WHERE source = 'ONBOARDING_CHALLENGE',
   * migration 20260825120000) — concurrent double-fires pay out exactly
   * once. The reward is fixed; client-reported performance is never trusted.
   *
   * Runs inside the caller's transaction so settlement can commit the claim
   * stamp and the payout atomically (a crash between the two previously left
   * claims settled-but-unpaid with no retry path).
   */
  private async payoutWithinTx(
    tx: Prisma.TransactionClient,
    userId: string,
  ): Promise<{
    newlyGranted: boolean;
    balances: { xp: number; coins: number; streakDays: number };
  }> {
    // Ensure the profile exists — a missing StudentProfile must never fail
    // the claim (same posture as lesson completion).
    await tx.studentProfile.upsert({
      where: { userId },
      create: { userId }, // Prisma applies schema defaults (30 XP, 50 coins, …)
      update: {},
    });

    let newlyGranted = false;
    try {
      await tx.gemTransaction.create({
        data: {
          userId,
          type: 'EARN',
          amount: ONBOARDING_CHALLENGE_COINS,
          source: 'ONBOARDING_CHALLENGE',
        },
      });
      newlyGranted = true;
    } catch (err: unknown) {
      if (
        !(
          err instanceof Prisma.PrismaClientKnownRequestError &&
          err.code === 'P2002'
        )
      ) {
        throw err;
      }
      // Unique index fired → already claimed (possibly on another device).
    }

    const balances = await tx.studentProfile.update({
      where: { userId },
      data: newlyGranted
        ? {
            xp: { increment: ONBOARDING_CHALLENGE_XP },
            coins: { increment: ONBOARDING_CHALLENGE_COINS },
          }
        : {},
      select: { xp: true, coins: true, streakDays: true },
    });

    return { newlyGranted, balances };
  }

  /** Dedicated-transaction variant for callers that don't hold one open. */
  private async payoutChallengeRewardOnce(userId: string): Promise<{
    newlyGranted: boolean;
    balances: { xp: number; coins: number; streakDays: number };
  }> {
    const result = await this.prisma.$transaction((tx) =>
      this.payoutWithinTx(tx, userId),
    );

    if (result.newlyGranted) {
      // Keeps the weekly league in sync like every other XP source.
      this.eventEmitter.emit(
        'xp.awarded',
        new XpAwardedEvent(userId, ONBOARDING_CHALLENGE_XP, 'ONBOARDING'),
      );
    }

    return result;
  }

  /**
   * Claim the one-time Step 9 onboarding challenge reward (25 XP + 25 coins)
   * for an AUTHENTICATED user — logged-in learners playing (or replaying) the
   * challenge pay out immediately.
   */
  async claimChallengeReward(userId: string) {
    const result = await this.payoutChallengeRewardOnce(userId);
    const { xp, coins, streakDays } = result.balances;

    return {
      alreadyClaimed: !result.newlyGranted,
      xpEarned: result.newlyGranted ? ONBOARDING_CHALLENGE_XP : 0,
      coinsEarned: result.newlyGranted ? ONBOARDING_CHALLENGE_COINS : 0,
      balances: { xp, coins, streakDays },
      // Same level math as /gamification/me so clients render one curve.
      userLevel: Math.floor(xp / 100) + 1,
      xpInCurrentLevel: xp % 100,
      xpTargetForCurrentLevel: 100,
    };
  }

  /**
   * Pre-signup claim (Step 9 runs before account creation). Records intent
   * server-side and returns a single-use claim token the browser persists in
   * its onboarding answers and presents at signup. The celebration plays NOW;
   * the payout settles when an account appears carrying this token (or a
   * proven-fresh verified phone as fallback).
   *
   * Abuse posture: completing the challenge is inherently client-side, so the
   * bar here equals the authenticated endpoint's — "showed up at Step 9" —
   * but each token pays once per ACCOUNT CREATION at most (single-use token +
   * per-user ledger guard), and the endpoint is IP-throttled.
   */
  async issueAnonymousClaim(whatsappNumber?: string): Promise<{
    status: 'PENDING_SIGNUP';
    claimToken: string;
    xpEarned: number;
    coinsEarned: number;
  }> {
    const rawToken = randomBytes(32).toString('hex');
    const ttlMs = ONBOARDING_CLAIM_TTL_DAYS * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + ttlMs);

    // Optional secondary settlement key: only a server-proven, fresh,
    // unclaimed WhatsApp verification qualifies.
    let phone: string | null = null;
    if (whatsappNumber) {
      const normalised = normalisePhone(String(whatsappNumber));
      if (normalised) {
        const otp = await this.prisma.whatsappOtp.findUnique({
          where: { phone: normalised },
        });
        if (
          otp?.verifiedAt &&
          Date.now() - otp.verifiedAt.getTime() <= ttlMs &&
          !otp.claimedBy
        ) {
          phone = normalised;
        }
      }
    }

    await this.prisma.onboardingChallengeClaim.create({
      data: { tokenHash: this.hashClaimToken(rawToken), phone, expiresAt },
    });

    return {
      status: 'PENDING_SIGNUP',
      claimToken: rawToken,
      xpEarned: ONBOARDING_CHALLENGE_XP,
      coinsEarned: ONBOARDING_CHALLENGE_COINS,
    };
  }

  /**
   * Pay the deferred pre-signup challenge reward once the account exists.
   * Called from every authenticated session sync AND from the signup paths.
   *
   * Proof precedence:
   *  1. answers['9'].claimToken — atomic single-use win on settledByUserId
   *     against an unexpired claim row;
   *  2. answers['6'] verified phone backed by a fresh whatsapp_otps row and
   *     an unexpired claim recorded for that phone.
   *
   * The stamp and the payout commit in the SAME transaction: a dropped
   * connection can no longer leave a claim stamped-settled but unpaid —
   * either both happen or neither does, so a later session sync simply
   * retries an unsettled claim (self-healing).
   *
   * Double-payout-proof in every direction: the token settles exactly once
   * (UNIQUE settledByUserId via conditional updateMany), the ledger pays at
   * most once per user (partial unique index), and repeat calls no-op.
   * Best-effort — must never fail the flow that called it.
   */
  async settlePendingChallengeReward(userId: string, answers: any): Promise<void> {
    try {
      // Reads both schemas: v2 names the answer `challenge`, v1 kept it
      // under the step number. Legacy rows stay redeemable for the claim TTL,
      // so nobody loses the 25 coins they already earned.
      const challenge = readChallengeClaim(answers);
      if (!challenge) return;

      const rawToken = challenge.claimToken;
      if (rawToken) {
        const outcome = await this.prisma.$transaction(
          async (tx): Promise<{ settled: boolean; newlyGranted: boolean }> => {
            const claimed = await tx.onboardingChallengeClaim.updateMany({
              where: {
                tokenHash: this.hashClaimToken(rawToken),
                settledByUserId: null,
                expiresAt: { gt: new Date() },
              },
              data: { settledByUserId: userId, settledAt: new Date() },
            });
            if (claimed.count !== 1) {
              // Token missing/expired/already settled → fall through to phone proof.
              return { settled: false, newlyGranted: false };
            }
            const payout = await this.payoutWithinTx(tx, userId);
            return { settled: true, newlyGranted: payout.newlyGranted };
          },
        );
        if (outcome.settled) {
          if (outcome.newlyGranted) {
            // Keeps the weekly league in sync like every other XP source.
            this.eventEmitter.emit(
              'xp.awarded',
              new XpAwardedEvent(userId, ONBOARDING_CHALLENGE_XP, 'ONBOARDING'),
            );
          }
          this.logger.log(
            '[Onboarding] Settled deferred challenge reward (claim token).',
          );
          return;
        }
      }

      // Onboarding v2 has no WhatsApp step, so this fallback only ever fires
      // for a session row written before the migration.
      const legacyPhone = readLegacyWhatsapp(answers);
      if (!legacyPhone) return;
      const phone = normalisePhone(String(legacyPhone.phone));
      if (!phone) return;

      const phoneOutcome = await this.prisma.$transaction(
        async (tx): Promise<{ settled: boolean; newlyGranted: boolean }> => {
          const pending = await tx.onboardingChallengeClaim.findFirst({
            where: { phone, settledByUserId: null, expiresAt: { gt: new Date() } },
            orderBy: { createdAt: 'desc' },
          });
          if (!pending) return { settled: false, newlyGranted: false };

          const claimed = await tx.onboardingChallengeClaim.updateMany({
            where: { tokenHash: pending.tokenHash, settledByUserId: null },
            data: { settledByUserId: userId, settledAt: new Date() },
          });
          if (claimed.count !== 1) return { settled: false, newlyGranted: false };

          const payout = await this.payoutWithinTx(tx, userId);
          return { settled: true, newlyGranted: payout.newlyGranted };
        },
      );
      if (phoneOutcome.settled) {
        if (phoneOutcome.newlyGranted) {
          this.eventEmitter.emit(
            'xp.awarded',
            new XpAwardedEvent(userId, ONBOARDING_CHALLENGE_XP, 'ONBOARDING'),
          );
        }
        this.logger.log(
          `[Onboarding] Settled deferred challenge reward (verified phone ${maskPhone(phone)}).`,
        );
      }
    } catch (err: any) {
      this.logger.warn(
        `[Onboarding] Challenge reward settlement skipped: ${err?.message}`,
      );
    }
  }
}
