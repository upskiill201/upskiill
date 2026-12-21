import type { BoardRow } from '@/lib/leaderboard/leagueClimb';
import type { DailyQuest } from '@/lib/quests/dailyQuests';
import { climbOf, movedQuests } from '../afterLesson';
import { describeDay, prizeOf, timeLeft, type LeagueBoard, type WeekResult } from '../habits';
import { raceOf, resultWords } from '../league';

const row = (rank: number, weeklyXp: number, isMe = false): BoardRow => ({ rank, userId: isMe ? 'me' : `u${weeklyXp}`, name: `Person${rank} Last`, avatarUrl: null, weeklyXp, isMe });
const board = (xp: number[], mine: number, over: Partial<LeagueBoard> = {}): LeagueBoard => {
  const standings = [...xp, mine].sort((a, b) => b - a).map((x, i) => row(i + 1, x, x === mine));
  return { weekStart: '2026-12-14', weekEndsAt: '2026-12-21T00:00:00Z', league: 'SILVER', tournamentWins: 0, joined: true, myRank: standings.find((r) => r.isMe)!.rank, promotionCutoff: 2, demotionStartRank: 5, standings, ...over };
};
const quest = (id: string, currentProgress: number, targetValue = 3): DailyQuest => ({ id, title: id, objectiveType: 'LESSON_COUNT', currentProgress, targetValue, reward: { type: 'COINS', amount: 10 } });

describe('where you stand in the league', () => {
  it('gives the XP to pass the next person and to reach the zone', () => {
    const r = raceOf(board([100, 90, 60, 20], 50))!;
    expect(r.title).toBe("You're number 4");
    expect(r.lines).toEqual(['11 XP to pass Person3.', '41 XP to reach the promotion zone.']);
  });
  it('says the same gap once when the next person is the cut-off', () => {
    expect(raceOf(board([100, 90, 20], 50))!.lines).toEqual(['41 XP to pass Person2.']);
  });
  it('knows both zones, first place and an empty board', () => {
    expect(raceOf(board([40, 30], 50))!).toMatchObject({ tone: 'up', lines: ["You're in front. Keep your lead.", 'Stay here until the week ends to move up.'] });
    expect(raceOf(board([100, 90, 80, 70], 10))!.tone).toBe('down');
    expect(raceOf(board([], 10))!.lines[0]).toMatch(/first one here/);
    expect(raceOf(board([10], 20, { joined: false }))).toBeNull();
  });
  it('has kind words for every way a week can end', () => {
    const week = (outcome: WeekResult['outcome'], toTier: WeekResult['toTier']) => resultWords({ weekStart: 'w', league: 'SILVER', toTier, rank: 3, totalXp: 1200, outcome });
    expect(week('PROMOTED', 'GOLD')).toMatchObject({ title: "You're in the Gold League!", good: true });
    expect(week('DEMOTED', 'BRONZE').good).toBe(false);
    expect(week('STAYED', 'SILVER').line).toContain('You stay in the Silver League.');
  });
});

describe('after a lesson', () => {
  const none = { quests: undefined, board: undefined };
  it('shows only quests this lesson moved', () => {
    const before = { ...none, quests: [quest('a', 1), quest('b', 3), quest('c', 0)] };
    const after = { ...none, quests: [quest('a', 2), quest('b', 4), quest('c', 0)] };
    expect(movedQuests(before, after).map((q) => q.id)).toEqual(['a']);
    expect(movedQuests(none, after)).toEqual([]);
  });
  it('shows the league only when you climbed', () => {
    const b = { ...none, board: board([100, 90, 60], 50) };
    expect(climbOf(b, { ...none, board: board([100, 90, 60], 55) })).toBeNull();
    expect(climbOf(b, { ...none, board: board([100, 90, 60], 70) })).toMatchObject({ kind: 'up', fromRank: 4, toRank: 3, passed: ['Person4 Last'] });
    expect(climbOf(none, b)).toBeNull();
  });
});

describe('small words', () => {
  it('counts down a repair and stops at zero', () => {
    const now = Date.parse('2026-12-16T10:00:00Z');
    expect(timeLeft('2026-12-16T19:20:00Z', now)).toBe('9h 20m');
    expect(timeLeft('2026-12-16T10:05:00Z', now)).toBe('5m');
    expect(timeLeft('2026-12-16T09:59:00Z', now)).toBeNull();
  });
  it('names prizes and days', () => {
    expect(prizeOf({ type: 'STREAK_FREEZE', amount: 1 }).label).toBe('1 streak freeze');
    expect(prizeOf({ type: 'COINS', amount: 25 }).label).toBe('+25 Coins');
    const day = { date: '2026-12-10', dayNumber: 10, lessonsCompleted: 1, xpEarned: 20, isCompleted: true, isToday: false, isFuture: false, status: 'lesson' as const };
    expect(describeDay(day)).toContain('1 lesson, 20 XP');
  });
});
