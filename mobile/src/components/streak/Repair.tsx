/** Bringing a broken streak back: the offer, the price, and the moment it works. */
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Txt } from '~/components/Txt';
import { repairStreak, timeLeft, useNow, useRefreshHabits } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { useStats } from '~/lib/queries';
import { play } from '~/lib/sounds';
import type { StreakStats } from '~/shared/streak-types';
import { ART } from '~/theme/art';
import { color, tint } from '~/theme/tokens';

export type Offer = NonNullable<StreakStats['repair']>;

/** The button's words and what it does, for the streak page and the "streak ended" screen. */
export function useRepair(offer: Offer | undefined, onRepaired: (days: number) => void) {
  const { data: stats } = useStats();
  const refresh = useRefreshHabits();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cost = offer?.costCoins ?? 0;
  const affordable = cost === 0 || (stats?.coins ?? 0) >= cost;
  const repair = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const { streakDays } = await repairStreak();
      onRepaired(streakDays);
      void refresh();
    } catch (err) {
      haptic.error();
      play('error');
      setError(err instanceof Error ? err.message : "I couldn't repair it just now.");
    } finally {
      setBusy(false);
    }
  };
  return { repair, busy, error, affordable, short: Math.max(0, cost - (stats?.coins ?? 0)), label: cost === 0 ? 'Repair it free' : `Repair for ${cost} Coins` };
}

export function RepairCard({ offer, onRepaired }: { offer: Offer; onRepaired: (days: number) => void }) {
  const left = timeLeft(offer.expiresAt, useNow());
  const r = useRepair(offer, onRepaired);
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Art name="pace10" size={64} />
        <View style={styles.flex}>
          <Txt size={21} weight="display" leading={1.15}>
            Bring back your {offer.lostStreak}-day streak
          </Txt>
          <Txt size={14.5} weight="bold" color={color.inkSoft}>
            As if you never missed a day.{left ? ` You have ${left} left.` : ''}
          </Txt>
        </View>
      </View>
      {r.error && (
        <Txt size={14} weight="bold" color={color.wrongInk} accessibilityLiveRegion="polite">
          {r.error}
        </Txt>
      )}
      {r.affordable ? (
        <Button tone={ART.od} label={r.label} busy={r.busy} onPress={() => void r.repair()} />
      ) : (
        <>
          <Txt size={14.5} weight="bold" color={color.inkSoft}>
            It costs {offer.costCoins} Coins and you need {r.short} more. Quest chests are the quickest way.
          </Txt>
          <Button tone={ART.od} label="See my quests" onPress={() => router.navigate('/quests')} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, borderRadius: 28, backgroundColor: tint(ART.o, 14), padding: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
});
