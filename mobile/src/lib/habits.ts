/** Streak, quests and leagues: what the server says, and the few things a learner can do about it. */
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import useSWR, { useSWRConfig } from 'swr';
import type { Board } from '@/lib/leaderboard/leagueClimb';
import type { LeagueTier } from '@/lib/leagues';
import { isClaimed, isDone, type ClaimResult, type DailyQuestsPayload } from '@/lib/quests/dailyQuests';
import type { PendingChest } from '@/lib/quests/streakChests';
import { monthOf, shiftMonth, type CalendarData, type CalendarDay, type StreakStats } from '~/shared/streak-types';
import type { Prize } from '~/components/celebrate/Gift';
import { api, tz } from './api';
import { hasCounted, withXp } from './league';
import { keys } from './queries';

// ── What each endpoint answers ──────────────────────────────────────────

export type QuestReward = { type: string; amount: number };

export interface Milestone {
  id: 'M1' | 'M2' | 'FINAL';
  kind: 'INTERMEDIATE' | 'FINAL';
  label: string;
  requiredDays: number;
  claimed: boolean;
  claimable: boolean;
  reward: QuestReward;
}

export interface MonthlyQuest {
  monthKey: string;
  monthLabel: string;
  status: string;
  dailyGoalXp: number;
  targetDays: number;
  goalDays: number;
  daysInMonth: number;
  daysRemaining: number;
  countedDays: string[];
  milestones: Milestone[];
}

export interface PastMonth {
  monthKey: string;
  monthLabel: string;
  targetDays: number;
  goalDays: number;
  completed: boolean;
  badgeId: string | null;
}

export interface LeagueBoard extends Board {
  weekEndsAt: string;
  tournamentWins: number;
}

export interface WeekResult {
  weekStart: string;
  league: LeagueTier;
  toTier: LeagueTier;
  rank: number | null;
  totalXp: number;
  outcome: 'PROMOTED' | 'DEMOTED' | 'STAYED' | 'CHAMPION' | 'TOURNAMENT_EXIT' | 'INACTIVE_DEMOTED';
}

// ── Reading ─────────────────────────────────────────────────────────────

export const habitKeys = {
  streak: () => `/api/streak/me?timezoneOffset=${tz()}`,
  calendar: (month: string) => `/api/streak/calendar?timezoneOffset=${tz()}&month=${month}`,
  quests: () => `/api/v2/missions/today?timezoneOffset=${tz()}`,
  monthly: () => `/api/v2/monthly-quest/current?timezoneOffset=${tz()}`,
  pastMonths: () => `/api/v2/monthly-quest/history?timezoneOffset=${tz()}`,
  chests: '/api/chest/pending',
  league: '/api/leagues/me',
  results: '/api/leagues/me/pending-results',
};

export const useStreak = () => useSWR<StreakStats>(habitKeys.streak());
export const useStreakMonth = (month: string | null) => useSWR<CalendarData>(month ? habitKeys.calendar(month) : null);
export const useQuests = () => useSWR<DailyQuestsPayload>(habitKeys.quests());
export const useMonthly = () => useSWR<MonthlyQuest>(habitKeys.monthly());
export const usePastMonths = () => useSWR<PastMonth[]>(habitKeys.pastMonths());
export const useWaitingChests = () => useSWR<{ chests: PendingChest[] }>(habitKeys.chests);
/** Live while it's on screen: a rival's XP moves the board as you watch. */
export const useLeague = (live = false) => useSWR<LeagueBoard>(habitKeys.league, { refreshInterval: live ? 30_000 : 0 });
export const useWeekResults = () => useSWR<{ results: WeekResult[] }>(habitKeys.results);

/** The last week of days, reaching into last month when this one is young. */
export function useRecentDays(): CalendarDay[] | undefined {
  const now = new Date();
  const month = monthOf(now);
  const needPrev = now.getDate() <= 7;
  const { data: cal } = useStreakMonth(month);
  const { data: prev } = useStreakMonth(needPrev ? shiftMonth(month, -1) : null);
  if (!cal || (needPrev && !prev)) return undefined;
  return [...(prev?.days ?? []), ...cal.days];
}

/** How many chests on the Quests tab are ready to open. */
export function useQuestsWaiting(): number {
  const { data: daily } = useQuests();
  const { data: monthly } = useMonthly();
  const { data: waiting } = useWaitingChests();
  return (daily?.missions?.filter((q) => isDone(q) && !isClaimed(q)).length ?? 0) + (monthly?.milestones?.filter((m) => m.claimable && !m.claimed).length ?? 0) + (waiting?.chests?.length ?? 0);
}

// ── Doing ───────────────────────────────────────────────────────────────

const post = <T>(path: string, body?: unknown) => api<T>(path, { method: 'POST', body: body ?? {} });

export const openQuestChest = async (id: string): Promise<QuestReward> => (await post<ClaimResult>(`/api/v2/missions/${id}/claim?timezoneOffset=${tz()}`)).claimedReward;
export const openMonthChest = async (id: Milestone['id']): Promise<QuestReward> => (await post<{ claimedReward: QuestReward }>(`/api/v2/monthly-quest/${id}/claim?timezoneOffset=${tz()}`)).claimedReward;
export async function openWaitingChest(id: string): Promise<QuestReward> {
  const r = await post<{ rewardType: string; rewardAmount: number }>(`/api/chest/${id}/open`);
  return { type: r.rewardType, amount: r.rewardAmount };
}
export const repairStreak = () => post<{ streakDays: number }>('/api/gamification/repair-streak', { timezoneOffset: tz() });
export const seenResult = (weekStart: string) => post('/api/leagues/me/ack-result', { weekStart });

/** The server adds XP to the league a moment after it answers, so it's asked at these times until it has. */
const ASK_AT = [350, 900, 1800, 3500, 7000];

/** XP just earned: your row moves now, and the server's board takes over once it has counted it. */
export function useCreditLeague() {
  const { cache, mutate } = useSWRConfig();
  return useCallback(
    (xp: number) => {
      if (xp <= 0) return;
      const before = cache.get(habitKeys.league)?.data as LeagueBoard | undefined;
      if (before) void mutate(habitKeys.league, withXp(before, xp), { revalidate: false });
      const ask = async (n: number) => {
        const board = await api<LeagueBoard>(habitKeys.league).catch(() => null);
        const last = n === ASK_AT.length - 1;
        if (board && (last || hasCounted(board, before, xp))) return void mutate(habitKeys.league, board, { revalidate: false });
        if (!last) setTimeout(() => void ask(n + 1), ASK_AT[n + 1] - ASK_AT[n]);
      };
      setTimeout(() => void ask(0), ASK_AT[0]);
    },
    [cache, mutate],
  );
}

/** After a lesson, a chest or a repair: everything these screens show is asked for again. */
export function useRefreshHabits() {
  const { mutate } = useSWRConfig();
  return useCallback(
    /** Without the league when `useCreditLeague` is looking after it. */
    ({ league = true }: { league?: boolean } = {}) =>
      Promise.all([
        mutate((k) => typeof k === 'string' && /^\/api\/(streak|v2\/|chest|leagues)/.test(k) && (league || k !== habitKeys.league)),
        mutate(keys.stats()),
        // XP lands on the board a moment later than everywhere else.
        league && new Promise((r) => setTimeout(r, 1500)).then(() => mutate(habitKeys.league)),
      ]).then(() => undefined, () => undefined),
    [mutate],
  );
}

// ── Small shared words and pictures ─────────────────────────────────────

/** What a chest held, as a drawing and a line. */
export function prizeOf({ type, amount }: QuestReward): Prize {
  switch (type) {
    case 'XP':
      return { art: 'xp', label: `+${amount} XP` };
    case 'FREEZE':
    case 'STREAK_FREEZE':
      return { art: 'ice', label: amount === 1 ? '1 streak freeze' : `${amount} streak freezes` };
    case 'HEARTS':
      return { art: 'heart', label: amount === 1 ? '1 heart' : `${amount} hearts` };
    case 'XP_BOOST':
      return { art: 'rocket', label: amount === 1 ? 'XP boost' : `${amount} XP boosts` };
    default:
      return { art: 'coin', label: `+${amount} Coins` };
  }
}

/** Re-reads the clock each half minute, and when the app comes back. */
export function useNow(everyMs = 30_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), everyMs);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') setNow(Date.now());
    });
    return () => {
      clearInterval(t);
      sub.remove();
    };
  }, [everyMs]);
  return now;
}

export const places = (n: number) => `${n} ${n === 1 ? 'place' : 'places'}`;
export const daysWord = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

/** "9h 20m", or null once it's gone. */
export function timeLeft(iso: string | null | undefined, now: number): string | null {
  if (!iso) return null;
  const mins = Math.floor((new Date(iso).getTime() - now) / 60_000);
  if (mins <= 0) return null;
  const h = Math.floor(mins / 60);
  return h > 0 ? `${h}h ${mins % 60}m` : `${mins}m`;
}

/** What a day on the calendar was. */
export function describeDay(d: CalendarDay): string {
  const when = new Date(`${d.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  if (d.isFuture) return `${when}. Still to come.`;
  if (d.status === 'lesson') return `${when}. ${d.lessonsCompleted} ${d.lessonsCompleted === 1 ? 'lesson' : 'lessons'}, ${d.xpEarned} XP.`;
  if (d.status === 'frozen') return `${when}. A freeze kept your streak.`;
  if (d.status === 'repaired') return `${when}. Streak repaired.`;
  return d.isToday ? `${when}. One lesson today lights it up.` : `${when}. No practice.`;
}
