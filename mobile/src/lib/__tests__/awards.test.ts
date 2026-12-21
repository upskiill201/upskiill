import { bestWon, closest, countOf, didIt, gradeOf, markOf, newest, progressLine, readAwards, type AwardRow } from '../awards';
import { cleanUsername } from '../profile';

const row = (id: string, now: number, targets: number[], best = now): AwardRow => ({
  id,
  title: id,
  currentMetricVal: now,
  tiers: targets.map((target, i) => ({ level: i + 1, target, name: `${id}${i + 1}`, description: '', isUnlocked: best >= target, isNew: false, unlockedAt: best >= target ? `2026-10-0${i + 1}` : null })),
});

describe('awards', () => {
  // A streak that was lost: 14 days once, 6 now.
  const list = readAwards([row('novice', 1, [1]), row('wildfire', 6, [3, 7, 14, 30, 50], 14), row('sharpshooter', 21, [10, 25, 75]), row('helper', 0, [1, 5]), row('brandNew', 3, [1])]);

  it('keeps what was won, hides helping until it starts, and skips families it has no medal for', () => {
    expect(list.map((a) => [a.id, a.won, a.next?.target])).toEqual([
      ['novice', 1, undefined],
      ['wildfire', 3, 30],
      ['sharpshooter', 1, 25],
    ]);
    expect(countOf(list)).toEqual({ won: 5, total: 9 });
  });

  it('points at the closest one and puts the rarest first', () => {
    expect(closest(list)?.id).toBe('sharpshooter');
    expect(progressLine(list[2])).toBe('21 of 25 first-try answers');
    expect(bestWon(list).map((a) => a.id)).toEqual(['wildfire', 'novice', 'sharpshooter']);
    expect(closest(readAwards([row('novice', 0, [1])]))).toBeNull();
  });

  it('gives every ladder a crown at the top, except a one-off', () => {
    expect([gradeOf(1, 1), gradeOf(3, 3), gradeOf(4, 4), gradeOf(5, 5), gradeOf(1, 3)]).toEqual([3, 5, 5, 5, 1]);
    expect([markOf('sage', 2500), markOf('sage', 1000), markOf('wildfire', 7), markOf('novice', 1)]).toEqual(['2.5K', '1K', '7', undefined]);
  });

  it('shows the highest of each family when several land together', () => {
    const won = (badgeId: string, tier: number, maxTier: number) => ({ badgeId, tier, maxTier, tierName: '', description: '' });
    expect(newest([won('champion', 1, 5), won('champion', 3, 5), won('marathon', 3, 3), won('later', 1, 1)]).map((n) => n.badgeId + n.tier)).toEqual(['marathon3', 'champion3']);
  });

  it('turns the task into something they did', () => {
    expect(didIt('Complete onboarding and start your journey')).toBe('You started your journey.');
    expect(didIt('Enroll in 3 courses')).toBe('You joined 3 courses.');
    expect(didIt('Reach a 7-day streak')).toBe('You reached a 7-day streak.');
  });
});

test('usernames only take what the server takes', () => expect(cleanUsername('Maya Codes!_é')).toBe('mayacodes_'));
