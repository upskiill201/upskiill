import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { createHmac, timingSafeEqual } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { asTier } from '../pro/pricing-tiers';
import { bountyCents, PARTNERS, partnerByCode, type Partner } from './partners';

const DAY = 86_400_000;
const CACHE_MS = 60_000;
/** Daily table length on the dashboard. */
const DAYS = 30;
const SITE = 'https://teyro.app';

interface Row {
  signed_up: Date;
  src: string | null;
  trial_at: Date | null;
  paid_at: Date | null;
  paid_plan: 'MONTHLY' | 'YEARLY' | null;
  paid_tier: string | null;
}

/**
 * What a creator partner has brought in: link visits, sign-ups, trials and
 * paying learners. Counts only — a creator never sees who the learners are.
 */
@Injectable()
export class PartnerService {
  private cache = new Map<string, { at: number; value: unknown }>();

  constructor(private readonly prisma: PrismaService) {}

  /**
   * The dashboard key: derived, not stored, so nothing needs setting up per
   * creator. Rotating PARTNER_LINK_SECRET (or JWT_SECRET when unset) changes
   * every creator's link.
   */
  keyFor(code: string): string {
    const secret = process.env.PARTNER_LINK_SECRET || process.env.JWT_SECRET;
    if (!secret) throw new Error('PARTNER_LINK_SECRET / JWT_SECRET is not set');
    return createHmac('sha256', secret).update(`partner:${code}`).digest('base64url').slice(0, 24);
  }

  private keyMatches(code: string, key: string | undefined): boolean {
    if (!key) return false;
    const want = Buffer.from(this.keyFor(code));
    const got = Buffer.from(key);
    return want.length === got.length && timingSafeEqual(want, got);
  }

  /** HQ: every partner's tracked link and private dashboard link. */
  links() {
    return PARTNERS.map((p) => ({
      code: p.code,
      name: p.name,
      trackedLink: `${SITE}/${p.code}`,
      dashboardLink: `${SITE}/partners/${p.code}?key=${this.keyFor(p.code)}`,
    }));
  }

  /** Public, but only with the partner's key. Unknown code and wrong key look the same. */
  async statsWithKey(code: string, key: string | undefined, tzOffsetMin = 0) {
    const partner = partnerByCode(code);
    if (!partner || !this.keyMatches(partner.code, key)) throw new NotFoundException();
    return this.stats(partner, tzOffsetMin);
  }

  async stats(partner: Partner, tzOffsetMin = 0) {
    const k = `${partner.code}:${tzOffsetMin}`;
    const hit = this.cache.get(k);
    if (hit && Date.now() - hit.at < CACHE_MS) return hit.value;

    const from = new Date(partner.startsAt);
    const source = `${partner.code}:%`;
    const step = `lp_${partner.code}`;

    const [rows, clicks] = await Promise.all([
      this.prisma.$queryRaw<Row[]>(Prisma.sql`
        WITH att AS (
          SELECT e."userId" AS uid,
            MIN(COALESCE(e."clientTs", e."createdAt")) AS first_seen,
            (ARRAY_AGG(split_part(e.source, ':', 2) ORDER BY e."createdAt"))[1] AS src
          FROM onboarding_events e
          WHERE e."userId" IS NOT NULL AND e.source LIKE ${source}
          GROUP BY 1
        )
        SELECT u."createdAt" AS signed_up, att.src,
          (SELECT MIN(s."trialStart") FROM pro_subscriptions s
            WHERE s."userId" = att.uid AND s."trialStart" IS NOT NULL) AS trial_at,
          fp."paidAt" AS paid_at, fp.plan::text AS paid_plan, fp."pricingTier" AS paid_tier
        FROM att
        JOIN "User" u ON u.id = att.uid
        LEFT JOIN LATERAL (
          SELECT i."paidAt", i.plan, ps."pricingTier" FROM pro_invoices i
          LEFT JOIN pro_subscriptions ps ON ps.id = i."proSubscriptionId"
          WHERE i."userId" = att.uid AND i."amountPaidMinor" > 0
            AND i."amountRefundedMinor" + i."amountDisputedMinor" < i."amountPaidMinor"
          ORDER BY i."paidAt" ASC LIMIT 1
        ) fp ON true
        -- Their click came before the account (existing learners who tap the
        -- link are not new sign-ups). Events are sent in batches, so a little slack.
        WHERE u."createdAt" >= att.first_seen - interval '15 minutes'
          AND u."createdAt" >= ${from}`),
      this.prisma.$queryRaw<{ a: string; at: Date }[]>(Prisma.sql`
        SELECT "anonymousId" AS a, MIN("createdAt") AS at FROM onboarding_events
        WHERE step = ${step} AND type = 'VIEW' GROUP BY 1 HAVING MIN("createdAt") >= ${from}`),
    ]);

    const shift = tzOffsetMin * 60_000;
    const dayOf = (d: Date) => new Date(d.getTime() - shift).toISOString().slice(0, 10);
    const todayLocal = Math.floor((Date.now() - shift) / DAY) * DAY;
    const keys: string[] = [];
    for (let i = 0; i < DAYS; i++) keys.push(new Date(todayLocal - i * DAY).toISOString().slice(0, 10));
    const days = new Map(keys.map((d) => [d, { day: d, visits: 0, signups: 0, trials: 0, paid: 0 }]));
    const bump = (d: Date | null, f: 'visits' | 'signups' | 'trials' | 'paid') => {
      const row = d ? days.get(dayOf(d)) : undefined;
      if (row) row[f] += 1;
    };

    const totals = { visits: clicks.length, signups: 0, trials: 0, paidMonthly: 0, paidYearly: 0 };
    let earnedCents = 0;
    const platforms = new Map<string, number>();
    for (const c of clicks) bump(c.at, 'visits');
    for (const r of rows) {
      totals.signups += 1;
      bump(r.signed_up, 'signups');
      const src = r.src || 'other';
      platforms.set(src, (platforms.get(src) ?? 0) + 1);
      if (r.trial_at) {
        totals.trials += 1;
        bump(r.trial_at, 'trials');
      }
      if (r.paid_plan) {
        if (r.paid_plan === 'YEARLY') totals.paidYearly += 1;
        else totals.paidMonthly += 1;
        earnedCents += bountyCents(partner, r.paid_plan, asTier(r.paid_tier));
        bump(r.paid_at, 'paid');
      }
    }

    const value = {
      partner: { code: partner.code, name: partner.name, since: partner.startsAt },
      trackedLink: `${SITE}/${partner.code}`,
      bounty: { monthlyCents: partner.bountyMonthlyCents, yearlyCents: partner.bountyYearlyCents },
      totals: {
        ...totals,
        paid: totals.paidMonthly + totals.paidYearly,
        earnedCents,
      },
      signupsByPlatform: [...platforms.entries()].map(([platform, signups]) => ({ platform, signups })).sort((a, b) => b.signups - a.signups),
      days: [...days.values()],
      updatedAt: new Date().toISOString(),
    };
    this.cache.set(k, { at: Date.now(), value });
    return value;
  }
}
