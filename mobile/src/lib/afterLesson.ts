/** What a lesson changed: quests that moved, and places gained in the league. */
import { computeClimb, type Board, type Climb } from '@/lib/leaderboard/leagueClimb';
import { isDone, type DailyQuest } from '@/lib/quests/dailyQuests';

export interface Snapshot {
  quests: DailyQuest[] | undefined;
  board: Board | undefined;
}

/** The quests this lesson moved. Without a "before" there's nothing to compare. */
export function movedQuests(before: Snapshot, after: Snapshot): DailyQuest[] {
  if (!before.quests || !after.quests) return [];
  return after.quests.filter((q) => {
    const old = before.quests?.find((b) => b.id === q.id);
    return old !== undefined && q.currentProgress > old.currentProgress && !isDone(old);
  });
}

export const climbOf = (before: Snapshot, after: Snapshot): Climb | null => (before.board && after.board ? computeClimb(before.board, after.board) : null);
