/**
 * What happened while the learner was away, one full screen each, once each:
 * the streak ended, a freeze saved it, the league's week is over, or an award
 * was won. Lives on the map, and stays quiet while anything else is open.
 */
import { useEffect, useState } from 'react';
import { Modal } from 'react-native';
import { yesterdayWasFrozen } from '@/lib/streak/week';
import { isAward, useNewAwards, type NewAward } from '~/lib/awards';
import { seenResult, useRecentDays, useStreak, useWeekResults, type WeekResult } from '~/lib/habits';
import { storage } from '~/lib/storage';
import { dayKey } from '~/shared/streak-types';
import { AwardsWon } from './awards/AwardsWon';
import { Streak } from './celebrate/Streak';
import { WeekOver } from './league/WeekOver';
import { StreakEnded, StreakSaved } from './streak/News';
import type { Offer } from './streak/Repair';

type Item = { key: string } & ({ kind: 'ended'; offer: Offer } | { kind: 'saved'; days: number; left: number } | { kind: 'week'; result: WeekResult; all: string[] } | { kind: 'awards'; unseen: NewAward[] });

const seen = (key: string) => storage.get(`news:${key}`) === '1';

export function News({ quiet }: { quiet: boolean }) {
  const { data: streak } = useStreak();
  const days = useRecentDays();
  const { data: weeks, mutate: mutateWeeks } = useWeekResults();
  const { data: won } = useNewAwards();
  const [open, setOpen] = useState<Item | null>(null);
  const [repaired, setRepaired] = useState<number | null>(null);

  let next: Item | null = null;
  const offer = streak?.repair?.available ? streak.repair : null;
  const results = weeks?.results ?? [];
  const last = results.at(-1);
  const awards = (won?.unseen ?? []).filter((n) => isAward(n.badgeId));
  if (offer && !seen(`ended:${offer.lostStreak}:${offer.expiresAt}`)) {
    next = { key: `ended:${offer.lostStreak}:${offer.expiresAt}`, kind: 'ended', offer };
  } else if (streak && !streak.hasCompletedToday && streak.currentStreak > 0 && yesterdayWasFrozen(days) && !seen(`saved:${dayKey(new Date())}`)) {
    next = { key: `saved:${dayKey(new Date())}`, kind: 'saved', days: streak.currentStreak, left: streak.freezesAvailable };
  } else if (last && !seen(`week:${last.weekStart}`)) {
    // After a long break only the latest week is worth a screen.
    next = { key: `week:${last.weekStart}`, kind: 'week', result: last, all: results.map((r) => r.weekStart) };
  } else if (awards.length > 0) {
    const key = `awards:${awards.map((n) => n.badgeId + n.tier).join()}`;
    if (!seen(key)) next = { key, kind: 'awards', unseen: awards };
  }

  const key = quiet || open || repaired !== null ? null : (next?.key ?? null);
  useEffect(() => {
    if (!key || !next) return;
    const item = next;
    // A breath on the map first, so it never feels like an ad.
    const t = setTimeout(() => {
      storage.set(`news:${item.key}`, '1');
      setOpen(item);
    }, 700);
    return () => clearTimeout(t);
    // The key names the item; a fresh copy of the same news changes nothing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const close = () => {
    if (open?.kind === 'week') {
      void Promise.all(open.all.map((w) => seenResult(w).catch(() => undefined)));
      void mutateWeeks({ results: [] }, { revalidate: false });
    }
    setOpen(null);
  };

  return (
    <Modal visible={open !== null || repaired !== null} animationType="fade">
      {repaired !== null ? (
        <Streak days={repaired} todayDone={false} line="Good as new. One lesson today keeps it going." onDone={() => setRepaired(null)} />
      ) : open?.kind === 'ended' ? (
        <StreakEnded
          offer={open.offer}
          onDone={close}
          onRepaired={(n) => {
            setRepaired(n);
            setOpen(null);
          }}
        />
      ) : open?.kind === 'saved' ? (
        <StreakSaved days={open.days} freezesLeft={open.left} onDone={close} />
      ) : open?.kind === 'week' ? (
        <WeekOver result={open.result} onDone={close} />
      ) : open?.kind === 'awards' ? (
        <AwardsWon unseen={open.unseen} onDone={close} />
      ) : null}
    </Modal>
  );
}
