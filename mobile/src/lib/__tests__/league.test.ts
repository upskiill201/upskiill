import { ApiError } from '../api';
import { lockedFrom } from '../community';
import type { LeagueBoard } from '../habits';
import { hasCounted, withXp } from '../league';

const row = (rank: number, userId: string, weeklyXp: number) => ({ rank, userId, name: userId, avatarUrl: null, weeklyXp, isMe: userId === 'me' });
const board = (standings: LeagueBoard['standings'], over: Partial<LeagueBoard> = {}): LeagueBoard => ({
  weekStart: '2026-12-21', weekEndsAt: '2026-12-28', tournamentWins: 0, league: 'BRONZE', joined: true, promotionCutoff: 2, demotionStartRank: null, standings, myRank: standings.find((r) => r.isMe)?.rank ?? null, ...over,
});

describe('XP on the league board', () => {
  const before = board([row(1, 'a', 50), row(2, 'b', 30), row(3, 'me', 20)]);

  it('moves the learner up at once', () => {
    const after = withXp(before, 15);
    expect(after.myRank).toBe(2);
    expect(after.standings.map((r) => [r.rank, r.userId, r.weeklyXp])).toEqual([[1, 'a', 50], [2, 'me', 35], [3, 'b', 30]]);
  });

  it('leaves whoever had the XP first in front on a tie', () => {
    expect(withXp(before, 10).myRank).toBe(3);
  });

  it('changes nothing for someone not on the board', () => {
    const out = board([row(1, 'a', 50)], { joined: false });
    expect(withXp(out, 10)).toBe(out);
  });

  it('knows when the server has counted it', () => {
    expect(hasCounted(before, before, 15)).toBe(false);
    expect(hasCounted(withXp(before, 15), before, 15)).toBe(true);
    expect(hasCounted(board([row(1, 'me', 15)]), board([], { joined: false }), 15)).toBe(true);
    expect(hasCounted(board([], { joined: false }), undefined, 15)).toBe(false);
  });
});

describe('a closed community', () => {
  const locked = (more: object) => new ApiError('no', 403, { error: { code: 'COMMUNITY_LOCKED' }, communityName: 'Coding', memberCount: 9, ...more });

  it('reads the lessons rule', () => {
    expect(lockedFrom(locked({ lessonsDone: 1, lessonsNeeded: 2, courseId: 'c1' }))).toMatchObject({ reason: 'LESSONS', left: 1, courseId: 'c1' });
  });

  it('reads the topic rule', () => {
    expect(lockedFrom(locked({ reason: 'PLAN', topic: 'coding' }))).toMatchObject({ reason: 'PLAN', topic: 'coding' });
    expect(lockedFrom(locked({ reason: 'COURSE', topic: 'coding' }))).toMatchObject({ reason: 'COURSE' });
  });
});
