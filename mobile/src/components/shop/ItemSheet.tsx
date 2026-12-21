/** One thing up close: what it does, shown for real, and the one button that makes sense right now. */
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { Sheet } from '~/components/Sheet';
import { Txt } from '~/components/Txt';
import { timeLeft } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { lineOf, oddsOf, stateOf, useBuy, useWear, whereOf, type Bought, type ShopCatalog, type ShopItem } from '~/lib/shop';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { TryOn } from './Look';
import { Price } from './Price';

interface ItemSheetProps {
  item: ShopItem | null;
  catalog: ShopCatalog;
  xp: number;
  now: number;
  onClose: () => void;
  onBought: (item: ShopItem, bought: Bought) => void;
}

export function ItemSheet({ item, ...rest }: ItemSheetProps) {
  return (
    <Sheet open={item !== null} onClose={rest.onClose} label={item?.name ?? ''}>
      {item && <Inside key={item.id} item={item} {...rest} />}
    </Sheet>
  );
}

function Inside({ item, catalog, xp, now, onClose, onBought }: ItemSheetProps & { item: ShopItem }) {
  const buy = useBuy();
  const wear = useWear();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const state = stateOf(item, { now, xp });
  const chest = catalog.chests.find((c) => c.item?.id === item.id);
  const where = whereOf(item);
  const set = catalog.collections.find((c) => c.rewardItemId === item.id);

  const attempt = async (act: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await act();
    } catch (err) {
      haptic.error();
      play('error');
      setError(err instanceof Error ? err.message : "That didn't work. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  };
  const go = (to: '/quests' | '/streak') => {
    onClose();
    // The sheet has to be gone before the next screen comes in.
    setTimeout(() => (to === '/streak' ? router.push(to) : router.navigate(to)), 60);
  };

  const price = `${item.price.toLocaleString('en-US')} Coins`;
  return (
    <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
      <TryOn item={item} />
      <View style={styles.words}>
        <Txt size={28} weight="display" center leading={1.1} accessibilityRole="header">
          {item.name}
        </Txt>
        <Txt size={16} weight="bold" center color={color.inkSoft}>
          {lineOf(item)}
        </Txt>
        {where && (
          <Txt size={13.5} weight="heavy" center color={color.textSecondary}>
            {where}
          </Txt>
        )}
        {item.id === 'STREAK_FREEZE' && (
          <Txt size={13.5} weight="heavy" center color={color.textSecondary}>
            You have {catalog.streakFreezeBank} of {Math.max(catalog.freezeCap, catalog.streakFreezeBank)}
          </Txt>
        )}
      </View>

      {chest && (
        <View style={styles.odds}>
          <Txt size={15} weight="heavy" center>
            At least {chest.coinFloor} Coins every time, plus one of these:
          </Txt>
          {oddsOf(chest.odds).map((o) => (
            <View key={o.label} style={styles.odd} accessible accessibilityLabel={`${o.label}: ${o.percent} percent`}>
              <Txt size={14.5} weight="bold" color={color.inkSoft} style={styles.flex}>
                {o.label}
              </Txt>
              <Txt size={15} weight="heavy">
                {o.percent}%
              </Txt>
            </View>
          ))}
        </View>
      )}

      {error && (
        <Txt size={14.5} weight="bold" center color={color.wrongInk} accessibilityLiveRegion="assertive">
          {error}
        </Txt>
      )}

      {state.kind === 'buy' && (
        <>
          {item.discountPercent > 0 && <Price item={item} size={17} />}
          <Button
            tone={color.correctDark}
            label={chest ? `Open for ${price}` : `Buy for ${price}`}
            busy={busy}
            onPress={() =>
              void attempt(async () => {
                const bought = await buy(item);
                onBought(item, bought);
              })
            }
          />
        </>
      )}
      {state.kind === 'short' && (
        <>
          <Bar tone={color.gold} value={catalog.coins / Math.max(1, item.price)} label={`${catalog.coins.toLocaleString('en-US')} / ${item.price.toLocaleString('en-US')}`} />
          <Txt size={15.5} weight="heavy" center>
            You need {state.by.toLocaleString('en-US')} more Coins.
          </Txt>
          <Button label="Earn Coins with quests" onPress={() => go('/quests')} />
        </>
      )}
      {state.kind === 'locked' && (
        <View style={styles.locked}>
          <View style={styles.lockedLine}>
            <Glyph name="lock" size={20} color={color.inkSoft} />
            <Txt size={16} weight="heavy">
              {state.line} to open it
            </Txt>
          </View>
          <Bar tone={color.brand} value={state.current / Math.max(1, state.target)} label={`${state.current.toLocaleString('en-US')} / ${state.target.toLocaleString('en-US')}`} />
          <Price item={item} size={15} />
        </View>
      )}
      {state.kind === 'running' && <Note line={`Working now. ${timeLeft(state.until, now) ?? 'A moment'} left.`} good />}
      {state.kind === 'full' && <Note line={state.line} />}
      {state.kind === 'owned' && <Note line="It's yours for good." good />}
      {state.kind === 'prize' && <Note line={set ? `Finish the ${set.name.replace(/ Collection$/, '')} set to win it. ${set.ownedCount} of ${set.totalCount} so far.` : 'A prize. Coins can’t buy it.'} />}
      {state.kind === 'repair' && <Button label="See my streak" onPress={() => go('/streak')} />}
      {(state.kind === 'wear' || state.kind === 'worn') && (
        <Button
          kind={state.kind === 'worn' ? 'quiet' : 'solid'}
          label={state.kind === 'worn' ? 'Take it off' : 'Put it on'}
          onPress={() =>
            void attempt(async () => {
              play(state.kind === 'worn' ? 'toggleOff' : 'toggleOn');
              await wear(item, state.kind === 'wear');
            })
          }
        />
      )}
    </ScrollView>
  );
}

const Note = ({ line, good }: { line: string; good?: boolean }) => (
  <View style={[styles.note, good && styles.good]}>
    <Txt size={15.5} weight="heavy" center color={good ? color.correctInk : color.inkSoft}>
      {line}
    </Txt>
  </View>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { gap: 16, paddingBottom: 8 },
  words: { gap: 4 },
  odds: { gap: 8, borderRadius: 22, backgroundColor: color.section, padding: 16 },
  odd: { flexDirection: 'row', alignItems: 'center' },
  locked: { gap: 12, alignItems: 'stretch', borderRadius: 22, backgroundColor: color.section, padding: 16 },
  lockedLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  note: { borderRadius: 20, backgroundColor: color.section, padding: 16 },
  good: { backgroundColor: color.correctBg },
});
