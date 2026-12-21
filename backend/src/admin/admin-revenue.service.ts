import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { trialGateFrom } from '../user-onboarding/trial-gate';
import type { InsightRange, Stat } from './admin-insights.service';
import { tierForCountry } from '../pro/pricing-tiers';

/**
 * Teyro HQ — the paid-growth dashboard (founder, 2026-12-14: "for the next
 * couple of months I'm focused on getting paid users"). One endpoint, one set
 * of rules, so every money number on the Overview agrees with every other:
 *
 *   learner   a real person who signed up to learn: role STUDENT, no creator
 *             access, not deleted, and not an internal/test address
 *             (HQ_INTERNAL_EMAILS, comma separated, e.g. the founder's own
 *             test accounts). Admins and creators never count.
 *   signup    a learner account created in the window.
 *   trial     a Pro subscription whose trialStart is in the window.
 *   ended     a trial whose trialEnd is in the window and already past.
 *   paid      a subscription's first invoice that moved money.
 *
 * It also looks for the money that leaks: a paywall that said "success" but
 * left no subscription behind, new accounts that got into the app without
 * the trial, and outgoing email that stopped working.
 *
 * Raw SQL, like the other insights services, to keep tsc under its heap.
 */

const DAY = 86_400_000;
const CACHE_MS = 60_000;
const n = (v: unknown) => (v === null || v === undefined ? 0 : Number(v));
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);
const change = (cur: number, prev: number) => (prev <= 0 ? (cur > 0 ? 100 : 0) : Math.round(((cur - prev) / prev) * 100));
const stat = (value: number, prev: number): Stat => ({ value, prev, deltaPct: change(value, prev) });
const dayKey = (d: Date) => d.toISOString().slice(0, 10);

function dayKeys(fromMs: number, toMs: number): string[] {
  const out: string[] = [];
  const f = new Date(fromMs);
  for (let t = Date.UTC(f.getUTCFullYear(), f.getUTCMonth(), f.getUTCDate()); t <= toMs; t += DAY) out.push(dayKey(new Date(t)));
  return out;
}

/** One row per country for Teyro HQ: onboarding, paywall, trials and paying, with the price tier. */
export function countryRows(
  onboarding: { country: string; started: unknown; completed: unknown }[],
  cohort: { country: string; signed: unknown; saw: unknown; trial: unknown; paid: unknown; revenue: unknown }[],
) {
  const rows = new Map<string, ReturnType<typeof emptyCountry>>();
  const emptyCountry = (country: string) => ({
    country,
    tier: tierForCountry(country),
    onboardingStarted: 0,
    onboardingCompleted: 0,
    signups: 0,
    sawPaywall: 0,
    trials: 0,
    paid: 0,
    revenueMinor: 0,
    onboardingCompletePct: 0,
    paywallToTrialPct: 0,
    trialToPaidPct: 0,
  });
  const get = (c: string) => rows.get(c) ?? rows.set(c, emptyCountry(c)).get(c)!;
  for (const r of onboarding) {
    const row = get(r.country);
    row.onboardingStarted = n(r.started);
    row.onboardingCompleted = n(r.completed);
  }
  for (const r of cohort) {
    const row = get(r.country);
    row.signups = n(r.signed);
    row.sawPaywall = n(r.saw);
    row.trials = n(r.trial);
    row.paid = n(r.paid);
    row.revenueMinor = Math.round(n(r.revenue));
  }
  for (const row of rows.values()) {
    row.onboardingCompletePct = pct(row.onboardingCompleted, row.onboardingStarted);
    row.paywallToTrialPct = pct(row.trials, row.sawPaywall);
    row.trialToPaidPct = pct(row.paid, row.trials);
  }
  return [...rows.values()]
    .sort((a, b) => b.signups - a.signups || b.onboardingStarted - a.onboardingStarted || a.country.localeCompare(b.country))
    .slice(0, 30);
}

/** Addresses that are the team's own (lower-cased), from HQ_INTERNAL_EMAILS. */
export function internalEmails(raw = process.env.HQ_INTERNAL_EMAILS ?? ''): string[] {
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes('@'));
}

/** `u` is a real learner (see the header). */
const learner = (alias = 'u') => {
  const a = Prisma.raw(alias);
  return Prisma.sql`${a}."deletedAt" IS NULL AND ${a}.role = 'STUDENT' AND ${a}."hasCreatorAccess" = false
    AND lower(${a}.email) <> ALL(${internalEmails()}::text[])`;
};

/** A live paid plan (same rule as HQ Pro). */
const PAYING = Prisma.sql`s."hasPaid" = true AND (s.status = 'ACTIVE' OR (s.status = 'PAST_DUE' AND s."graceUntil" > now()))`;

/** Where a learner `u` stands on the way to paying (most advanced first). */
const STAGE = Prisma.sql`
          CASE
            WHEN EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = u.id AND ${PAYING}) THEN 'PAYING'
            WHEN EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = u.id AND s.status = 'TRIALING') THEN 'TRIAL'
            WHEN EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = u.id AND s."trialStart" IS NOT NULL AND s.status <> 'INCOMPLETE') THEN 'TRIAL_ENDED'
            WHEN EXISTS (SELECT 1 FROM onboarding_sessions o WHERE o."userId" = u.id AND o."onboardingComplete") THEN 'IN_APP_FREE'
            WHEN EXISTS (SELECT 1 FROM user_daily_activity a WHERE a."userId" = u.id
                AND a.date > to_char(u."createdAt" AT TIME ZONE 'UTC', 'YYYY-MM-DD')) THEN 'IN_APP_FREE'
            WHEN EXISTS (SELECT 1 FROM paywall_events p WHERE p."userId" = u.id AND p.type = 'VIEW') THEN 'AT_PAYWALL'
            ELSE 'ONBOARDING'
          END`;

export type SignupStage = 'PAYING' | 'TRIAL' | 'TRIAL_ENDED' | 'IN_APP_FREE' | 'AT_PAYWALL' | 'ONBOARDING';

@Injectable()
export class AdminRevenueService {
  private cache = new Map<string, { at: number; value: unknown }>();

  constructor(private readonly prisma: PrismaService) {}

  private q<T>(sql: Prisma.Sql): Promise<T[]> {
    return this.prisma.$queryRaw<T[]>(sql);
  }

  private async cached<T>(k: string, fn: () => Promise<T>): Promise<T> {
    const hit = this.cache.get(k);
    if (hit && Date.now() - hit.at < CACHE_MS) return hit.value as T;
    const value = await fn();
    this.cache.set(k, { at: Date.now(), value });
    return value;
  }

  /** Signups, trials, ended trials, conversions, revenue for [from, to). */
  private async window(from: Date, to: Date) {
    const [r] = await this.q<{
      signups: bigint;
      saw_paywall: bigint;
      trials: bigint;
      ended: bigint;
      converted: bigint;
      first_paid: bigint;
      revenue: bigint | null;
    }>(Prisma.sql`
      SELECT
        (SELECT COUNT(*) FROM "User" u WHERE ${learner()} AND u."createdAt" >= ${from} AND u."createdAt" < ${to}) AS signups,
        (SELECT COUNT(DISTINCT p."userId") FROM paywall_events p JOIN "User" u ON u.id = p."userId"
          WHERE ${learner()} AND p.type = 'VIEW' AND p."createdAt" >= ${from} AND p."createdAt" < ${to}) AS saw_paywall,
        (SELECT COUNT(*) FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND s."trialStart" >= ${from} AND s."trialStart" < ${to}) AS trials,
        (SELECT COUNT(*) FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND s."trialStart" IS NOT NULL AND s."trialEnd" >= ${from} AND s."trialEnd" < LEAST(${to}, now())) AS ended,
        (SELECT COUNT(*) FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND s."trialStart" IS NOT NULL AND s."hasPaid"
            AND s."trialEnd" >= ${from} AND s."trialEnd" < LEAST(${to}, now())) AS converted,
        (SELECT COUNT(*) FROM (
          SELECT i."proSubscriptionId" FROM pro_invoices i
            JOIN pro_subscriptions s ON s.id = i."proSubscriptionId" JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND i."amountPaidMinor" > 0
          GROUP BY 1 HAVING MIN(i."paidAt") >= ${from} AND MIN(i."paidAt") < ${to}) f) AS first_paid,
        (SELECT SUM(i."amountPaidMinor" - i."amountRefundedMinor") FROM pro_invoices i
            JOIN pro_subscriptions s ON s.id = i."proSubscriptionId" JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND i."paidAt" >= ${from} AND i."paidAt" < ${to} AND i."amountPaidMinor" > 0) AS revenue`);
    return {
      signups: n(r?.signups),
      sawPaywall: n(r?.saw_paywall),
      trials: n(r?.trials),
      ended: n(r?.ended),
      converted: n(r?.converted),
      firstPaid: n(r?.first_paid),
      revenue: n(r?.revenue),
    };
  }

  async growth(range: InsightRange) {
    return this.cached(`growth:${range}`, async () => {
      const now = Date.now();
      const nowD = new Date(now);
      const since = new Date(now - range * DAY);
      const prevSince = new Date(now - 2 * range * DAY);
      const in48h = new Date(now + 2 * DAY);
      const gate = trialGateFrom();

      const [cur, prev] = await Promise.all([this.window(since, nowD), this.window(prevSince, since)]);

      const [live] = await this.q<{
        paying: bigint;
        monthly: bigint;
        yearly: bigint;
        trialing: bigint;
        ending_soon: bigint;
        past_due: bigint;
        cancelling: bigint;
        trial_cancelling: bigint;
      }>(Prisma.sql`
        SELECT
          COUNT(*) FILTER (WHERE ${PAYING}) AS paying,
          COUNT(*) FILTER (WHERE ${PAYING} AND s.plan = 'MONTHLY') AS monthly,
          COUNT(*) FILTER (WHERE ${PAYING} AND s.plan = 'YEARLY') AS yearly,
          COUNT(*) FILTER (WHERE s.status = 'TRIALING') AS trialing,
          COUNT(*) FILTER (WHERE s.status = 'TRIALING' AND s."trialEnd" <= ${in48h}) AS ending_soon,
          COUNT(*) FILTER (WHERE s.status = 'PAST_DUE' AND (s."graceUntil" IS NULL OR s."graceUntil" > now())) AS past_due,
          COUNT(*) FILTER (WHERE ${PAYING} AND s."cancelAtPeriodEnd") AS cancelling,
          COUNT(*) FILTER (WHERE s.status = 'TRIALING' AND s."cancelAtPeriodEnd") AS trial_cancelling
        FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
        WHERE ${learner()} AND s.status IN ('TRIALING', 'ACTIVE', 'PAST_DUE')`);
      const [mrrRow] = await this.q<{ mrr: number | null }>(Prisma.sql`
        SELECT SUM(m) AS mrr FROM (
          SELECT DISTINCT ON (s.id)
            (i."amountPaidMinor" - i."taxMinor" - i."amountRefundedMinor")::float * 30.4375
              / GREATEST(1, EXTRACT(EPOCH FROM (i."periodEnd" - i."periodStart")) / 86400) AS m
          FROM pro_subscriptions s JOIN pro_invoices i ON i."proSubscriptionId" = s.id JOIN "User" u ON u.id = s."userId"
          WHERE ${learner()} AND ${PAYING} AND i."amountPaidMinor" > 0
          ORDER BY s.id, i."paidAt" DESC
        ) x`);

      // The signup cohort of this window, followed to the money.
      const [f] = await this.q<Record<string, bigint>>(Prisma.sql`
        WITH c AS (SELECT u.id FROM "User" u WHERE ${learner()} AND u."createdAt" >= ${since} AND u."createdAt" < ${nowD})
        SELECT
          COUNT(*) AS signed,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM paywall_events p WHERE p."userId" = c.id AND p.type = 'VIEW')) AS saw,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM paywall_events p WHERE p."userId" = c.id AND p.type IN ('CTA_TAP', 'SHEET_OPEN', 'MOBILE_MONEY_OPEN'))) AS tapped,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM paywall_events p WHERE p."userId" = c.id AND p.type = 'PAYMENT_SUBMIT')) AS card,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = c.id AND s.status <> 'INCOMPLETE')) AS started,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = c.id AND s."hasPaid")) AS paid
        FROM c`);
      const signed = n(f?.signed);
      const step = (key: string, label: string, count: number) => ({ key, label, count, pctOfSignups: pct(count, signed) });
      const funnel = [
        step('signup', 'Signed up', signed),
        step('paywall', 'Saw the paywall', n(f?.saw)),
        step('tapped', 'Tapped start trial', n(f?.tapped)),
        step('card', 'Sent their card', n(f?.card)),
        step('trial', 'Started a trial', n(f?.started)),
        step('paid', 'Paid', n(f?.paid)),
      ];

      // ── by country (founder, 2026-12-21) ──
      // Onboarding by the country each visitor's events came from; signups,
      // paywall, trials and paying by the country the account was made from.
      const onbRows = await this.q<{ country: string; started: bigint; completed: bigint }>(Prisma.sql`
        SELECT e.country,
          COUNT(DISTINCT e."anonymousId") AS started,
          COUNT(DISTINCT e."anonymousId") FILTER (WHERE e.type = 'COMPLETE') AS completed
        FROM onboarding_events e
        WHERE e.country IS NOT NULL AND e."createdAt" >= ${since} AND e."createdAt" < ${nowD}
        GROUP BY 1`);
      const cohortRows = await this.q<{
        country: string;
        signed: bigint;
        saw: bigint;
        trial: bigint;
        paid: bigint;
        revenue: number | null;
      }>(Prisma.sql`
        WITH c AS (
          SELECT u.id, u."signupCountry" AS country FROM "User" u
          WHERE ${learner()} AND u."signupCountry" IS NOT NULL AND u."createdAt" >= ${since} AND u."createdAt" < ${nowD}
        )
        SELECT c.country,
          COUNT(*) AS signed,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM paywall_events p WHERE p."userId" = c.id AND p.type = 'VIEW')) AS saw,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = c.id AND s.status <> 'INCOMPLETE')) AS trial,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = c.id AND s."hasPaid")) AS paid,
          (SELECT SUM(i."amountPaidMinor" - i."taxMinor" - i."amountRefundedMinor")::float
            FROM pro_invoices i JOIN c c2 ON c2.id = i."userId" WHERE c2.country = c.country) AS revenue
        FROM c GROUP BY c.country`);
      const byCountry = countryRows(onbRows, cohortRows);

      const series = await this.q<{ d: string; signups: bigint; trials: bigint; ended: bigint; paid: bigint }>(Prisma.sql`
        WITH s AS (
          SELECT to_char(u."createdAt" AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS d, 1 AS signups, 0 AS trials, 0 AS ended, 0 AS paid
            FROM "User" u WHERE ${learner()} AND u."createdAt" >= ${since}
          UNION ALL
          SELECT to_char(s."trialStart" AT TIME ZONE 'UTC', 'YYYY-MM-DD'), 0, 1, 0, 0
            FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId" WHERE ${learner()} AND s."trialStart" >= ${since}
          UNION ALL
          SELECT to_char(s."trialEnd" AT TIME ZONE 'UTC', 'YYYY-MM-DD'), 0, 0, 1, 0
            FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
            WHERE ${learner()} AND s."trialStart" IS NOT NULL AND s."trialEnd" >= ${since} AND s."trialEnd" < now()
          UNION ALL
          SELECT to_char(MIN(i."paidAt") AT TIME ZONE 'UTC', 'YYYY-MM-DD'), 0, 0, 0, 1
            FROM pro_invoices i JOIN pro_subscriptions s ON s.id = i."proSubscriptionId" JOIN "User" u ON u.id = s."userId"
            WHERE ${learner()} AND i."amountPaidMinor" > 0 GROUP BY i."proSubscriptionId" HAVING MIN(i."paidAt") >= ${since}
        )
        SELECT d, SUM(signups) AS signups, SUM(trials) AS trials, SUM(ended) AS ended, SUM(paid) AS paid FROM s GROUP BY d`);
      const byDay = new Map(series.map((r) => [r.d, r]));

      const trials = await this.q<{
        user_id: string;
        name: string | null;
        avatar: string | null;
        plan: string;
        provider: string;
        trial_end: Date | null;
        cancelling: boolean;
        started: Date | null;
      }>(Prisma.sql`
        SELECT s."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar, s.plan::text AS plan,
          s.provider::text AS provider, s."trialEnd" AS trial_end, s."cancelAtPeriodEnd" AS cancelling, s."trialStart" AS started
        FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
        WHERE ${learner()} AND s.status = 'TRIALING' ORDER BY s."trialEnd" ASC NULLS LAST LIMIT 50`);

      const ended = await this.q<{
        user_id: string;
        name: string | null;
        avatar: string | null;
        plan: string;
        status: string;
        has_paid: boolean;
        trial_end: Date;
        cancelled_at: Date | null;
      }>(Prisma.sql`
        SELECT s."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar, s.plan::text AS plan,
          s.status::text AS status, s."hasPaid" AS has_paid, s."trialEnd" AS trial_end, s."canceledAt" AS cancelled_at
        FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
        WHERE ${learner()} AND s."trialStart" IS NOT NULL AND s."trialEnd" < now()
        ORDER BY s."trialEnd" DESC LIMIT 12`);

      const signups = await this.q<{
        id: string;
        name: string | null;
        avatar: string | null;
        created_at: Date;
        stage: SignupStage;
        gated: boolean;
      }>(Prisma.sql`
        SELECT u.id, u."fullName" AS name, u."avatarUrl" AS avatar, u."createdAt" AS created_at,
          u."createdAt" >= ${gate} AS gated,
          ${STAGE} AS stage
        FROM "User" u WHERE ${learner()} ORDER BY u."createdAt" DESC LIMIT 15`);

      // Where this window's signups stand now.
      const stageRows = await this.q<{ stage: SignupStage; c: bigint }>(Prisma.sql`
        SELECT ${STAGE} AS stage, COUNT(*) AS c FROM "User" u
        WHERE ${learner()} AND u."createdAt" >= ${since} AND u."createdAt" < ${nowD} GROUP BY 1`);
      const stages = (['PAYING', 'TRIAL', 'TRIAL_ENDED', 'IN_APP_FREE', 'AT_PAYWALL', 'ONBOARDING'] as SignupStage[]).map((k) => ({
        stage: k,
        count: n(stageRows.find((r) => r.stage === k)?.c),
      }));

      // ── leaks ──
      // 1) The paywall showed "you're in" but no subscription exists.
      const lost = await this.q<{ user_id: string; name: string | null; avatar: string | null; at: Date; plan: string | null }>(Prisma.sql`
        SELECT DISTINCT ON (p."userId") p."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar,
          p."createdAt" AS at, p.plan
        FROM paywall_events p JOIN "User" u ON u.id = p."userId"
        WHERE ${learner()} AND p.type = 'PAYMENT_SUCCEEDED' AND p."createdAt" >= now() - interval '90 days'
          AND NOT EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = p."userId" AND s.status <> 'INCOMPLETE')
        ORDER BY p."userId", p."createdAt" DESC`);
      // 2) Accounts made after the trial gate that learn on later days with no trial.
      const [freeRow] = await this.q<{ c: bigint }>(Prisma.sql`
        SELECT COUNT(*) AS c FROM "User" u
        WHERE ${learner()} AND u."createdAt" >= ${gate}
          AND NOT EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = u.id AND s.status <> 'INCOMPLETE')
          AND NOT EXISTS (SELECT 1 FROM onboarding_sessions o WHERE o."userId" = u.id AND o."onboardingComplete")
          AND EXISTS (SELECT 1 FROM user_daily_activity a WHERE a."userId" = u.id
            AND a.date > to_char(u."createdAt" AT TIME ZONE 'UTC', 'YYYY-MM-DD'))`);
      const freeRiders = await this.q<{ id: string; name: string | null; avatar: string | null; created_at: Date; lessons: bigint }>(Prisma.sql`
        SELECT u.id, u."fullName" AS name, u."avatarUrl" AS avatar, u."createdAt" AS created_at,
          (SELECT COALESCE(SUM(a."lessonsCompleted"), 0) FROM user_daily_activity a WHERE a."userId" = u.id) AS lessons
        FROM "User" u
        WHERE ${learner()} AND u."createdAt" >= ${gate}
          AND NOT EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = u.id AND s.status <> 'INCOMPLETE')
          AND NOT EXISTS (SELECT 1 FROM onboarding_sessions o WHERE o."userId" = u.id AND o."onboardingComplete")
          AND EXISTS (SELECT 1 FROM user_daily_activity a WHERE a."userId" = u.id
            AND a.date > to_char(u."createdAt" AT TIME ZONE 'UTC', 'YYYY-MM-DD'))
        ORDER BY u."createdAt" DESC LIMIT 10`);

      const email = await this.emailHealth();
      const payments = await this.paymentHealth();

      const face = (id: string, name: string | null, avatar: string | null) => ({ id, fullName: name ?? 'A learner', avatarUrl: avatar });
      return {
        range,
        trialGateFrom: gate,
        now: {
          paying: n(live?.paying),
          byPlan: { MONTHLY: n(live?.monthly), YEARLY: n(live?.yearly) },
          trialing: n(live?.trialing),
          endingSoon: n(live?.ending_soon),
          pastDue: n(live?.past_due),
          cancelling: n(live?.cancelling),
          trialCancelling: n(live?.trial_cancelling),
          mrrMinor: Math.round(n(mrrRow?.mrr)),
        },
        period: {
          signups: stat(cur.signups, prev.signups),
          sawPaywall: stat(cur.sawPaywall, prev.sawPaywall),
          trials: stat(cur.trials, prev.trials),
          trialsEnded: stat(cur.ended, prev.ended),
          converted: stat(cur.converted, prev.converted),
          newPaying: stat(cur.firstPaid, prev.firstPaid),
          revenueMinor: stat(cur.revenue, prev.revenue),
          signupToTrialPct: pct(cur.trials, cur.signups),
          trialToPaidPct: pct(cur.converted, cur.ended),
        },
        funnel,
        byCountry,
        stages,
        series: dayKeys(since.getTime(), now).map((d) => {
          const r = byDay.get(d);
          return { day: d, signups: n(r?.signups), trials: n(r?.trials), ended: n(r?.ended), paid: n(r?.paid) };
        }),
        trials: trials.map((t) => ({
          ...face(t.user_id, t.name, t.avatar),
          plan: t.plan,
          provider: t.provider,
          trialEnd: t.trial_end,
          startedAt: t.started,
          cancelling: t.cancelling,
        })),
        endedTrials: ended.map((t) => ({
          ...face(t.user_id, t.name, t.avatar),
          plan: t.plan,
          endedAt: t.trial_end,
          outcome: t.has_paid ? 'PAID' : t.status === 'PAST_DUE' ? 'PAYMENT_FAILING' : 'DID_NOT_PAY',
        })),
        signups: signups.map((s) => ({ ...face(s.id, s.name, s.avatar), createdAt: s.created_at, stage: s.stage, gated: s.gated })),
        leaks: {
          lostCheckouts: lost.map((l) => ({ ...face(l.user_id, l.name, l.avatar), at: l.at, plan: l.plan })),
          freeRiders: n(freeRow?.c),
          freeRiderSample: freeRiders.map((u) => ({ ...face(u.id, u.name, u.avatar), createdAt: u.created_at, lessons: n(u.lessons) })),
        },
        email,
        payments,
      };
    });
  }

  /**
   * Every checkout that went wrong in the last 14 days, from the server's own
   * record of each card submitted (pro_checkout_attempts), not from what the
   * app managed to report: a learner who closes the app during the bank check
   * sends nothing, but their attempt is still here. Plus renewals that
   * failed, card forms that never loaded, and whether Stripe's webhook is
   * reaching the server at all (founder, 2026-12-14: "I should know in the
   * admin when an issue in the payment arises").
   */
  async paymentHealth() {
    const attempts = await this.q<{
      id: string;
      user_id: string;
      name: string | null;
      avatar: string | null;
      at: Date;
      plan: string;
      trial: boolean;
      status: string;
      error_code: string | null;
      decline_code: string | null;
      reached_stripe: boolean;
      has_sub: boolean;
      has_pro: boolean;
    }>(Prisma.sql`
      SELECT a.id, a."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar, a."createdAt" AS at,
        a.plan::text AS plan, a.trial, a.status::text AS status, a."lastErrorCode" AS error_code,
        a."lastDeclineCode" AS decline_code,
        (a."stripeSetupIntentId" IS NOT NULL OR a."stripeSubscriptionId" IS NOT NULL) AS reached_stripe,
        EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = a."userId" AND s.status <> 'INCOMPLETE') AS has_sub,
        EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = a."userId"
          AND s.status IN ('TRIALING', 'ACTIVE', 'PAST_DUE') AND s."createdAt" >= a."createdAt") AS has_pro
      FROM pro_checkout_attempts a JOIN "User" u ON u.id = a."userId"
      WHERE ${learner()} AND a.provider = 'STRIPE' AND a."createdAt" >= now() - interval '14 days'
      ORDER BY a."createdAt" DESC LIMIT 200`);

    const formFails = await this.q<{ user_id: string | null; name: string | null; avatar: string | null; at: Date; plan: string | null; code: string | null }>(Prisma.sql`
      SELECT p."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar, p."createdAt" AS at, p.plan::text AS plan,
        p."errorCode" AS code
      FROM paywall_events p LEFT JOIN "User" u ON u.id = p."userId"
      WHERE p.type = 'CARD_ERROR' AND p."errorCode" = 'element_load_failed' AND p."createdAt" >= now() - interval '14 days'
      ORDER BY p."createdAt" DESC LIMIT 20`);

    const renewals = await this.q<{ user_id: string; name: string | null; avatar: string | null; at: Date; plan: string; grace_until: Date | null; has_paid: boolean }>(Prisma.sql`
      SELECT s."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar, s."updatedAt" AS at, s.plan::text AS plan,
        s."graceUntil" AS grace_until, s."hasPaid" AS has_paid
      FROM pro_subscriptions s JOIN "User" u ON u.id = s."userId"
      WHERE ${learner()} AND s.status = 'PAST_DUE' AND s."updatedAt" >= now() - interval '14 days'
      ORDER BY s."updatedAt" DESC LIMIT 50`);

    const [hook] = await this.q<{ last_at: Date | null; week: bigint }>(Prisma.sql`
      SELECT MAX("receivedAt") AS last_at, COUNT(*) FILTER (WHERE "receivedAt" >= now() - interval '7 days') AS week
      FROM processed_webhook_events WHERE provider = 'STRIPE_PRO'`);

    type Kind = 'LOST_TRIAL' | 'BANK_CHECK_UNFINISHED' | 'DECLINED' | 'CHECKOUT_ERROR' | 'RENEWAL_FAILED' | 'FORM_DID_NOT_LOAD';
    const face = (id: string | null, name: string | null, avatar: string | null) => ({
      id,
      fullName: name ?? 'A learner',
      avatarUrl: avatar,
    });
    const DECLINES = new Set(['card_declined', 'insufficient_funds', 'expired_card', 'incorrect_cvc', 'authentication_required', 'setup_intent_authentication_failure', 'payment_intent_authentication_failure']);
    const issues: { kind: Kind; at: Date; user: ReturnType<typeof face>; plan: string | null; trial: boolean | null; detail: string | null }[] = [];

    for (const a of attempts) {
      // Fixed since (they started a trial or paid afterwards): not an open problem.
      if (a.has_pro) continue;
      let kind: Kind | null = null;
      if (a.status === 'SUCCEEDED') kind = a.has_sub ? null : 'LOST_TRIAL';
      else if (a.status === 'FAILED') {
        kind = a.decline_code || DECLINES.has(a.error_code ?? '') ? 'DECLINED' : 'CHECKOUT_ERROR';
      } else if (a.reached_stripe) kind = 'BANK_CHECK_UNFINISHED';
      else kind = 'CHECKOUT_ERROR';
      if (!kind) continue;
      issues.push({
        kind,
        at: a.at,
        user: face(a.user_id, a.name, a.avatar),
        plan: a.plan,
        trial: a.trial,
        detail: a.decline_code ?? (a.status === 'FAILED' ? a.error_code : null),
      });
    }
    for (const f of formFails) {
      issues.push({ kind: 'FORM_DID_NOT_LOAD', at: f.at, user: face(f.user_id, f.name, f.avatar), plan: f.plan, trial: null, detail: null });
    }
    for (const r of renewals) {
      issues.push({
        kind: 'RENEWAL_FAILED',
        at: r.at,
        user: face(r.user_id, r.name, r.avatar),
        plan: r.plan,
        trial: !r.has_paid,
        detail: r.grace_until ? `access until ${r.grace_until.toISOString()}` : null,
      });
    }
    issues.sort((x, y) => y.at.getTime() - x.at.getTime());

    // One person retrying is one problem: count people, newest attempt shown.
    const seen = new Set<string>();
    const unique = issues.filter((i) => {
      const key = `${i.kind}:${i.user.id ?? i.at.toISOString()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    const reachedStripe7d = attempts.filter((a) => a.reached_stripe && a.at.getTime() >= Date.now() - 7 * DAY).length;
    const lastHook = hook?.last_at ?? null;
    const configured = !!process.env.STRIPE_PRO_WEBHOOK_SECRET;
    // Stripe always sends events for a submitted card: none for a week after
    // submits means the webhook isn't reaching the server.
    const webhookOk = configured && (reachedStripe7d === 0 || (!!lastHook && lastHook.getTime() >= Date.now() - 7 * DAY));

    const counts = unique.reduce<Record<string, number>>((acc, i) => {
      acc[i.kind] = (acc[i.kind] ?? 0) + 1;
      return acc;
    }, {});
    return {
      ok: webhookOk && !counts.LOST_TRIAL && !counts.CHECKOUT_ERROR,
      webhook: { configured, ok: webhookOk, lastAt: lastHook, received7d: n(hook?.week) },
      counts,
      issues: unique.slice(0, 40),
    };
  }

  /** Is outgoing email working? The last week of every email Teyro tried to send. */
  async emailHealth() {
    const [r] = await this.q<{ sent: bigint; failed: bigint; last_sent: Date | null; last_failed: Date | null }>(Prisma.sql`
      SELECT
        COUNT(*) FILTER (WHERE status = 'SENT' AND "sentAt" >= now() - interval '7 days') AS sent,
        COUNT(*) FILTER (WHERE status = 'FAILED' AND "failedAt" >= now() - interval '7 days') AS failed,
        MAX("sentAt") AS last_sent,
        MAX("failedAt") AS last_failed
      FROM email_logs WHERE "createdAt" >= now() - interval '60 days'`);
    const errors = await this.q<{ error: string | null; c: bigint }>(Prisma.sql`
      SELECT error, COUNT(*) AS c FROM email_logs
      WHERE status = 'FAILED' AND "failedAt" >= now() - interval '7 days'
      GROUP BY 1 ORDER BY 2 DESC LIMIT 3`);
    const failed = n(r?.failed);
    const lastSent = r?.last_sent ?? null;
    const lastFailed = r?.last_failed ?? null;
    const broken = failed > 0 && (!lastSent || (!!lastFailed && lastFailed > lastSent));
    return {
      ok: !broken,
      sent7d: n(r?.sent),
      failed7d: failed,
      lastSentAt: lastSent,
      lastFailedAt: lastFailed,
      errors: errors.map((e) => ({ message: e.error ?? 'unknown', count: n(e.c) })),
    };
  }
}
