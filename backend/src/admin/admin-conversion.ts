import type { Stat } from './admin-insights.service';

/**
 * The arithmetic behind Teyro HQ's conversion report (founder, 2026-12-23:
 * "how many people who start the onboarding vs how many reached the sign up
 * and paywall", and "I need to see how this new update is doing").
 *
 * One row per PERSON who opened onboarding, each with the furthest step they
 * got to. Every number on the Overview and the Onboarding page comes from
 * these rows, so they always agree. A person counts on the day they opened,
 * whatever day they finished. Pure functions, no database.
 */

export interface ConversionRow {
  a: string;
  user_id: string | null;
  started: Date;
  picked: Date | null;
  reached_signup: Date | null;
  signed: Date | null;
  paywall: Date | null;
  tapped: Date | null;
  typed: Date | null;
  card: Date | null;
  trial: Date | null;
  paid: boolean;
  /** The onboarding version they opened (null before versions were recorded). */
  flow: string | null;
  device: string | null;
  country: string | null;
  source: string | null;
  goal: string | null;
  course: string | null;
}

export const STEPS = [
  { key: 'opened', label: 'Opened onboarding' },
  { key: 'picked', label: 'Picked a course' },
  { key: 'reachedSignup', label: 'Reached sign-up' },
  { key: 'signedUp', label: 'Signed up' },
  { key: 'paywall', label: 'Saw the paywall' },
  { key: 'tapped', label: 'Tapped start trial' },
  { key: 'typed', label: 'Started typing a card' },
  { key: 'card', label: 'Sent their card' },
  { key: 'trial', label: 'Started the trial' },
  { key: 'paid', label: 'Paid' },
] as const;
type StepKey = (typeof STEPS)[number]['key'];
const AT = Object.fromEntries(STEPS.map((s, i) => [s.key, i])) as Record<StepKey, number>;

const DAY = 86_400_000;
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);

/**
 * How far one person got, as an index into STEPS. The furthest step wins, so
 * a payer who never typed a card (Apple Pay, Mobile Money) still counts as
 * past it and the funnel can never go up.
 */
export function furthest(r: ConversionRow): number {
  if (r.paid) return AT.paid;
  if (r.trial) return AT.trial;
  if (r.card) return AT.card;
  if (r.typed) return AT.typed;
  if (r.tapped) return AT.tapped;
  if (r.paywall) return AT.paywall;
  if (r.signed) return AT.signedUp;
  if (r.reached_signup) return AT.reachedSignup;
  if (r.picked) return AT.picked;
  return AT.opened;
}

const earliest = (a: Date | null, b: Date | null) => (!a ? b : !b ? a : a <= b ? a : b);

/** The same account on two devices is one person: their first visit, their furthest step. */
export function onePerPerson(rows: ConversionRow[]): ConversionRow[] {
  const byUser = new Map<string, ConversionRow>();
  const out: ConversionRow[] = [];
  for (const r of [...rows].sort((x, y) => x.started.getTime() - y.started.getTime())) {
    const first = r.user_id ? byUser.get(r.user_id) : undefined;
    if (!first) {
      const copy = { ...r };
      if (r.user_id) byUser.set(r.user_id, copy);
      out.push(copy);
      continue;
    }
    for (const k of ['picked', 'reached_signup', 'signed', 'paywall', 'tapped', 'typed', 'card', 'trial'] as const) {
      first[k] = earliest(first[k], r[k]);
    }
    first.paid = first.paid || r.paid;
    for (const k of ['device', 'country', 'source', 'goal', 'course'] as const) first[k] = first[k] ?? r[k];
  }
  return out;
}

export function countSteps(rows: ConversionRow[]): Record<StepKey, number> {
  const c = STEPS.map(() => 0);
  for (const r of rows) for (let i = furthest(r); i >= 0; i--) c[i]++;
  return Object.fromEntries(STEPS.map((s, i) => [s.key, c[i]])) as Record<StepKey, number>;
}

export interface Rate {
  /** People who got there, out of the people who could. */
  num: number;
  den: number;
  pct: number;
  /** Where the true rate probably is (95%), wide when few people were counted. */
  low: number;
  high: number;
}

/** A rate with its Wilson 95% range: honest with 5 people or 5,000. */
export function rate(num: number, den: number): Rate {
  if (den <= 0) return { num: 0, den: 0, pct: 0, low: 0, high: 0 };
  const z = 1.96;
  const p = num / den;
  const d = 1 + (z * z) / den;
  const mid = (p + (z * z) / (2 * den)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / den + (z * z) / (4 * den * den))) / d;
  const r1 = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 1000) / 10;
  return { num, den, pct: pct(num, den), low: r1(mid - half), high: r1(mid + half) };
}

export function rates(rows: ConversionRow[]) {
  const c = countSteps(rows);
  return {
    /** Opened onboarding → reached sign-up → saw the paywall. */
    toSignup: rate(c.reachedSignup, c.opened),
    signup: rate(c.signedUp, c.reachedSignup),
    onboarding: rate(c.paywall, c.opened),
    paywall: rate(c.trial, c.paywall),
    overall: rate(c.trial, c.opened),
  };
}
type RateKey = keyof ReturnType<typeof rates>;

export const MIN_PEOPLE = 30;
export type Verdict = 'EARLY' | 'BETTER' | 'WORSE' | 'SAME';

/** Is the new rate really different, or could it be luck? (two-proportion z, 95%) */
export function verdict(before: Rate, after: Rate): Verdict {
  if (before.den < MIN_PEOPLE || after.den < MIN_PEOPLE) return 'EARLY';
  const p = (before.num + after.num) / (before.den + after.den);
  const se = Math.sqrt(p * (1 - p) * (1 / before.den + 1 / after.den));
  if (se === 0) return 'SAME';
  const z = (after.num / after.den - before.num / before.den) / se;
  return z >= 1.96 ? 'BETTER' : z <= -1.96 ? 'WORSE' : 'SAME';
}

function median(xs: number[]): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Typical seconds from one moment to another, for those who reached both. */
export function typicalSeconds(rows: ConversionRow[], from: 'started' | 'paywall', to: 'signed' | 'paywall' | 'trial'): number | null {
  const v = median(
    rows.flatMap((r) => {
      const a = r[from];
      const b = r[to];
      return a && b && b >= a ? [(b.getTime() - a.getTime()) / 1000] : [];
    }),
  );
  return v === null ? null : Math.round(v);
}

/** The step that loses the most people before the trial. */
export function biggestLoss(c: Record<StepKey, number>) {
  let worst: { from: string; to: string; key: StepKey; lost: number; lostPct: number } | null = null;
  for (let i = 1; i <= AT.trial; i++) {
    const before = c[STEPS[i - 1].key];
    const lost = before - c[STEPS[i].key];
    if (lost > 0 && (!worst || lost > worst.lost)) {
      worst = { from: STEPS[i - 1].label, to: STEPS[i].label, key: STEPS[i].key, lost, lostPct: pct(lost, before) };
    }
  }
  return worst;
}

const DIMS = ['device', 'country', 'source', 'course', 'goal'] as const;
export type Dim = (typeof DIMS)[number];

function segment(rows: ConversionRow[], dim: Dim) {
  const groups = new Map<string, ConversionRow[]>();
  for (const r of rows) {
    const k = r[dim] ?? '';
    const g = groups.get(k);
    if (g) g.push(r);
    else groups.set(k, [r]);
  }
  return [...groups]
    .map(([key, g]) => {
      const c = countSteps(g);
      return {
        key,
        opened: c.opened,
        reachedSignup: c.reachedSignup,
        signedUp: c.signedUp,
        paywall: c.paywall,
        trial: c.trial,
        onboardingPct: pct(c.paywall, c.opened),
        paywallPct: pct(c.trial, c.paywall),
        overallPct: pct(c.trial, c.opened),
      };
    })
    .sort((a, b) => b.opened - a.opened || a.key.localeCompare(b.key))
    .slice(0, 12);
}

export interface ConversionWindow {
  from: Date;
  to: Date;
  prevFrom: Date;
  prevTo: Date;
  hourly: boolean;
}

/** How many days of the old version to compare with: as long as the new one has run, 14 to 60. */
export function daysBefore(releaseAt: Date, now: Date): number {
  return Math.max(14, Math.min(60, Math.ceil((now.getTime() - releaseAt.getTime()) / DAY)));
}

const HOUR = 3_600_000;
/** Rates on the chart need at least this many people, or they'd jump about. */
const CHART_MIN = 5;
/** A change against the period before is only shown with this many people on both sides. */
const DELTA_MIN = 20;

/** The new onboarding against the one before it. */
function compareRelease(rows: ConversionRow[], release: { version: string; at: Date }, now: Date) {
  const days = daysBefore(release.at, now);
  const from = new Date(release.at.getTime() - days * DAY);
  const oldRows = rows.filter((r) => r.started >= from && r.started < release.at && r.flow !== release.version);
  const newRows = rows.filter((r) => r.flow === release.version);
  const a = rates(oldRows);
  const b = rates(newRows);
  const line = (key: RateKey, label: string, help: string) => ({ key, label, help, before: a[key], after: b[key], verdict: verdict(a[key], b[key]) });
  return {
    version: release.version,
    since: release.at.toISOString(),
    daysBefore: days,
    minPeople: MIN_PEOPLE,
    peopleBefore: oldRows.length,
    peopleAfter: newRows.length,
    lines: [
      line('toSignup', 'Reach sign-up', 'of everyone who opened onboarding'),
      line('signup', 'Sign up', 'of everyone who reached sign-up'),
      line('onboarding', 'See the paywall', 'of everyone who opened onboarding'),
      line('paywall', 'Start the trial', 'of everyone who saw the paywall'),
      line('overall', 'Opened to trial', 'of everyone who opened onboarding'),
    ],
    secondsToPaywall: { before: typicalSeconds(oldRows, 'started', 'paywall'), after: typicalSeconds(newRows, 'started', 'paywall') },
  };
}

export function buildConversion(
  all: ConversionRow[],
  w: ConversionWindow,
  tzOffsetMin: number,
  release: { version: string; at: Date } | null,
) {
  const rows = onePerPerson(all);
  const inside = (from: Date, to: Date) => rows.filter((r) => r.started >= from && r.started < to);
  const cur = inside(w.from, w.to);
  const prev = inside(w.prevFrom, w.prevTo);
  const c = countSteps(cur);
  const p = countSteps(prev);
  const now = rates(cur);
  const before = rates(prev);

  const stat = (key: StepKey): Stat => ({
    value: c[key],
    prev: p[key],
    deltaPct: p[key] <= 0 ? (c[key] > 0 ? 100 : 0) : Math.round(((c[key] - p[key]) / p[key]) * 100),
  });
  /** Percentage points against the period before; null when either had too few people. */
  const withDelta = (k: RateKey) => ({
    ...now[k],
    deltaPts: before[k].den >= DELTA_MIN && now[k].den >= DELTA_MIN ? Math.round((now[k].pct - before[k].pct) * 10) / 10 : null,
  });

  // ── Over time ── buckets in the viewer's own days (or hours, for today).
  const shift = tzOffsetMin * 60_000;
  const size = w.hourly ? HOUR : DAY;
  const slot = (t: number) => Math.floor((t - shift) / size);
  const perSlot = new Map<number, ConversionRow[]>();
  for (const r of rows) {
    const s = slot(r.started.getTime());
    const g = perSlot.get(s);
    if (g) g.push(r);
    else perSlot.set(s, [r]);
  }
  const series: {
    day: string;
    opened: number;
    reachedSignup: number;
    paywall: number;
    trial: number;
    onboardingPct: number | null;
    paywallPct: number | null;
  }[] = [];
  for (let s = slot(w.from.getTime()); s <= slot(w.to.getTime()); s++) {
    const day = countSteps((perSlot.get(s) ?? []).filter((r) => r.started >= w.from));
    // Each point is the week ending that day: single days have too few people.
    const week: ConversionRow[] = [];
    if (!w.hourly) for (let k = s - 6; k <= s; k++) week.push(...(perSlot.get(k) ?? []));
    const wk = countSteps(week);
    series.push({
      day: w.hourly ? new Date(s * HOUR + shift).toISOString() : new Date(s * DAY).toISOString().slice(0, 10),
      opened: day.opened,
      reachedSignup: day.reachedSignup,
      paywall: day.paywall,
      trial: day.trial,
      onboardingPct: wk.opened >= CHART_MIN ? pct(wk.paywall, wk.opened) : null,
      paywallPct: wk.paywall >= CHART_MIN ? pct(wk.trial, wk.paywall) : null,
    });
  }

  return {
    hourly: w.hourly,
    window: { from: w.from.toISOString(), to: w.to.toISOString() },
    totals: {
      opened: stat('opened'),
      reachedSignup: stat('reachedSignup'),
      signedUp: stat('signedUp'),
      paywall: stat('paywall'),
      trial: stat('trial'),
    },
    rates: {
      toSignup: withDelta('toSignup'),
      signup: withDelta('signup'),
      onboarding: withDelta('onboarding'),
      paywall: withDelta('paywall'),
      overall: withDelta('overall'),
    },
    funnel: STEPS.map((s, i) => ({
      key: s.key,
      label: s.label,
      count: c[s.key],
      ofOpenedPct: pct(c[s.key], c.opened),
      keptPct: i === 0 ? null : pct(c[s.key], c[STEPS[i - 1].key]),
      lost: i === 0 ? 0 : c[STEPS[i - 1].key] - c[s.key],
    })),
    biggestLoss: biggestLoss(c),
    typical: {
      toSignup: typicalSeconds(cur, 'started', 'signed'),
      toPaywall: typicalSeconds(cur, 'started', 'paywall'),
      paywallToTrial: typicalSeconds(cur, 'paywall', 'trial'),
    },
    segments: Object.fromEntries(DIMS.map((d) => [d, segment(cur, d)])) as Record<Dim, ReturnType<typeof segment>>,
    series,
    compare: release ? compareRelease(rows, release, w.to) : null,
  };
}
