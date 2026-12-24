import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PRO_FOUNDING_OFFER } from '../pro/pro.config';
import { toRange, type InsightRange, type Stat } from './admin-insights.service';
import { buildConversion, daysBefore, type ConversionRow } from './admin-conversion';
import { internalEmails } from './internal-emails';

/**
 * Growth pages also offer "today" (founder, 2026-12-04): from midnight in the
 * viewer's own timezone until now, compared with the same hours yesterday,
 * charted hour by hour.
 */
export type GrowthRange = InsightRange | 'today';

export function toGrowthRange(v: unknown): GrowthRange {
  return v === 'today' ? 'today' : toRange(v);
}

/** Minutes behind UTC, as the browser's getTimezoneOffset() gives it. */
export function toTzOffset(v: unknown): number {
  const m = Math.round(Number(v));
  return Number.isFinite(m) ? Math.max(-840, Math.min(840, m)) : 0;
}

interface GrowthWindow {
  from: Date;
  to: Date;
  prevFrom: Date;
  prevTo: Date;
  /** Chart buckets: "YYYY-MM-DD" days, or ISO hour starts for today. */
  hourly: boolean;
}

/**
 * Teyro HQ — growth: who finishes onboarding (and where and why the rest
 * stop), and what the paywall, trials and Pro subscriptions do with them.
 *
 * Sources, all real:
 *   onboarding_events      every onboarding screen view, answer, quit and
 *                          resume, per device (anonymousId), userId back-
 *                          filled at signup. Never the name or free text.
 *   paywall_events         every paywall view, close, plan pick, sheet,
 *                          payment and offer, per moment
 *   pro_checkout_attempts  each press of "Start my trial" / "Subscribe"
 *   pro_subscriptions      the subscription state machine
 *   pro_invoices           every Pro payment that moved money
 *   exit_survey_responses  "why are you leaving?"
 *   pro_offers             the once-ever exit discount
 *   pro_billing_events     the audit trail behind each subscriber's timeline
 *
 * Onboarding numbers are cohorts: devices that STARTED in the range, followed
 * through everything they did since (so a device that started on the last
 * day still counts its signup the day after). Raw SQL, like the insights
 * service, to keep the backend's type check under the heap limit.
 */

const DAY = 86_400_000;
const CACHE_MS = 60_000;

const n = (v: unknown) => (v === null || v === undefined ? 0 : Number(v));
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);
const change = (cur: number, prev: number) => (prev <= 0 ? (cur > 0 ? 100 : 0) : Math.round(((cur - prev) / prev) * 100));
const stat = (value: number, prev: number): Stat => ({ value, prev, deltaPct: change(value, prev) });
const dayKey = (d: Date) => d.toISOString().slice(0, 10);

function dayKeys(fromMs: number, toMs = Date.now()): string[] {
  const out: string[] = [];
  const f = new Date(fromMs);
  for (let t = Date.UTC(f.getUTCFullYear(), f.getUTCMonth(), f.getUTCDate()); t <= toMs; t += DAY) out.push(dayKey(new Date(t)));
  return out;
}

export function windowOf(range: GrowthRange, tzOffsetMin: number, nowMs = Date.now()): GrowthWindow {
  const to = new Date(nowMs);
  if (range === 'today') {
    const shift = tzOffsetMin * 60_000;
    const localMidnight = Math.floor((nowMs - shift) / DAY) * DAY;
    const from = new Date(localMidnight + shift);
    return { from, to, prevFrom: new Date(from.getTime() - DAY), prevTo: new Date(nowMs - DAY), hourly: true };
  }
  const from = new Date(nowMs - range * DAY);
  return { from, to, prevFrom: new Date(from.getTime() - range * DAY), prevTo: from, hourly: false };
}

const HOUR = 3_600_000;
/** Every hour start from `fromMs` (floored) to `toMs`, as ISO strings. */
function hourKeys(fromMs: number, toMs: number): string[] {
  const out: string[] = [];
  for (let t = Math.floor(fromMs / HOUR) * HOUR; t <= toMs; t += HOUR) out.push(new Date(t).toISOString().slice(0, 13) + ':00:00Z');
  return out;
}

/**
 * Campaign landing pages (e.g. /money) log into onboarding_events
 * too (steps prefixed `lp_`, lib/acquisition/campaign.ts) so one device can be
 * followed from an Instagram bio into the app. They are not onboarding
 * screens: the onboarding funnel leaves them out, the campaign funnel reads them.
 */
const IN_ONBOARDING = Prisma.sql`left(step, 3) <> 'lp_'`;

/**
 * A website view by someone who already had an account (a learner reading the
 * blog while signed in) is not a visitor to convert. Sign-up back-fills userId
 * onto the device's earlier events, so "had a userId" isn't enough: the
 * account must predate the view (15 min slack for batched events).
 */
const NOT_A_MEMBER = (alias: string) => Prisma.sql`NOT EXISTS (
  SELECT 1 FROM "User" u WHERE u.id = ${Prisma.raw(`${alias}."userId"`)}
    AND u."createdAt" < ${Prisma.raw(`${alias}."createdAt"`)} - interval '15 minutes')`;

/** The cohort of devices whose first onboarding event falls in [from, to). */
const cohort = (from: Date, to: Date) => Prisma.sql`
  cohort AS (
    SELECT "anonymousId" AS a FROM onboarding_events WHERE ${IN_ONBOARDING}
    GROUP BY 1 HAVING MIN("createdAt") >= ${from} AND MIN("createdAt") < ${to}
  ),
  ev AS (SELECT e.* FROM onboarding_events e JOIN cohort c ON c.a = e."anonymousId" WHERE ${IN_ONBOARDING})`;

/** Live paid subscriptions: what MRR and "subscribers" count. */
const LIVE_PAID = Prisma.sql`s.status IN ('ACTIVE', 'PAST_DUE') AND s."hasPaid" = true
  AND (s.status = 'ACTIVE' OR s."graceUntil" > now())`;

interface Headline {
  started: bigint;
  got_started: bigint;
  picked: bigint;
  committed: bigint;
  gift: bigint;
  gift_opened: bigint;
  saw_paywall: bigint;
  name_skipped: bigint;
  logins: bigint;
  lesson_started: bigint;
  lesson_done: bigint;
  taste_started: bigint;
  taste_done: bigint;
  signed_up: bigint;
  completed: bigint;
  resumed: bigint;
  went_pro: bigint;
}

/**
 * Screens in the order people meet them. These three moved behind the paywall
 * on 2026-12-23 but keep their old stored numbers.
 */
const AFTER_PAYWALL_SCREENS = ['character', 'class', 'source'];
function inScreenOrder<T extends { step: string; idx: number | null }>(rows: T[]): T[] {
  const place = (r: T) => {
    const i = AFTER_PAYWALL_SCREENS.indexOf(r.step);
    if (i >= 0) return 25.1 + i / 10; // after 'result' (25), before 'install' and 'enter'
    return r.idx ?? Number.MAX_SAFE_INTEGER;
  };
  return [...rows].sort((a, b) => place(a) - place(b));
}

@Injectable()
export class AdminGrowthService {
  private cache = new Map<string, { at: number; value: unknown }>();

  constructor(private readonly prisma: PrismaService) {}

  /** Drop cached pages (after a pool run is worked out or posted). */
  forget() {
    this.cache.clear();
  }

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

  /* ─── Onboarding ──────────────────────────────────────────────────────── */

  private headline(from: Date, to: Date) {
    return this.q<Headline>(Prisma.sql`
      WITH ${cohort(from, to)}
      SELECT
        (SELECT COUNT(*) FROM cohort) AS started,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'VIEW' AND step IN ('intro', 'learn', 'name')) AS got_started,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'VIEW' AND step = 'name') AS picked,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'ANSWER' AND step = 'commit') AS committed,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'VIEW' AND step = 'chest') AS gift,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'chest') AS gift_opened,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'VIEW' AND step = 'paywall') AS saw_paywall,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'name' AND "answerValue" = 'skipped') AS name_skipped,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'login') AS logins,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'LESSON_START') AS lesson_started,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'LESSON_DONE') AS lesson_done,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'LESSON_START' AND step = 'lesson') AS taste_started,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'LESSON_DONE' AND step = 'lesson') AS taste_done,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'SIGNUP') AS signed_up,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'COMPLETE') AS completed,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'RESUME') AS resumed,
        COUNT(DISTINCT "anonymousId") FILTER (WHERE type = 'PAYWALL' AND "answerValue" = 'pro') AS went_pro
      FROM ev`).then((r) => r[0]);
  }

  /**
   * Everyone who opened onboarding, followed to the trial and the money: the
   * one report behind the Overview and the top of the Onboarding page.
   *
   * Left out, because they were never there to be converted: the team, and
   * anyone whose account is older than their visit (a learner logging in on a
   * new phone). Trials are real subscriptions, not what the page reported.
   */
  conversion(range: GrowthRange, tzOffsetMin = 0) {
    return this.cached(`conversion:${range}:${tzOffsetMin}`, async () => {
      const w = windowOf(range, tzOffsetMin);
      const [latest] = await this.q<{ version: string; at: Date }>(Prisma.sql`
        SELECT "answerValue" AS version, MIN("createdAt") AS at FROM onboarding_events
        WHERE type = 'VIEW' AND "answerKey" = 'flow' AND "answerValue" IS NOT NULL
        GROUP BY 1 ORDER BY 2 DESC LIMIT 1`);
      const release = latest ? { version: latest.version, at: new Date(latest.at) } : null;
      // Six extra days so the first point of the weekly line has a full week.
      let since = w.prevFrom.getTime() - 6 * DAY;
      if (release) since = Math.min(since, release.at.getTime() - daysBefore(release.at, w.to) * DAY);

      const found = await this.q<ConversionRow & { existing: boolean; team: boolean }>(Prisma.sql`
        WITH d AS (
          SELECT "anonymousId" AS a, MIN("createdAt") AS started,
            (ARRAY_AGG("userId" ORDER BY "createdAt" DESC) FILTER (WHERE "userId" IS NOT NULL))[1] AS user_id,
            MIN("createdAt") FILTER (WHERE type = 'VIEW' AND step = 'name') AS picked,
            MIN("createdAt") FILTER (WHERE type = 'VIEW' AND step = 'save') AS reached_signup,
            MIN("createdAt") FILTER (WHERE type = 'SIGNUP') AS signed,
            MIN("createdAt") FILTER (WHERE type = 'VIEW' AND step = 'paywall') AS paywall,
            MIN("answerValue") FILTER (WHERE type = 'VIEW' AND "answerKey" = 'flow') AS flow,
            (ARRAY_AGG(device ORDER BY "createdAt") FILTER (WHERE device IS NOT NULL))[1] AS device,
            (ARRAY_AGG(country ORDER BY "createdAt") FILTER (WHERE country IS NOT NULL))[1] AS country,
            (ARRAY_AGG(source ORDER BY "createdAt") FILTER (WHERE source IS NOT NULL))[1] AS source,
            (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'goal'))[1] AS goal,
            (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'courseId'))[1] AS course,
            BOOL_OR(type = 'ANSWER' AND "answerKey" = 'login') AS login
          FROM onboarding_events WHERE ${IN_ONBOARDING}
          GROUP BY 1 HAVING MIN("createdAt") >= ${new Date(since)} AND MIN("createdAt") < ${w.to}
        )
        SELECT d.a, d.user_id, d.started, d.picked, d.reached_signup, d.signed, d.paywall, d.flow, d.device, d.country,
          d.source, d.goal, d.course, pe.tapped, pe.typed, pe.card, ps.trial, COALESCE(ps.paid, false) AS paid,
          (COALESCE(u."createdAt" < d.started - interval '15 minutes', false) OR (d.login AND d.signed IS NULL)) AS existing,
          COALESCE(u.role <> 'STUDENT' OR u."hasCreatorAccess" OR lower(u.email) = ANY(${internalEmails()}::text[]), false) AS team
        FROM d
        LEFT JOIN "User" u ON u.id = d.user_id
        LEFT JOIN LATERAL (
          SELECT
            MIN(p."createdAt") FILTER (WHERE p.type IN ('CTA_TAP', 'SHEET_OPEN', 'MOBILE_MONEY_OPEN')) AS tapped,
            MIN(p."createdAt") FILTER (WHERE p.type = 'CARD_STARTED') AS typed,
            MIN(p."createdAt") FILTER (WHERE p.type = 'PAYMENT_SUBMIT') AS card
          FROM paywall_events p WHERE p."userId" = d.user_id AND p."createdAt" >= d.started
        ) pe ON true
        LEFT JOIN LATERAL (
          SELECT MIN(s."createdAt") AS trial, BOOL_OR(s."hasPaid") AS paid
          FROM pro_subscriptions s WHERE s."userId" = d.user_id AND s.status <> 'INCOMPLETE'
        ) ps ON true`);

      const people = found.filter((r) => !r.team && !r.existing);
      const inWindow = (r: ConversionRow) => r.started >= w.from && r.started < w.to;
      const report = buildConversion(people, w, tzOffsetMin, release);

      const courseIds = report.segments.course.map((s) => s.key).filter(Boolean);
      const titles = courseIds.length
        ? await this.q<{ id: string; title: string }>(Prisma.sql`SELECT id, title FROM "Course" WHERE id IN (${Prisma.join(courseIds)})`)
        : [];
      return {
        range,
        ...report,
        courseTitles: Object.fromEntries(titles.map((t) => [t.id, t.title])),
        leftOut: {
          existing: found.filter((r) => inWindow(r) && r.existing && !r.team).length,
          team: found.filter((r) => inWindow(r) && r.team).length,
        },
      };
    });
  }

  onboarding(range: GrowthRange, tzOffsetMin = 0) {
    return this.cached(`onboarding:${range}:${range === 'today' ? tzOffsetMin : ''}`, async () => {
      const w = windowOf(range, tzOffsetMin);
      const now = w.to;
      const since = w.from;
      const bucket = w.hourly ? Prisma.sql`'hour'` : Prisma.sql`'day'`;
      const bucketFmt = w.hourly ? Prisma.sql`'YYYY-MM-DD"T"HH24:00:00"Z"'` : Prisma.sql`'YYYY-MM-DD'`;

      const [cur, prev, screens, quitReasons, quitSteps, segments, startedByDay, completedByDay, signupMethods, paths] =
        await Promise.all([
          this.headline(since, now),
          this.headline(w.prevFrom, w.prevTo),
          this.q<{ step: string; idx: number | null; reached: bigint; stopped: bigint; median_ms: number | null; backs: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)},
            reach AS (
              SELECT step, MIN("stepIndex") AS idx, COUNT(DISTINCT "anonymousId") AS reached
              FROM ev WHERE type = 'VIEW' GROUP BY step
            ),
            timing AS (
              SELECT step, percentile_cont(0.5) WITHIN GROUP (ORDER BY ms) AS median_ms,
                COUNT(*) FILTER (WHERE type = 'BACK') AS backs
              FROM ev WHERE (type = 'ANSWER' AND ms IS NOT NULL) OR type = 'BACK' GROUP BY step
            ),
            last_view AS (
              SELECT DISTINCT ON ("anonymousId") "anonymousId", step
              FROM ev WHERE type = 'VIEW' ORDER BY "anonymousId", "createdAt" DESC
            ),
            -- Finished, or left on purpose to log in to an account they already
            -- have ("I already have an account"): neither is a drop-off.
            done AS (
              SELECT DISTINCT "anonymousId" FROM ev
              WHERE type = 'COMPLETE' OR (type = 'ANSWER' AND "answerKey" = 'login')
            ),
            stopped AS (
              SELECT l.step, COUNT(*) AS stopped FROM last_view l
              WHERE NOT EXISTS (SELECT 1 FROM done d WHERE d."anonymousId" = l."anonymousId")
              GROUP BY l.step
            )
            SELECT r.step, r.idx, r.reached, COALESCE(s.stopped, 0) AS stopped, t.median_ms, COALESCE(t.backs, 0) AS backs
            FROM reach r LEFT JOIN stopped s USING (step) LEFT JOIN timing t USING (step)
            ORDER BY r.idx NULLS LAST, r.reached DESC`),
          this.q<{ reason: string; c: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)}
            SELECT COALESCE(reason, 'no answer') AS reason, COUNT(*) AS c FROM ev WHERE type = 'QUIT'
            GROUP BY 1 ORDER BY 2 DESC`),
          this.q<{ step: string; c: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)}
            SELECT step, COUNT(*) AS c FROM ev WHERE type = 'QUIT' GROUP BY 1 ORDER BY 2 DESC LIMIT 8`),
          this.q<{ dim: string; v: string | null; people: bigint; signed: bigint; done: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)},
            person AS (
              SELECT "anonymousId" AS a,
                (ARRAY_AGG(device ORDER BY "createdAt") FILTER (WHERE device IS NOT NULL))[1] AS device,
                (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'source'))[1] AS source,
                (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'goal'))[1] AS goal,
                (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'courseId'))[1] AS course,
                BOOL_OR(type = 'SIGNUP') AS signed_up,
                BOOL_OR(type = 'COMPLETE') AS completed
              FROM ev GROUP BY 1
            )
            SELECT 'device' AS dim, device AS v, COUNT(*) AS people, COUNT(*) FILTER (WHERE signed_up) AS signed, COUNT(*) FILTER (WHERE completed) AS done FROM person GROUP BY 2
            UNION ALL
            SELECT 'source', source, COUNT(*), COUNT(*) FILTER (WHERE signed_up), COUNT(*) FILTER (WHERE completed) FROM person GROUP BY 2
            UNION ALL
            SELECT 'goal', goal, COUNT(*), COUNT(*) FILTER (WHERE signed_up), COUNT(*) FILTER (WHERE completed) FROM person GROUP BY 2
            UNION ALL
            SELECT 'course', course, COUNT(*), COUNT(*) FILTER (WHERE signed_up), COUNT(*) FILTER (WHERE completed) FROM person GROUP BY 2`),
          this.q<{ d: string; c: bigint }>(Prisma.sql`
            SELECT to_char(date_trunc(${bucket}, started), ${bucketFmt}) AS d, COUNT(*) AS c
            FROM (SELECT MIN("createdAt") AS started FROM onboarding_events WHERE ${IN_ONBOARDING} GROUP BY "anonymousId") x
            WHERE started >= ${since} GROUP BY 1`),
          this.q<{ d: string; c: bigint }>(Prisma.sql`
            SELECT to_char(date_trunc(${bucket}, "createdAt"), ${bucketFmt}) AS d, COUNT(DISTINCT "anonymousId") AS c
            FROM onboarding_events WHERE type = 'COMPLETE' AND "createdAt" >= ${since} GROUP BY 1`),
          this.q<{ v: string | null; c: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)}
            SELECT "answerValue" AS v, COUNT(DISTINCT "anonymousId") AS c FROM ev WHERE type = 'SIGNUP' GROUP BY 1 ORDER BY 2 DESC`),
          this.q<{ v: string | null; c: bigint }>(Prisma.sql`
            WITH ${cohort(since, now)}
            SELECT "answerValue" AS v, COUNT(DISTINCT "anonymousId") AS c FROM ev
            WHERE type = 'ANSWER' AND "answerKey" = 'experienceLevel' GROUP BY 1 ORDER BY 2 DESC`),
        ]);

      const courseIds = segments.filter((s) => s.dim === 'course' && s.v).map((s) => s.v as string);
      const titles = courseIds.length
        ? await this.q<{ id: string; title: string }>(Prisma.sql`SELECT id, title FROM "Course" WHERE id IN (${Prisma.join(courseIds)})`)
        : [];
      const titleOf = new Map(titles.map((t) => [t.id, t.title]));

      const started = n(cur.started);
      const dim = (d: string, label: (v: string | null) => string) =>
        segments
          .filter((s) => s.dim === d)
          .map((s) => ({
            key: s.v ?? '',
            label: label(s.v),
            people: n(s.people),
            signedUp: n(s.signed),
            completed: n(s.done),
            completionPct: pct(n(s.done), n(s.people)),
          }))
          .sort((a, b) => b.people - a.people);

      const startedMap = new Map(startedByDay.map((r) => [r.d, n(r.c)]));
      const completedMap = new Map(completedByDay.map((r) => [r.d, n(r.c)]));
      const keys = w.hourly ? hourKeys(since.getTime(), now.getTime()) : dayKeys(since.getTime(), now.getTime());
      const series = keys.map((d) => ({
        day: d,
        started: startedMap.get(d) ?? 0,
        completed: completedMap.get(d) ?? 0,
      }));
      const sawPaywall = n(cur.saw_paywall);

      return {
        range,
        hourly: w.hourly,
        window: { from: since.toISOString(), to: now.toISOString() },
        totals: {
          started: stat(started, n(prev.started)),
          wentProStat: stat(n(cur.went_pro), n(prev.went_pro)),
          sawPaywall,
          paywallPct: pct(n(cur.went_pro), sawPaywall),
          giftOpened: n(cur.gift_opened),
          gift: n(cur.gift),
          nameSkipped: n(cur.name_skipped),
          logins: n(cur.logins),
          lessonStarted: n(cur.lesson_started),
          lessonDone: n(cur.lesson_done),
          signedUp: stat(n(cur.signed_up), n(prev.signed_up)),
          completed: stat(n(cur.completed), n(prev.completed)),
          resumed: n(cur.resumed),
          wentPro: n(cur.went_pro),
          signupPct: pct(n(cur.signed_up), started),
          completionPct: pct(n(cur.completed), started),
          lessonFinishPct: pct(n(cur.lesson_done), n(cur.lesson_started)),
        },
        // The flow since 2026-12-23: lesson 1 opens after the trial starts, so
        // its two bars only show for days when people still met it here. Each
        // bar is "got at least this far".
        funnel: [
          { key: 'started', label: 'Opened onboarding', count: started },
          { key: 'getStarted', label: 'Tapped Get started', count: n(cur.got_started) },
          { key: 'picked', label: 'Picked a course', count: n(cur.picked) },
          { key: 'committed', label: 'Made the promise', count: n(cur.committed) },
          ...(n(cur.taste_started) > 0
            ? [
                { key: 'lessonStarted', label: 'Started lesson 1 (old flow)', count: n(cur.taste_started) },
                { key: 'lessonDone', label: 'Finished it (old flow)', count: n(cur.taste_done) },
              ]
            : []),
          { key: 'gift', label: 'Reached the gift', count: n(cur.gift) },
          { key: 'signup', label: 'Signed up', count: n(cur.signed_up) },
          { key: 'paywall', label: 'Saw the paywall', count: sawPaywall },
          { key: 'pro', label: 'Started the trial or Pro', count: n(cur.went_pro) },
          { key: 'complete', label: 'Entered the app', count: n(cur.completed) },
        ].map((f) => ({ ...f, pctOfSignups: pct(f.count, started) })),
        screens: inScreenOrder(screens).map((s) => {
          const reached = n(s.reached);
          const stopped = n(s.stopped);
          return {
            step: s.step,
            index: s.idx,
            reached,
            stopped,
            stoppedPct: pct(stopped, reached),
            medianSeconds: s.median_ms === null ? null : Math.round(Number(s.median_ms) / 100) / 10,
            backs: n(s.backs),
          };
        }),
        quitReasons: quitReasons.map((r) => ({ reason: r.reason, count: n(r.c) })),
        quitSteps: quitSteps.map((r) => ({ step: r.step, count: n(r.c) })),
        bySource: dim('source', (v) => (v === 'skipped' ? 'Skipped' : v) ?? 'Not asked or left first'),
        byGoal: dim('goal', (v) => v ?? 'Left before answering'),
        byCourse: dim('course', (v) => (v ? titleOf.get(v) ?? 'A course no longer live' : 'Left before picking')),
        byDevice: dim('device', (v) => v ?? 'unknown'),
        signupMethods: signupMethods.map((r) => ({ method: r.v ?? 'unknown', count: n(r.c) })),
        paths: paths.map((r) => ({ path: r.v ?? 'unknown', count: n(r.c) })),
        series,
      };
    });
  }

  /** The most recent onboarding devices, one row each, newest activity first. */
  async onboardingJourneys(opts: { status?: string; page: number }) {
    const size = 30;
    const offset = (opts.page - 1) * size;
    const where =
      opts.status === 'completed'
        ? Prisma.sql`WHERE p.completed`
        : opts.status === 'stopped'
          ? Prisma.sql`WHERE NOT p.completed AND p.last_seen < now() - interval '30 minutes'`
          : opts.status === 'signed_up'
            ? Prisma.sql`WHERE p.signed_up`
            : Prisma.empty;
    const rows = await this.q<{
      a: string;
      uid: string | null;
      started: Date;
      last_seen: Date;
      last_step: string | null;
      signed_up: boolean;
      completed: boolean;
      device: string | null;
      course: string | null;
      quit_reason: string | null;
      events: bigint;
      full_name: string | null;
      avatar_url: string | null;
      pro: boolean;
      total: bigint;
    }>(Prisma.sql`
      WITH p AS (
        SELECT "anonymousId" AS a, MAX("userId") AS uid, MIN("createdAt") AS started, MAX("createdAt") AS last_seen,
          (ARRAY_AGG(step ORDER BY "createdAt" DESC) FILTER (WHERE type = 'VIEW'))[1] AS last_step,
          BOOL_OR(type = 'SIGNUP') AS signed_up,
          BOOL_OR(type = 'COMPLETE') AS completed,
          (ARRAY_AGG(device ORDER BY "createdAt") FILTER (WHERE device IS NOT NULL))[1] AS device,
          (ARRAY_AGG("answerValue" ORDER BY "createdAt" DESC) FILTER (WHERE type = 'ANSWER' AND "answerKey" = 'courseId'))[1] AS course,
          (ARRAY_AGG(reason ORDER BY "createdAt" DESC) FILTER (WHERE type = 'QUIT' AND reason IS NOT NULL))[1] AS quit_reason,
          COUNT(*) AS events
        FROM onboarding_events WHERE ${IN_ONBOARDING} GROUP BY 1
      )
      SELECT p.*, u."fullName" AS full_name, u."avatarUrl" AS avatar_url,
        EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = p.uid AND s.status IN ('TRIALING', 'ACTIVE', 'PAST_DUE')) AS pro,
        COUNT(*) OVER () AS total
      FROM p LEFT JOIN "User" u ON u.id = p.uid
      ${where}
      ORDER BY p.last_seen DESC
      LIMIT ${size} OFFSET ${offset}`);
    const courseIds = [...new Set(rows.map((r) => r.course).filter((c): c is string => !!c))];
    const titles = courseIds.length
      ? await this.q<{ id: string; title: string }>(Prisma.sql`SELECT id, title FROM "Course" WHERE id IN (${Prisma.join(courseIds)})`)
      : [];
    const titleOf = new Map(titles.map((t) => [t.id, t.title]));
    return {
      page: opts.page,
      pageSize: size,
      total: n(rows[0]?.total),
      rows: rows.map((r) => ({
        anonymousId: r.a,
        userId: r.uid,
        name: r.full_name,
        avatarUrl: r.avatar_url,
        startedAt: r.started,
        lastSeenAt: r.last_seen,
        lastStep: r.last_step,
        signedUp: r.signed_up,
        completed: r.completed,
        pro: r.pro,
        device: r.device,
        course: r.course ? titleOf.get(r.course) ?? null : null,
        quitReason: r.quit_reason,
        events: n(r.events),
      })),
    };
  }

  /** One device's onboarding, event by event. */
  async onboardingJourney(anonymousId: string) {
    const events = await this.q<{
      step: string;
      type: string;
      answerKey: string | null;
      answerValue: string | null;
      ms: number | null;
      reason: string | null;
      device: string | null;
      createdAt: Date;
    }>(Prisma.sql`
      SELECT step, type, "answerKey", "answerValue", ms, reason, device, "createdAt"
      FROM onboarding_events WHERE "anonymousId" = ${anonymousId}
      ORDER BY "createdAt" ASC LIMIT 400`);
    return { anonymousId, events };
  }

  /* ─── Social campaigns (landing page → onboarding) ────────────────────── */

  /**
   * One campaign's funnel, day by day in the viewer's timezone. A device
   * counts on the day it first saw the landing page and is followed through
   * everything it did after (so a sign-up the next morning still counts for
   * the day they landed). Split by the platform its bio link carried.
   */
  campaign(campaign: string, range: InsightRange, tzOffsetMin = 0) {
    return this.cached(`campaign:${campaign}:${range}:${tzOffsetMin}`, async () => {
      const now = Date.now();
      const shift = tzOffsetMin * 60_000;
      const todayLocal = Math.floor((now - shift) / DAY) * DAY;
      const from = new Date(todayLocal - (range - 1) * DAY + shift);
      const step = `lp_${campaign}`;
      const visitorsOnly = campaign === 'site' ? Prisma.sql`AND ${NOT_A_MEMBER('v')}` : Prisma.empty;

      const rows = await this.q<{
        d: string;
        src: string | null;
        landed: bigint;
        tapped: bigint;
        onboarding: bigint;
        signed_up: bigint;
        trial: bigint;
        completed: bigint;
      }>(Prisma.sql`
        WITH lp AS (
          SELECT "anonymousId" AS a, MIN("createdAt") AS landed,
            (ARRAY_AGG(split_part(source, ':', 2) ORDER BY "createdAt") FILTER (WHERE source IS NOT NULL))[1] AS src
          FROM onboarding_events v WHERE step = ${step} AND type = 'VIEW' ${visitorsOnly}
          GROUP BY 1 HAVING MIN("createdAt") >= ${from}
        ),
        p AS (
          SELECT lp.a, lp.landed, lp.src,
            BOOL_OR(e.step = ${step} AND e.type = 'ANSWER' AND e."answerKey" = 'cta') AS tapped,
            BOOL_OR(left(e.step, 3) <> 'lp_' AND e.type = 'VIEW') AS onboarding,
            BOOL_OR(e.type = 'SIGNUP') AS signed_up,
            BOOL_OR(e.type = 'PAYWALL' AND e."answerValue" = 'pro') AS trial,
            BOOL_OR(e.type = 'COMPLETE') AS completed
          FROM lp JOIN onboarding_events e ON e."anonymousId" = lp.a AND e."createdAt" >= lp.landed
          GROUP BY 1, 2, 3
        )
        SELECT to_char(landed - (${tzOffsetMin}::int * interval '1 minute'), 'YYYY-MM-DD') AS d, src,
          COUNT(*) AS landed,
          COUNT(*) FILTER (WHERE tapped) AS tapped,
          COUNT(*) FILTER (WHERE onboarding) AS onboarding,
          COUNT(*) FILTER (WHERE signed_up) AS signed_up,
          COUNT(*) FILTER (WHERE trial) AS trial,
          COUNT(*) FILTER (WHERE completed) AS completed
        FROM p GROUP BY 1, 2`);

      const STAGES = ['landed', 'tapped', 'onboarding', 'signedUp', 'trial', 'completed'] as const;
      type Stage = (typeof STAGES)[number];
      type Counts = Record<Stage, number>;
      const zero = (): Counts => ({ landed: 0, tapped: 0, onboarding: 0, signedUp: 0, trial: 0, completed: 0 });
      const add = (into: Counts, r: (typeof rows)[number]) => {
        into.landed += n(r.landed);
        into.tapped += n(r.tapped);
        into.onboarding += n(r.onboarding);
        into.signedUp += n(r.signed_up);
        into.trial += n(r.trial);
        into.completed += n(r.completed);
      };

      const keys: string[] = [];
      for (let i = 0; i < range; i++) keys.push(dayKey(new Date(todayLocal - (range - 1 - i) * DAY)));
      const byDay = new Map(keys.map((k) => [k, zero()]));
      const bySrc = new Map<string, Counts>();
      const totals = zero();
      for (const r of rows) {
        const day = byDay.get(r.d);
        if (day) add(day, r);
        const src = r.src || 'other';
        if (!bySrc.has(src)) bySrc.set(src, zero());
        add(bySrc.get(src)!, r);
        add(totals, r);
      }

      return {
        campaign,
        range,
        window: { from: from.toISOString(), to: new Date(now).toISOString() },
        stages: [
          { key: 'landed', label: 'Landed on the page' },
          { key: 'tapped', label: 'Tapped the button' },
          { key: 'onboarding', label: 'Opened onboarding' },
          { key: 'signedUp', label: 'Signed up' },
          { key: 'trial', label: 'Started the trial or Pro' },
          { key: 'completed', label: 'Entered the app' },
        ],
        totals,
        funnel: STAGES.map((k) => ({ key: k, count: totals[k], pctOfLanded: pct(totals[k], totals.landed) })),
        bySource: [...bySrc.entries()].map(([source, c]) => ({ source, ...c })).sort((a, b) => b.landed - a.landed),
        // Newest day first: the table reads from today down.
        days: keys.reverse().map((day) => ({ day, ...byDay.get(day)! })),
      };
    });
  }

  /* ─── Website (public pages → onboarding), 2026-12-10 ─────────────────── */

  /**
   * The website funnel: the public pages report every view and every tap
   * into onboarding as step `lp_site` (frontend components/analytics/
   * SiteTracker), under the same device id onboarding then uses. The day-by-
   * day funnel and the split by where visits came from are the campaign
   * funnel run on that step; on top, which pages people read, which page they
   * entered on, and which pages' buttons send people into onboarding.
   */
  website(range: InsightRange, tzOffsetMin = 0) {
    return this.cached(`website:${range}:${tzOffsetMin}`, async () => {
      const funnel = await this.campaign('site', range, tzOffsetMin);
      const from = new Date(funnel.window.from);

      const [entries, pages, taps] = await Promise.all([
        // Where each visitor came in, and how far they got from there.
        this.q<{ page: string | null; visitors: bigint; tapped: bigint; onboarding: bigint; signed_up: bigint; trial: bigint }>(Prisma.sql`
          WITH first AS (
            SELECT DISTINCT ON ("anonymousId") "anonymousId" AS a, "createdAt" AS at, "answerValue" AS page
            FROM onboarding_events v WHERE step = 'lp_site' AND type = 'VIEW' AND ${NOT_A_MEMBER('v')}
            ORDER BY "anonymousId", "createdAt"
          ),
          p AS (
            SELECT f.a, f.page,
              BOOL_OR(e.step = 'lp_site' AND e.type = 'ANSWER' AND e."answerKey" = 'cta') AS tapped,
              BOOL_OR(left(e.step, 3) <> 'lp_' AND e.type = 'VIEW') AS onboarding,
              BOOL_OR(e.type = 'SIGNUP') AS signed_up,
              BOOL_OR(e.type = 'PAYWALL' AND e."answerValue" = 'pro') AS trial
            FROM first f JOIN onboarding_events e ON e."anonymousId" = f.a AND e."createdAt" >= f.at
            WHERE f.at >= ${from}
            GROUP BY 1, 2
          )
          SELECT page, COUNT(*) AS visitors,
            COUNT(*) FILTER (WHERE tapped) AS tapped,
            COUNT(*) FILTER (WHERE onboarding) AS onboarding,
            COUNT(*) FILTER (WHERE signed_up) AS signed_up,
            COUNT(*) FILTER (WHERE trial) AS trial
          FROM p GROUP BY 1 ORDER BY 2 DESC LIMIT 25`),
        // Every page read in the window (one view per page per tab session).
        this.q<{ page: string | null; views: bigint; visitors: bigint }>(Prisma.sql`
          SELECT "answerValue" AS page, COUNT(*) AS views, COUNT(DISTINCT "anonymousId") AS visitors
          FROM onboarding_events v
          WHERE step = 'lp_site' AND type = 'VIEW' AND "createdAt" >= ${from} AND ${NOT_A_MEMBER('v')}
          GROUP BY 1 ORDER BY 3 DESC LIMIT 30`),
        // The page whose button they tapped into onboarding from.
        this.q<{ page: string | null; taps: bigint; people: bigint; onboarding: bigint }>(Prisma.sql`
          WITH t AS (
            SELECT "anonymousId" AS a, "answerValue" AS page, MIN("createdAt") AS at, COUNT(*) AS taps
            FROM onboarding_events v
            WHERE step = 'lp_site' AND type = 'ANSWER' AND "answerKey" = 'cta' AND "createdAt" >= ${from}
              AND ${NOT_A_MEMBER('v')}
            GROUP BY 1, 2
          )
          SELECT t.page, SUM(t.taps) AS taps, COUNT(*) AS people,
            COUNT(*) FILTER (WHERE EXISTS (
              SELECT 1 FROM onboarding_events e
              WHERE e."anonymousId" = t.a AND left(e.step, 3) <> 'lp_' AND e.type = 'VIEW' AND e."createdAt" >= t.at
            )) AS onboarding
          FROM t GROUP BY 1 ORDER BY 3 DESC LIMIT 25`),
      ]);

      return {
        ...funnel,
        stages: funnel.stages.map((s) =>
          s.key === 'landed' ? { ...s, label: 'Visited the website' } : s.key === 'tapped' ? { ...s, label: 'Tapped into onboarding' } : s,
        ),
        entryPages: entries.map((r) => ({
          page: r.page ?? '/',
          visitors: n(r.visitors),
          tapped: n(r.tapped),
          onboarding: n(r.onboarding),
          signedUp: n(r.signed_up),
          trial: n(r.trial),
        })),
        pages: pages.map((r) => ({ page: r.page ?? '/', views: n(r.views), visitors: n(r.visitors) })),
        ctaPages: taps.map((r) => ({ page: r.page ?? '/', taps: n(r.taps), people: n(r.people), onboarding: n(r.onboarding) })),
      };
    });
  }

  /* ─── Pro & payments ──────────────────────────────────────────────────── */

  pro(range: GrowthRange, tzOffsetMin = 0) {
    return this.cached(`pro:${range}:${range === 'today' ? tzOffsetMin : ''}`, async () => {
      const w = windowOf(range, tzOffsetMin);
      const now = w.to;
      const since = w.from;
      const bucket = w.hourly ? Prisma.sql`'hour'` : Prisma.sql`'day'`;
      const bucketFmt = w.hourly ? Prisma.sql`'YYYY-MM-DD"T"HH24:00:00"Z"'` : Prisma.sql`'YYYY-MM-DD'`;

      const [
        live,
        mrrRows,
        money,
        moneyPrev,
        revenueByDay,
        trials,
        trialsPrev,
        trialEnds,
        cancelReasons,
        churn,
        moments,
        momentOutcomes,
        exitReasons,
        exitText,
        offers,
        checkouts,
        declines,
        subRows,
        poolRuns,
      ] = await Promise.all([
        this.q<{ status: string; plan: string; provider: string; has_paid: boolean; c: bigint }>(Prisma.sql`
          SELECT s.status::text AS status, s.plan::text AS plan, s.provider::text AS provider, s."hasPaid" AS has_paid, COUNT(*) AS c
          FROM pro_subscriptions s WHERE s.status IN ('TRIALING', 'ACTIVE', 'PAST_DUE') GROUP BY 1, 2, 3, 4`),
        this.q<{ mrr: number | null }>(Prisma.sql`
          SELECT SUM(m) AS mrr FROM (
            SELECT DISTINCT ON (s.id)
              (i."amountPaidMinor" - i."taxMinor" - i."amountRefundedMinor")::float * 30.4375
                / GREATEST(1, EXTRACT(EPOCH FROM (i."periodEnd" - i."periodStart")) / 86400) AS m
            FROM pro_subscriptions s JOIN pro_invoices i ON i."proSubscriptionId" = s.id
            WHERE ${LIVE_PAID} AND i."amountPaidMinor" > 0
            ORDER BY s.id, i."paidAt" DESC
          ) x`),
        this.money(since, now),
        this.money(w.prevFrom, w.prevTo),
        this.q<{ d: string; gross: bigint; payments: bigint }>(Prisma.sql`
          SELECT to_char(date_trunc(${bucket}, "paidAt"), ${bucketFmt}) AS d, SUM("amountPaidMinor") AS gross, COUNT(*) AS payments
          FROM pro_invoices WHERE "paidAt" >= ${since} AND "amountPaidMinor" > 0 GROUP BY 1`),
        this.q<{ c: bigint }>(Prisma.sql`SELECT COUNT(*) AS c FROM pro_subscriptions WHERE "trialStart" >= ${since}`),
        this.q<{ c: bigint }>(Prisma.sql`SELECT COUNT(*) AS c FROM pro_subscriptions WHERE "trialStart" >= ${w.prevFrom} AND "trialStart" < ${w.prevTo}`),
        this.q<{ ended: bigint; converted: bigint; canceled: bigint }>(Prisma.sql`
          SELECT COUNT(*) AS ended,
            COUNT(*) FILTER (WHERE "hasPaid") AS converted,
            COUNT(*) FILTER (WHERE "canceledAt" IS NOT NULL AND "canceledAt" <= "trialEnd") AS canceled
          FROM pro_subscriptions WHERE "trialEnd" >= ${since} AND "trialEnd" < now()`),
        this.q<{ reason: string | null; during_trial: boolean; c: bigint }>(Prisma.sql`
          SELECT "cancellationReason" AS reason, ("trialEnd" IS NOT NULL AND "canceledAt" <= "trialEnd") AS during_trial, COUNT(*) AS c
          FROM pro_subscriptions WHERE "canceledAt" >= ${since} GROUP BY 1, 2 ORDER BY 3 DESC`),
        this.q<{ ended: bigint }>(Prisma.sql`
          SELECT COUNT(*) AS ended FROM pro_subscriptions
          WHERE "hasPaid" AND status IN ('CANCELED', 'EXPIRED') AND COALESCE("endedAt", "updatedAt") >= ${since}`),
        this.q<{
          moment: string;
          views: bigint;
          plan_pick: bigint;
          sheet: bigint;
          submit: bigint;
          failed: bigint;
          succeeded: bigint;
          closed: bigint;
          mobile_money: bigint;
        }>(Prisma.sql`
          SELECT moment,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'VIEW') AS views,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PLAN_SELECT') AS plan_pick,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'SHEET_OPEN') AS sheet,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_SUBMIT') AS submit,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_FAILED') AS failed,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_SUCCEEDED') AS succeeded,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'CLOSE') AS closed,
            COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'MOBILE_MONEY_OPEN') AS mobile_money
          FROM paywall_events WHERE "createdAt" >= ${since} GROUP BY moment ORDER BY views DESC`),
        this.q<{ moment: string | null; started: bigint; trials: bigint; paid: bigint }>(Prisma.sql`
          SELECT a.moment,
            COUNT(*) FILTER (WHERE a.status = 'SUCCEEDED') AS started,
            COUNT(*) FILTER (WHERE a.status = 'SUCCEEDED' AND a.trial) AS trials,
            COUNT(*) FILTER (WHERE a.status = 'SUCCEEDED' AND EXISTS (
              SELECT 1 FROM pro_subscriptions s JOIN pro_invoices i ON i."proSubscriptionId" = s.id
              WHERE s."checkoutAttemptId" = a.id AND i."amountPaidMinor" > 0)) AS paid
          FROM pro_checkout_attempts a WHERE a."createdAt" >= ${since} GROUP BY 1`),
        this.q<{ reason: string; route: string; c: bigint }>(Prisma.sql`
          SELECT reason::text AS reason, route, COUNT(*) AS c FROM exit_survey_responses
          WHERE "createdAt" >= ${since} GROUP BY 1, 2 ORDER BY 3 DESC`),
        this.q<{ reason: string; text: string; at: Date; name: string | null; user_id: string }>(Prisma.sql`
          SELECT r.reason::text AS reason, r."freeText" AS text, r."createdAt" AS at, u."fullName" AS name, r."userId" AS user_id
          FROM exit_survey_responses r LEFT JOIN "User" u ON u.id = r."userId"
          WHERE r."freeText" IS NOT NULL AND r."freeText" <> '' ORDER BY r."createdAt" DESC LIMIT 12`),
        this.q<{ founding: boolean; shown: bigint; redeemed: bigint; expired: bigint; open: bigint }>(Prisma.sql`
          SELECT (kind = ${PRO_FOUNDING_OFFER.kind}) AS founding, COUNT(*) AS shown,
            COUNT(*) FILTER (WHERE status = 'REDEEMED') AS redeemed,
            COUNT(*) FILTER (WHERE status = 'EXPIRED' OR (status = 'OFFERED' AND "expiresAt" < now())) AS expired,
            COUNT(*) FILTER (WHERE status = 'OFFERED' AND "expiresAt" >= now()) AS open
          FROM pro_offers WHERE "offeredAt" >= ${since} GROUP BY 1`),
        this.q<{ status: string; c: bigint; recovered: bigint }>(Prisma.sql`
          SELECT status::text AS status, COUNT(*) AS c, COUNT(*) FILTER (WHERE "recoveredAt" IS NOT NULL) AS recovered
          FROM pro_checkout_attempts WHERE "createdAt" >= ${since} GROUP BY 1`),
        this.q<{ code: string; c: bigint }>(Prisma.sql`
          SELECT COALESCE("lastDeclineCode", "lastErrorCode") AS code, COUNT(*) AS c FROM pro_checkout_attempts
          WHERE "createdAt" >= ${since} AND COALESCE("lastDeclineCode", "lastErrorCode") IS NOT NULL
          GROUP BY 1 ORDER BY 2 DESC LIMIT 8`),
        this.q<{
          id: string;
          user_id: string;
          name: string | null;
          avatar_url: string | null;
          plan: string;
          provider: string;
          status: string;
          has_paid: boolean;
          trial_end: Date | null;
          period_end: Date | null;
          cancel_at_period_end: boolean;
          created_at: Date;
          paid_minor: bigint | null;
        }>(Prisma.sql`
          SELECT s.id, s."userId" AS user_id, u."fullName" AS name, u."avatarUrl" AS avatar_url, s.plan::text AS plan,
            s.provider::text AS provider, s.status::text AS status, s."hasPaid" AS has_paid, s."trialEnd" AS trial_end,
            s."currentPeriodEnd" AS period_end, s."cancelAtPeriodEnd" AS cancel_at_period_end, s."createdAt" AS created_at,
            (SELECT SUM(i."amountPaidMinor" - i."amountRefundedMinor") FROM pro_invoices i WHERE i."proSubscriptionId" = s.id) AS paid_minor
          FROM pro_subscriptions s LEFT JOIN "User" u ON u.id = s."userId"
          ORDER BY s."createdAt" DESC LIMIT 40`),
        this.q<{
          id: string;
          month: Date;
          revision: number;
          status: string;
          recognized: number;
          pool: number;
          allocated: number;
          retained: number;
          unallocated: number;
          learners: number;
          posted_at: Date | null;
        }>(Prisma.sql`
          SELECT id, month, revision, status::text AS status, "recognizedRevenueMinor" AS recognized, "creatorPoolMinor" AS pool,
            "allocatedToCreatorsMinor" AS allocated, "retainedOriginalsMinor" AS retained, "unallocatedMinor" AS unallocated,
            learners, "postedAt" AS posted_at
          FROM pro_pool_runs ORDER BY month DESC, revision DESC LIMIT 6`),
      ]);

      const count = (pred: (r: (typeof live)[number]) => boolean) => live.filter(pred).reduce((s, r) => s + n(r.c), 0);
      const paying = (r: (typeof live)[number]) => r.has_paid && r.status !== 'TRIALING';
      const subscribers = count(paying);
      const mrrMinor = Math.round(n(mrrRows[0]?.mrr));

      const grossByDay = new Map(revenueByDay.map((r) => [r.d, n(r.gross)]));
      const keys = w.hourly ? hourKeys(since.getTime(), now.getTime()) : dayKeys(since.getTime(), now.getTime());
      const series = keys.map((d) => ({ day: d, grossMinor: grossByDay.get(d) ?? 0 }));

      const te = trialEnds[0];
      const outcomeOf = new Map(momentOutcomes.map((m) => [m.moment ?? 'unknown', m]));
      const momentRows = moments.map((m) => {
        const o = outcomeOf.get(m.moment);
        const views = n(m.views);
        return {
          moment: m.moment,
          views,
          planPick: n(m.plan_pick),
          sheet: n(m.sheet),
          submit: n(m.submit),
          failed: n(m.failed),
          succeeded: n(m.succeeded),
          closed: n(m.closed),
          mobileMoney: n(m.mobile_money),
          started: n(o?.started),
          trials: n(o?.trials),
          paid: n(o?.paid),
          startPct: pct(n(o?.started), views),
        };
      });

      const checkoutTotal = checkouts.reduce((s, r) => s + n(r.c), 0);
      const by = (st: string) => n(checkouts.find((r) => r.status === st)?.c);
      // Exit offers and the founding price are counted apart (founder, 2026-12-17).
      const o = offers.find((r) => !r.founding);
      const f = offers.find((r) => r.founding);

      return {
        range,
        hourly: w.hourly,
        now: {
          subscribers,
          activeTrials: count((r) => r.status === 'TRIALING'),
          pastDue: count((r) => r.status === 'PAST_DUE'),
          mrrMinor,
          arrMinor: mrrMinor * 12,
          byPlan: ['MONTHLY', 'YEARLY'].map((p) => ({ plan: p, count: count((r) => paying(r) && r.plan === p) })),
          byProvider: ['STRIPE', 'MESOMB'].map((p) => ({ provider: p, count: count((r) => paying(r) && r.provider === p) })),
        },
        money: {
          ...money,
          grossStat: stat(money.grossMinor, moneyPrev.grossMinor),
          netStat: stat(money.netMinor, moneyPrev.netMinor),
          series,
        },
        trials: {
          started: stat(n(trials[0]?.c), n(trialsPrev[0]?.c)),
          ended: n(te?.ended),
          converted: n(te?.converted),
          canceledDuringTrial: n(te?.canceled),
          trialToPaidPct: pct(n(te?.converted), n(te?.ended)),
        },
        cancellations: cancelReasons.map((r) => ({ reason: r.reason ?? 'No reason given', duringTrial: r.during_trial, count: n(r.c) })),
        churn: {
          ended: n(churn[0]?.ended),
          ratePct: pct(n(churn[0]?.ended), n(churn[0]?.ended) + subscribers),
        },
        moments: momentRows,
        exitSurvey: {
          reasons: exitReasons.map((r) => ({ reason: r.reason, route: r.route, count: n(r.c) })),
          freeText: exitText.map((r) => ({ reason: r.reason, text: r.text, at: r.at, name: r.name, userId: r.user_id })),
        },
        offers: {
          shown: n(o?.shown),
          redeemed: n(o?.redeemed),
          expired: n(o?.expired),
          open: n(o?.open),
          redeemPct: pct(n(o?.redeemed), n(o?.shown)),
        },
        foundingOffers: {
          shown: n(f?.shown),
          redeemed: n(f?.redeemed),
          expired: n(f?.expired),
          open: n(f?.open),
          redeemPct: pct(n(f?.redeemed), n(f?.shown)),
        },
        checkout: {
          attempts: checkoutTotal,
          succeeded: by('SUCCEEDED'),
          failed: by('FAILED'),
          abandoned: by('ABANDONED') + by('CREATED') + by('REQUIRES_ACTION'),
          recovered: checkouts.reduce((s, r) => s + n(r.recovered), 0),
          declines: declines.map((r) => ({ code: r.code, count: n(r.c) })),
        },
        subscriberList: subRows.map((r) => ({
          id: r.id,
          userId: r.user_id,
          name: r.name,
          avatarUrl: r.avatar_url,
          plan: r.plan,
          provider: r.provider,
          status: r.status,
          hasPaid: r.has_paid,
          trialEnd: r.trial_end,
          periodEnd: r.period_end,
          cancelAtPeriodEnd: r.cancel_at_period_end,
          createdAt: r.created_at,
          paidMinor: n(r.paid_minor),
        })),
        poolRuns: poolRuns.map((r) => ({
          id: r.id,
          month: r.month,
          revision: r.revision,
          status: r.status,
          recognizedMinor: n(r.recognized),
          poolMinor: n(r.pool),
          allocatedMinor: n(r.allocated),
          retainedMinor: n(r.retained),
          unallocatedMinor: n(r.unallocated),
          learners: n(r.learners),
          postedAt: r.posted_at,
        })),
      };
    });
  }

  /** Money taken in [from, to): what was charged, refunded, disputed, kept. */
  private async money(from: Date, to: Date) {
    const r = (
      await this.q<{ gross: bigint | null; refunded: bigint | null; disputed: bigint | null; fees: bigint | null; tax: bigint | null; payments: bigint; payers: bigint }>(Prisma.sql`
        SELECT SUM("amountPaidMinor") AS gross, SUM("amountRefundedMinor") AS refunded, SUM("amountDisputedMinor") AS disputed,
          SUM("feeMinor") AS fees, SUM("taxMinor") AS tax, COUNT(*) AS payments, COUNT(DISTINCT "userId") AS payers
        FROM pro_invoices WHERE "paidAt" >= ${from} AND "paidAt" < ${to} AND "amountPaidMinor" > 0`)
    )[0];
    const grossMinor = n(r?.gross);
    const refundedMinor = n(r?.refunded);
    const disputedMinor = n(r?.disputed);
    const feesMinor = n(r?.fees);
    const taxMinor = n(r?.tax);
    return {
      grossMinor,
      refundedMinor,
      disputedMinor,
      feesMinor,
      taxMinor,
      netMinor: grossMinor - refundedMinor - disputedMinor - feesMinor - taxMinor,
      payments: n(r?.payments),
      payers: n(r?.payers),
    };
  }

  /** One subscriber's whole billing story, for the HQ timeline. */
  async proTimeline(userId: string) {
    const [user, subs, invoices, events, paywall, surveys] = await Promise.all([
      this.q<{ id: string; full_name: string | null; email: string; avatar_url: string | null }>(Prisma.sql`
        SELECT id, "fullName" AS full_name, email, "avatarUrl" AS avatar_url FROM "User" WHERE id = ${userId}`),
      this.q<Record<string, unknown>>(Prisma.sql`
        SELECT id, plan::text AS plan, provider::text AS provider, status::text AS status, "trialStart", "trialEnd",
          "currentPeriodStart", "currentPeriodEnd", "cancelAtPeriodEnd", "canceledAt", "endedAt", "hasPaid",
          "cancellationReason", "createdAt"
        FROM pro_subscriptions WHERE "userId" = ${userId} ORDER BY "createdAt" DESC`),
      this.q<Record<string, unknown>>(Prisma.sql`
        SELECT id, provider::text AS provider, plan::text AS plan, "billingReason", "amountPaidMinor", "discountMinor",
          "amountRefundedMinor", "amountDisputedMinor", currency, "periodStart", "periodEnd", "paidAt"
        FROM pro_invoices WHERE "userId" = ${userId} ORDER BY "paidAt" DESC LIMIT 50`),
      this.q<Record<string, unknown>>(Prisma.sql`
        SELECT id, type, "fromStatus", "toStatus", data, "createdAt" FROM pro_billing_events
        WHERE "userId" = ${userId} ORDER BY "createdAt" DESC LIMIT 100`),
      this.q<Record<string, unknown>>(Prisma.sql`
        SELECT moment, type, plan, "declineCode", "createdAt" FROM paywall_events
        WHERE "userId" = ${userId} ORDER BY "createdAt" DESC LIMIT 60`),
      this.q<Record<string, unknown>>(Prisma.sql`
        SELECT reason::text AS reason, route, "freeText", "createdAt" FROM exit_survey_responses
        WHERE "userId" = ${userId} ORDER BY "createdAt" DESC LIMIT 10`),
    ]);
    const u = user[0];
    return {
      user: u ? { id: u.id, fullName: u.full_name, email: u.email, avatarUrl: u.avatar_url } : null,
      subscriptions: subs,
      invoices,
      events,
      paywall,
      surveys,
    };
  }

  /* ─── Paywall: everything people do on it (founder, 2026-12-13) ──────── */

  /**
   * One paywall moment (or all of them), per paywall session: the step funnel,
   * plan picks, how far people scroll, how long they stay, how they leave,
   * card and Mobile Money problems, and a day-by-day line.
   */
  paywall(range: GrowthRange, tzOffsetMin = 0, moment: string | null = null) {
    return this.cached(`paywall:${moment ?? 'all'}:${range}:${range === 'today' ? tzOffsetMin : ''}`, async () => {
      const w = windowOf(range, tzOffsetMin);
      const since = w.from;
      const now = w.to;
      const bucket = w.hourly ? Prisma.sql`'hour'` : Prisma.sql`'day'`;
      const bucketFmt = w.hourly ? Prisma.sql`'YYYY-MM-DD"T"HH24:00:00"Z"'` : Prisma.sql`'YYYY-MM-DD'`;
      const momentSql = moment ? Prisma.sql`AND moment = ${moment}` : Prisma.empty;
      const ev = Prisma.sql`ev AS (
        SELECT * FROM paywall_events WHERE "createdAt" >= ${since} AND "createdAt" < ${now} ${momentSql}
      )`;

      const [funnelRows, planRows, depthRows, timeRows, leftRows, surveyRows, errorRows, momoRows, seriesRows, stopRows] =
        await Promise.all([

          this.q<Record<string, bigint>>(Prisma.sql`
            WITH ${ev}
            SELECT
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'VIEW') AS saw,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PLANS_SEEN') AS plans_seen,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'TIMELINE_SEEN') AS timeline_seen,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PLAN_SELECT') AS switched,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type IN ('CTA_TAP', 'SHEET_OPEN')) AS tapped,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'SHEET_OPEN') AS sheet,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'SHEET_READY') AS form_ready,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'CARD_STARTED') AS typed,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_SUBMIT') AS submitted,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'MOBILE_MONEY_OPEN') AS momo,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_SUCCEEDED') AS won,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'CLOSE') AS closed,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type IN ('TERMS_OPEN', 'PRIVACY_OPEN')) AS read_terms,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'APP_HIDDEN') AS hid_app,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'CTA_TAP' AND meta->>'enabled' = 'false') AS tapped_disabled
            FROM ev`),
          this.q<{ type: string; plan: string | null; c: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT type, plan, COUNT(DISTINCT "sessionId") AS c FROM ev
            WHERE type IN ('PLAN_SELECT', 'CTA_TAP', 'SHEET_OPEN', 'PAYMENT_SUCCEEDED') GROUP BY 1, 2`),
          this.q<{ depth: number; c: bigint }>(Prisma.sql`
            WITH ${ev},
            s AS (
              SELECT "sessionId", MAX(COALESCE((meta->>'depth')::int, 0)) AS depth FROM ev
              WHERE type IN ('VIEW', 'SCROLL_DEPTH') GROUP BY 1
            )
            SELECT depth, COUNT(*) AS c FROM s GROUP BY 1 ORDER BY 1`),
          this.q<{ median: number | null; p75: number | null; n: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT
              percentile_cont(0.5) WITHIN GROUP (ORDER BY (meta->>'ms')::numeric) AS median,
              percentile_cont(0.75) WITHIN GROUP (ORDER BY (meta->>'ms')::numeric) AS p75,
              COUNT(*) AS n
            FROM ev WHERE type = 'SCREEN_LEFT' AND meta->>'ms' ~ '^[0-9]+$'`),
          this.q<{ how: string | null; c: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT meta->>'how' AS how, COUNT(DISTINCT "sessionId") AS c FROM ev
            WHERE type = 'SCREEN_LEFT'
              AND "sessionId" NOT IN (SELECT "sessionId" FROM ev WHERE type = 'PAYMENT_SUCCEEDED')
            GROUP BY 1 ORDER BY 2 DESC`),
          this.q<{ reason: string; c: bigint }>(Prisma.sql`
            SELECT r.reason::text AS reason, COUNT(*) AS c FROM exit_survey_responses r
            WHERE r."createdAt" >= ${since} AND r."createdAt" < ${now}
              ${moment ? Prisma.sql`AND r."sessionId" IN (SELECT "sessionId" FROM paywall_events WHERE moment = ${moment})` : Prisma.empty}
            GROUP BY 1 ORDER BY 2 DESC`),
          this.q<{ type: string; code: string | null; c: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT type, COALESCE("declineCode", "errorCode", meta->>'message') AS code, COUNT(*) AS c FROM ev
            WHERE type IN ('CARD_ERROR', 'PAYMENT_FAILED') GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 12`),
          this.q<{ step: string | null; c: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT meta->>'step' AS step, COUNT(DISTINCT "sessionId") AS c FROM ev
            WHERE type = 'MOBILE_MONEY_STEP' GROUP BY 1 ORDER BY 2 DESC`),
          this.q<{ d: string; views: bigint; won: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT to_char(date_trunc(${bucket}, "createdAt"), ${bucketFmt}) AS d,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'VIEW') AS views,
              COUNT(DISTINCT "sessionId") FILTER (WHERE type = 'PAYMENT_SUCCEEDED') AS won
            FROM ev GROUP BY 1`),
          this.q<{ reason: string | null; c: bigint }>(Prisma.sql`
            WITH ${ev}
            SELECT meta->>'reason' AS reason, COUNT(DISTINCT "sessionId") AS c FROM ev
            WHERE type = 'RECOVERY_REASON' GROUP BY 1 ORDER BY 2 DESC`),
        ]);

      const f = funnelRows[0] ?? {};
      const saw = n(f.saw);
      const step = (key: string, label: string, count: number) => ({ key, label, count, pct: pct(count, saw) });
      const planCount = (type: string, plan: string) => n(planRows.find((r) => r.type === type && r.plan === plan)?.c);
      const seriesMap = new Map(seriesRows.map((r) => [r.d, r]));
      const keys = w.hourly ? hourKeys(since.getTime(), now.getTime()) : dayKeys(since.getTime(), now.getTime());

      return {
        range,
        moment,
        hourly: w.hourly,
        funnel: [
          step('saw', 'Saw the paywall', saw),
          step('plansSeen', 'Saw the plans', n(f.plans_seen)),
          step('timelineSeen', 'Saw how the trial works', n(f.timeline_seen)),
          step('tapped', 'Tapped Start my free trial', n(f.tapped)),
          step('sheet', 'Card form opened', n(f.sheet)),
          step('formReady', 'Card form finished loading', n(f.form_ready)),
          step('typed', 'Started typing a card', n(f.typed)),
          step('submitted', 'Sent their card', n(f.submitted)),
          step('won', 'Started the trial or paid', n(f.won)),
        ],
        totals: {
          saw,
          won: n(f.won),
          winPct: pct(n(f.won), saw),
          switched: n(f.switched),
          closed: n(f.closed),
          readTerms: n(f.read_terms),
          hidApp: n(f.hid_app),
          mobileMoney: n(f.momo),
          tappedDisabled: n(f.tapped_disabled),
          medianSeconds: timeRows[0]?.median != null ? Math.round(Number(timeRows[0].median) / 1000) : null,
          p75Seconds: timeRows[0]?.p75 != null ? Math.round(Number(timeRows[0].p75) / 1000) : null,
        },
        plans: ['MONTHLY', 'YEARLY'].map((plan) => ({
          plan,
          pickedTo: planCount('PLAN_SELECT', plan),
          tapped: Math.max(planCount('CTA_TAP', plan), planCount('SHEET_OPEN', plan)),
          won: planCount('PAYMENT_SUCCEEDED', plan),
        })),
        depth: [0, 25, 50, 75, 100].map((d) => ({
          depth: d,
          sessions: depthRows.filter((r) => Number(r.depth) >= d && Number(r.depth) < (d === 100 ? 101 : d + 25)).reduce((a, r) => a + n(r.c), 0),
        })),
        left: leftRows.map((r) => ({ how: r.how ?? 'unknown', count: n(r.c) })),
        surveys: surveyRows.map((r) => ({ reason: r.reason, count: n(r.c) })),
        stops: stopRows.map((r) => ({ reason: r.reason ?? 'unknown', count: n(r.c) })),
        errors: errorRows.map((r) => ({ type: r.type, code: r.code ?? 'unknown', count: n(r.c) })),
        mobileMoney: momoRows.map((r) => ({ step: r.step ?? 'unknown', count: n(r.c) })),
        series: keys.map((d) => ({ day: d, views: n(seriesMap.get(d)?.views), won: n(seriesMap.get(d)?.won) })),
      };
    });
  }

  /**
   * The newest paywall sessions, each with its event-by-event timeline, so HQ
   * can replay exactly what one person did.
   */
  async paywallSessions(opts: { moment: string | null; outcome?: string; page: number }) {
    const PAGE = 20;
    const momentSql = opts.moment ? Prisma.sql`AND moment = ${opts.moment}` : Prisma.empty;
    const outcomeSql =
      opts.outcome === 'won'
        ? Prisma.sql`HAVING BOOL_OR(type = 'PAYMENT_SUCCEEDED')`
        : opts.outcome === 'lost'
          ? Prisma.sql`HAVING NOT BOOL_OR(type = 'PAYMENT_SUCCEEDED')`
          : Prisma.empty;
    const rows = await this.q<{
      session_id: string;
      user_id: string | null;
      name: string | null;
      moment: string;
      started: Date;
      last: Date;
      won: boolean;
      events: unknown;
      total: bigint;
    }>(Prisma.sql`
      WITH s AS (
        SELECT "sessionId", MIN("createdAt") AS started, MAX("createdAt") AS last,
          (ARRAY_AGG("userId") FILTER (WHERE "userId" IS NOT NULL))[1] AS user_id,
          (ARRAY_AGG(moment))[1] AS moment,
          BOOL_OR(type = 'PAYMENT_SUCCEEDED') AS won
        FROM paywall_events WHERE "createdAt" >= now() - interval '90 days' ${momentSql}
        GROUP BY 1 ${outcomeSql}
      ),
      page AS (SELECT *, COUNT(*) OVER () AS total FROM s ORDER BY last DESC LIMIT ${PAGE} OFFSET ${(opts.page - 1) * PAGE})
      SELECT p."sessionId" AS session_id, p.user_id, u."fullName" AS name, p.moment, p.started, p.last, p.won, p.total,
        (SELECT json_agg(json_build_object('type', e.type, 'plan', e.plan, 'code', COALESCE(e."declineCode", e."errorCode"),
            'meta', e.meta, 'at', e."createdAt") ORDER BY e."createdAt")
         FROM (SELECT * FROM paywall_events e2 WHERE e2."sessionId" = p."sessionId" ORDER BY e2."createdAt" LIMIT 80) e) AS events
      FROM page p LEFT JOIN "User" u ON u.id = p.user_id
      ORDER BY p.last DESC`);
    return {
      page: opts.page,
      pageSize: PAGE,
      total: n(rows[0]?.total),
      rows: rows.map((r) => ({
        sessionId: r.session_id,
        userId: r.user_id,
        name: r.name,
        moment: r.moment,
        startedAt: r.started,
        lastAt: r.last,
        won: r.won,
        events: (Array.isArray(r.events) ? r.events : []) as {
          type: string;
          plan: string | null;
          code: string | null;
          meta: Record<string, unknown> | null;
          at: string;
        }[],
      })),
    };
  }
}
