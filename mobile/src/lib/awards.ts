/** Awards: medals for real milestones. They pay nothing; having won them is the point. */
import { useCallback } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { AwardId, Grade } from '~/components/prize/Award';
import { api } from './api';

export interface AwardTier {
  level: number;
  target: number;
  name: string;
  description: string;
  isUnlocked: boolean;
  isNew: boolean;
  unlockedAt: string | null;
}

export interface AwardRow {
  id: string;
  title: string;
  currentMetricVal: number;
  tiers: AwardTier[];
}

/** One family of medals, as the pages show it. */
export interface Award {
  id: AwardId;
  title: string;
  now: number;
  tiers: AwardTier[];
  /** The highest level won, 0 for none. */
  won: number;
  next: AwardTier | null;
  /** 0–1 of the way to the next level. */
  part: number;
}

export interface NewAward {
  badgeId: string;
  tier: number;
  tierName: string;
  maxTier: number;
  description: string;
}

export const awardKeys = {
  all: '/api/gamification/achievements',
  unseen: '/api/gamification/achievements/unseen',
};

const COUNTS: Record<AwardId, [one: string, many: string] | null> = {
  novice: null,
  wildfire: ['day in a row', 'days in a row'],
  sage: ['XP', 'XP'],
  champion: ['lesson', 'lessons'],
  sharpshooter: ['first-try answer', 'first-try answers'],
  explorer: ['course', 'courses'],
  marathon: ['day of learning', 'days of learning'],
  helper: ['learner helped', 'learners helped'],
};
export const isAward = (id: string): id is AwardId => id in COUNTS;

/** A short ladder still starts at bronze and ends with the crown. */
const LADDER: Record<number, Grade[]> = { 1: [3], 2: [3, 5], 3: [1, 3, 5], 4: [1, 2, 3, 5], 5: [1, 2, 3, 4, 5] };
export const gradeOf = (level: number, max: number): Grade => (LADDER[max] ?? LADDER[5])[level - 1] ?? 5;

/** The number on the plaque: "2.5K". A one-off has a star instead. */
export function markOf(id: AwardId, target: number): string | undefined {
  if (id === 'novice') return undefined;
  return target >= 1000 ? `${target / 1000}K` : String(target);
}

/** "6 of 14 days in a row" */
export function progressLine(a: Award): string | null {
  const unit = COUNTS[a.id];
  if (!unit || !a.next) return null;
  return `${a.now.toLocaleString()} of ${a.next.target.toLocaleString()} ${a.next.target === 1 ? unit[0] : unit[1]}`;
}

export function readAwards(rows: AwardRow[]): Award[] {
  return rows.flatMap((r) => {
    if (!isAward(r.id) || r.tiers.length === 0) return [];
    const won = r.tiers.reduce((n, t) => (t.isUnlocked ? Math.max(n, t.level) : n), 0);
    const next = r.tiers.find((t) => !t.isUnlocked) ?? null;
    const a: Award = { id: r.id, title: r.title, now: r.currentMetricVal, tiers: r.tiers, won, next, part: next ? Math.min(1, r.currentMetricVal / next.target) : 1 };
    // Helping other learners happens on the website, so here it only appears once it has begun.
    return a.id === 'helper' && won === 0 && a.now === 0 ? [] : [a];
  });
}

export const countOf = (list: Award[]) => ({
  won: list.reduce((n, a) => n + a.tiers.filter((t) => t.isUnlocked).length, 0),
  total: list.reduce((n, a) => n + a.tiers.length, 0),
});

/** The one that's nearly theirs. */
export const closest = (list: Award[]): Award | null => list.filter((a) => a.next && a.id !== 'novice').sort((a, b) => b.part - a.part)[0] ?? null;

const when = (a: Award) => a.tiers.reduce((m, t) => (t.unlockedAt && t.unlockedAt > m ? t.unlockedAt : m), '');
const worth = (a: Award) => gradeOf(a.won, a.tiers.length);
/** One medal per family, the best of each, the rarest first. */
export const bestWon = (list: Award[]): Award[] => list.filter((a) => a.won > 0).sort((a, b) => worth(b) - worth(a) || when(b).localeCompare(when(a)));

/** Several at once become one per family: the highest level of each. The rarest leads. */
export function newest(unseen: NewAward[]): (NewAward & { badgeId: AwardId })[] {
  const top = new Map<AwardId, NewAward & { badgeId: AwardId }>();
  for (const n of unseen) {
    const id = n.badgeId;
    if (isAward(id) && (top.get(id)?.tier ?? 0) < n.tier) top.set(id, { ...n, badgeId: id });
  }
  return [...top.values()].sort((a, b) => gradeOf(b.tier, b.maxTier) - gradeOf(a.tier, a.maxTier) || b.tier - a.tier);
}

const PAST: [RegExp, string][] = [
  [/^Complete onboarding and start\b/, 'You started'],
  [/^Reach/, 'You reached'],
  [/^Earn/, 'You earned'],
  [/^Complete/, 'You finished'],
  [/^Answer/, 'You answered'],
  [/^Enroll in/, 'You joined'],
  [/^Study/, 'You studied'],
  [/^Help/, 'You helped'],
];
/** The task in the server's words ("Complete 5 lessons") as something they did. */
export function didIt(description: string): string {
  const hit = PAST.find(([re]) => re.test(description));
  return `${hit ? description.replace(hit[0], hit[1]) : description}.`;
}

export function useAwards() {
  const { data, error, isValidating, mutate } = useSWR<{ achievements: AwardRow[] }>(awardKeys.all);
  return { awards: data && readAwards(data.achievements ?? []), error: error as unknown, isValidating, mutate };
}

export const useNewAwards = () => useSWR<{ unseen: NewAward[] }>(awardKeys.unseen);

/** Seen once is seen everywhere, the website included. */
export function useMarkSeen() {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (seen: { badgeId: string; tier: number }[]) => {
      void mutate(awardKeys.unseen, { unseen: [] }, { revalidate: false });
      await Promise.all(seen.map((s) => api('/api/gamification/achievements/mark-seen', { method: 'POST', body: { badgeId: s.badgeId, level: s.tier } }).catch(() => undefined)));
      void mutate(awardKeys.all);
    },
    [mutate],
  );
}
