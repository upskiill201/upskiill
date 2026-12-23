import { biggestLoss, buildConversion, countSteps, daysBefore, onePerPerson, rate, verdict, type ConversionRow } from './admin-conversion';

const NOW = new Date('2026-12-23T12:00:00Z');
const at = (daysAgo: number, min = 0) => new Date(NOW.getTime() - daysAgo * 86_400_000 + min * 60_000);
let id = 0;
/** A person who opened `daysAgo` days ago and got as far as `to`. */
function person(daysAgo: number, to: 'opened' | 'reached' | 'signed' | 'paywall' | 'trial', extra: Partial<ConversionRow> = {}): ConversionRow {
  const level = ['opened', 'reached', 'signed', 'paywall', 'trial'].indexOf(to);
  const step = (l: number, min: number) => (level >= l ? at(daysAgo, min) : null);
  return {
    a: `d${++id}`,
    user_id: level >= 2 ? `u${id}` : null,
    started: at(daysAgo),
    picked: step(1, 1),
    reached_signup: step(1, 2),
    signed: step(2, 3),
    paywall: step(3, 4),
    tapped: step(4, 5),
    typed: null,
    card: null,
    trial: step(4, 6),
    paid: false,
    flow: null,
    device: 'mobile',
    country: 'US',
    source: null,
    goal: null,
    course: null,
    ...extra,
  };
}
const many = (n: number, make: () => ConversionRow) => Array.from({ length: n }, make);
const week = { from: at(7), to: NOW, prevFrom: at(14), prevTo: at(7), hourly: false };

describe('conversion report', () => {
  it('counts the furthest step, so paying without typing a card still passes that step', () => {
    const c = countSteps([person(1, 'trial'), person(1, 'opened')]);
    expect(c).toMatchObject({ opened: 2, paywall: 1, typed: 1, card: 1, trial: 1, paid: 0 });
  });

  it('never goes up from one step to the next', () => {
    const r = buildConversion([person(1, 'trial'), person(2, 'paywall'), person(2, 'reached')], week, 0, null);
    r.funnel.forEach((s, i) => i > 0 && expect(s.count).toBeLessThanOrEqual(r.funnel[i - 1].count));
  });

  it('one account on two devices is one person, at their furthest', () => {
    const rows = onePerPerson([person(3, 'signed', { user_id: 'x' }), person(1, 'trial', { user_id: 'x' }), person(1, 'opened')]);
    expect(rows).toHaveLength(2);
    expect(countSteps(rows).trial).toBe(1);
    expect(rows.find((r) => r.user_id === 'x')?.started).toEqual(at(3));
  });

  it('gives the two rates that matter, with the change in points', () => {
    const rows = [
      ...many(10, () => person(1, 'opened')), ...many(8, () => person(1, 'paywall')), ...many(2, () => person(1, 'trial')),
      ...many(16, () => person(10, 'opened')), ...many(4, () => person(10, 'paywall')),
    ];
    const { rates } = buildConversion(rows, week, 0, null);
    expect(rates.onboarding).toMatchObject({ num: 10, den: 20, pct: 50, deltaPts: 30 });
    // Only four people saw the paywall before: too few to compare with.
    expect(rates.paywall).toMatchObject({ num: 2, den: 10, pct: 20, deltaPts: null });
  });

  it('names the step that loses the most people', () => {
    expect(biggestLoss(countSteps([...many(9, () => person(1, 'paywall')), person(1, 'opened')]))).toMatchObject({ key: 'tapped', lost: 9, lostPct: 100 });
  });

  it('says a range, wide when few were counted', () => {
    const few = rate(1, 2);
    const lots = rate(500, 1000);
    expect(few.high - few.low).toBeGreaterThan(70);
    expect(lots.high - lots.low).toBeLessThan(7);
    expect(rate(0, 0)).toMatchObject({ pct: 0, low: 0, high: 0 });
  });

  it('only calls a winner when luck is unlikely', () => {
    expect(verdict(rate(5, 100), rate(3, 10))).toBe('EARLY');
    expect(verdict(rate(5, 100), rate(7, 100))).toBe('SAME');
    expect(verdict(rate(5, 100), rate(25, 100))).toBe('BETTER');
    expect(verdict(rate(60, 100), rate(30, 100))).toBe('WORSE');
  });

  it('compares the new onboarding with the days before it, leaving out old copies opened since', () => {
    const release = { version: 'v2', at: at(3) };
    const r = buildConversion(
      [person(5, 'signed'), person(10, 'paywall'), person(40, 'trial'), person(1, 'paywall', { flow: 'v2' }), person(1, 'opened')],
      week, 0, release,
    );
    expect(daysBefore(release.at, NOW)).toBe(14);
    expect(r.compare).toMatchObject({ peopleBefore: 2, peopleAfter: 1 });
    expect(r.compare?.secondsToPaywall).toEqual({ before: 240, after: 240 });
    expect(buildConversion([], week, 0, null).compare).toBeNull();
  });

  it('puts people on the viewer’s own day, and smooths the rate over a week', () => {
    // 23:30 UTC on Dec 21 is already Dec 22 in UTC+1.
    const late = person(0, 'paywall', { started: new Date('2026-12-21T23:30:00Z') });
    const r = buildConversion([late, ...many(5, () => person(5, 'opened'))], week, -60, null);
    expect(r.series.find((d) => d.day === '2026-12-22')).toMatchObject({ opened: 1, onboardingPct: 16.7, paywallPct: null });
    expect(r.series.reduce((a, d) => a + d.opened, 0)).toBe(r.totals.opened.value);
  });
});
