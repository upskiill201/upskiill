import { toGrowthRange, toTzOffset, windowOf } from './admin-growth.service';

describe('growth windows', () => {
  // 2026-12-04 14:30 UTC
  const now = Date.UTC(2026, 11, 4, 14, 30);

  it('today runs from local midnight to now, compared with the same hours yesterday', () => {
    // Lagos (UTC+1): getTimezoneOffset() is -60. Local midnight = 23:00 UTC the day before.
    const w = windowOf('today', -60, now);
    expect(w.from.toISOString()).toBe('2026-12-03T23:00:00.000Z');
    expect(w.to.toISOString()).toBe('2026-12-04T14:30:00.000Z');
    expect(w.prevFrom.toISOString()).toBe('2026-12-02T23:00:00.000Z');
    expect(w.prevTo.toISOString()).toBe('2026-12-03T14:30:00.000Z');
    expect(w.hourly).toBe(true);
  });

  it('today west of UTC starts on the right local day', () => {
    // New York (UTC-5): offset 300. 14:30 UTC = 09:30 local; midnight = 05:00 UTC.
    expect(windowOf('today', 300, now).from.toISOString()).toBe('2026-12-04T05:00:00.000Z');
    // 03:00 UTC = 22:00 the previous local day: today began 05:00 UTC on Dec 3.
    expect(windowOf('today', 300, Date.UTC(2026, 11, 4, 3)).from.toISOString()).toBe('2026-12-03T05:00:00.000Z');
  });

  it('day ranges compare with the period before', () => {
    const w = windowOf(7, 0, now);
    expect(w.to.getTime() - w.from.getTime()).toBe(7 * 86_400_000);
    expect(w.prevTo.getTime()).toBe(w.from.getTime());
    expect(w.hourly).toBe(false);
  });

  it('parses the query safely', () => {
    expect(toGrowthRange('today')).toBe('today');
    expect(toGrowthRange('7')).toBe(7);
    expect(toGrowthRange('junk')).toBe(30);
    expect(toTzOffset('-60')).toBe(-60);
    expect(toTzOffset('99999')).toBe(840);
    expect(toTzOffset(undefined)).toBe(0);
  });
});
