/** Opening a chest from a list: the full-screen opening, then everything it changed. */
import { useState, type ReactNode } from 'react';
import { GiftModal } from '~/components/celebrate/Gift';
import { prizeOf, useRefreshHabits, type QuestReward } from '~/lib/habits';

interface Opening {
  id: string;
  title: string;
  claim: () => Promise<QuestReward>;
  onWon?: () => void;
}

export function useChests(): { openChest: (o: Opening) => void; chestModal: ReactNode } {
  const refresh = useRefreshHabits();
  const [now, setNow] = useState<Opening | null>(null);
  return {
    openChest: setNow,
    chestModal: (
      <GiftModal
        gift={
          now && {
            id: now.id,
            title: now.title,
            prizes: async () => [prizeOf(await now.claim())],
            openLine: 'You earned this one.',
            doneLabel: 'Collect',
            onDone: (won) => {
              setNow(null);
              // A chest that wouldn't open may already be open: look again either way.
              void refresh();
              if (won) now.onWon?.();
            },
          }
        }
      />
    ),
  };
}
