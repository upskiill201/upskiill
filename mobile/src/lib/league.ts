/** The weekly league: what to say about where you stand, and who moved while you were away. */
import { getLeagueMeta, type LeagueTier } from '@/lib/leagues';
import { color, deep, mix, shade } from '~/theme/tokens';
import type { LeagueBoard, WeekResult } from './habits';
import { storage } from './storage';

/** The league's colour, deep enough to carry white words. Plain grey is no way to celebrate, so silver leans blue. */
export const leagueTone = (tier: LeagueTier) => (tier === 'SILVER' ? mix(color.indigo, 42, shade(getLeagueMeta(tier).colors.dark, 82)) : deep(getLeagueMeta(tier).colors.dark, 82));

const first = (name: string) => name.split(' ')[0];

export interface Race {
  tone: 'up' | 'down' | 'mid';
  title: string;
  lines: string[];
}

/** Where you stand, and the XP that would change it. */
export function raceOf(b: LeagueBoard): Race | null {
  const me = b.standings.find((r) => r.isMe);
  if (!b.joined || !me || b.myRank === null) return null;
  const above = b.standings.find((r) => r.rank === b.myRank! - 1);
  const cut = b.promotionCutoff;
  const up = cut !== null && b.myRank <= cut;
  const down = b.demotionStartRank !== null && b.myRank >= b.demotionStartRank;
  const gap = (xp: number) => Math.max(1, xp - me.weeklyXp + 1);
  const lines: string[] = [];
  if (above) lines.push(`${gap(above.weeklyXp)} XP to pass ${first(above.name)}.`);
  else lines.push(b.standings.length > 1 ? "You're in front. Keep your lead." : "You're the first one here. Set the pace.");
  const last = cut !== null && !up ? b.standings.find((r) => r.rank === cut) : undefined;
  if (up) lines.push('Stay here until the week ends to move up.');
  else if (last && last.userId !== above?.userId) lines.push(`${gap(last.weeklyXp)} XP to reach the promotion zone.`);
  return { tone: up ? 'up' : down ? 'down' : 'mid', title: up ? "You're in the promotion zone" : down ? "You're in the demotion zone" : `You're number ${b.myRank}`, lines };
}

/** The end-of-week screen's words. */
export function resultWords(r: WeekResult): { title: string; line: string; good: boolean } {
  const from = getLeagueMeta(r.league).name;
  const to = getLeagueMeta(r.toTier).name;
  const place = r.rank ? `You finished number ${r.rank} with ${r.totalXp.toLocaleString()} XP.` : '';
  switch (r.outcome) {
    case 'PROMOTED':
      return { title: `You're in the ${to}!`, line: place, good: true };
    case 'CHAMPION':
      return { title: 'Champion!', line: `${place} You won the Diamond Tournament.`, good: true };
    case 'TOURNAMENT_EXIT':
      return { title: 'What a tournament', line: `${place} You're back in the ${to}.`, good: true };
    case 'DEMOTED':
      return { title: `Back to the ${to}`, line: `${place} One good week takes you up again.`, good: false };
    case 'INACTIVE_DEMOTED':
      return { title: `Back to the ${to}`, line: 'You missed a week. One lesson puts you on the new board.', good: false };
    default:
      return { title: `You held your place`, line: `${place} You stay in the ${from}.`, good: true };
  }
}

const LAST = 'league:last-visit';

/** Everyone's rank the last time this learner looked, for the arrows. */
export function ranksLastTime(weekStart: string): Record<string, number> {
  try {
    const held = JSON.parse(storage.get(LAST) ?? 'null') as { weekStart: string; ranks: Record<string, number> } | null;
    return held?.weekStart === weekStart ? held.ranks : {};
  } catch {
    return {};
  }
}

export function rememberRanks(b: LeagueBoard): void {
  storage.set(LAST, JSON.stringify({ weekStart: b.weekStart, ranks: Object.fromEntries(b.standings.map((r) => [r.userId, r.rank])) }));
}
