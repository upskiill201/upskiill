import type { Climb } from '@/lib/leaderboard/leagueClimb';
import { finishKind, plain, say } from '~/lib/voice';

const climb = (o: Partial<Climb>): Climb => ({ kind: 'up', league: 'SILVER', fromRank: 8, toRank: 7, passed: ['Mateo García'], rows: [], previousRank: {}, myXpBefore: 0, myXpAfter: 10, inPromotion: false, nextUp: null, shared: false, ...o });
/** The pools are random, so ask often enough to meet every line. */
const all = (pick: () => string) => [...new Set(Array.from({ length: 300 }, pick))];

describe("Tey's lines", () => {
  it('takes the emoji and the dashes out', () => {
    expect(plain('Nice — that counts. 🚀 👀')).toBe('Nice, that counts.');
  });
  it('always has something to say, with nothing left unfilled', () => {
    const lines = [
      ...(['practice', 'perfect', 'onFire', 'standard'] as const).flatMap((k) => all(() => say.lesson(k, 6))),
      ...all(() => say.phase('apply')),
      ...all(() => say.phase('reflect', 9)),
      ...[1, 2, 3, 7, 12, 30, 100, 365].flatMap((d) => all(() => say.streak(d))),
      ...all(() => say.streakSaved(6)),
      ...all(say.streakLost),
      ...all(say.chestShut),
      ...['common', 'RARE', 'EPIC', 'LEGENDARY'].flatMap((r) => all(() => say.chestOpen(r))),
      ...['COMMON', 'RARE', 'EPIC', 'LEGENDARY'].flatMap((r) => all(() => say.bought(r))),
      ...all(say.setDone),
      ...all(say.badge),
      ...[true, false].flatMap((d) => all(() => say.quests(d))),
      ...(['PROMOTED', 'CHAMPION', 'TOURNAMENT_EXIT', 'DEMOTED', 'INACTIVE_DEMOTED', 'STAYED'] as Parameters<typeof say.week>[0][]).flatMap((o) => all(() => say.week(o, 4))),
      ...[climb({}), climb({ kind: 'joined', fromRank: null, passed: [] }), climb({ kind: 'zone' }), climb({ toRank: 1 }), climb({ fromRank: 12 }), climb({ passed: [] })].flatMap((c) => all(() => say.climb(c))),
    ];
    for (const l of lines) {
      expect(l.length).toBeGreaterThan(2);
      expect(l).not.toMatch(/undefined|null|NaN|\{|\p{Extended_Pictographic}|\bgems?\b|\bPro\b/u);
    }
    // Three lines in his bubble at most on a normal phone.
    expect(lines.filter((l) => l.length > 95)).toEqual([]);
  });
  it('knows a perfect lesson from a long run', () => {
    expect(finishKind({ isReview: false, perfect: true, run: 9 })).toBe('perfect');
    expect(finishKind({ isReview: false, perfect: false, run: 5 })).toBe('onFire');
    expect(finishKind({ isReview: true, perfect: true, run: 9 })).toBe('practice');
  });
});
