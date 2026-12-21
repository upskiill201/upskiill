/** Every award: the best ones on the podium, the closest one, and the whole collection. */
import { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AwardSheet } from '~/components/awards/AwardSheet';
import { Medal } from '~/components/awards/Medal';
import { BackButton } from '~/components/BackButton';
import { Bar } from '~/components/Bar';
import { Halo, Podium } from '~/components/celebrate/Glory';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { AWARD_LOOK } from '~/components/prize/Award';
import { Living } from '~/components/prize/Living';
import { page } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { bestWon, closest, countOf, progressLine, useAwards, type Award } from '~/lib/awards';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color, mix } from '~/theme/tokens';

const ROOM = mix(color.indigo, 74, color.ink);

export default function Awards() {
  const insets = useSafeAreaInsets();
  const { awards, error, isValidating, mutate } = useAwards();
  const [open, setOpen] = useState<Award | null>(null);
  const [pulling, setPulling] = useState(false);
  const { won, total } = countOf(awards ?? []);
  const near = awards ? closest(awards) : null;
  const show = (a: Award) => {
    haptic.tap();
    play('next');
    setOpen(a);
  };
  return (
    <View style={page.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            tintColor={color.white}
            onRefresh={() => {
              setPulling(true);
              void mutate().finally(() => setPulling(false));
            }}
          />
        }
      >
        <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
          <View style={styles.above} />
          <Txt size={32} weight="display" center leading={1.1} color={color.white} accessibilityRole="header">
            Awards
          </Txt>
          <Txt size={16} weight="heavy" center color={color.onColorSoft}>
            {awards ? `${won} of ${total} won` : ' '}
          </Txt>
          <Top awards={awards} />
        </View>
        <View style={page.body}>
          {!awards && error ? (
            <LoadFailed line="I couldn't load your awards. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : !awards ? (
            <View style={styles.gap} accessible accessibilityLabel="Loading your awards">
              <Skeleton height={116} radius={28} />
              <Skeleton height={190} radius={28} />
              <Skeleton height={190} radius={28} />
            </View>
          ) : (
            <>
              {near && <Nearly award={near} onPress={() => show(near)} />}
              <View style={styles.grid}>
                {awards.map((a, i) => (
                  <Animated.View key={a.id} entering={arrive(Math.min(i, 5))} style={styles.cell}>
                    <Family award={a} onPress={() => show(a)} />
                  </Animated.View>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <BackButton tone={mix(color.ink, 30, ROOM)} />
      <AwardSheet award={open} onClose={() => setOpen(null)} />
    </View>
  );
}

/** The three best, the rarest in the middle. With none yet, the first one to win waits there. */
function Top({ awards }: { awards: Award[] | undefined }) {
  const { width } = useWindowDimensions();
  const size = Math.min(150, width * 0.37);
  const best = awards ? bestWon(awards) : [];
  const middle = best[0] ?? (awards && closest(awards));
  const side = (a: Award | undefined) => <View style={{ width: size * 0.66 }}>{a && <Medal award={a} size={size * 0.66} />}</View>;
  return (
    <View style={[styles.top, { height: size * 1.72 }]}>
      {middle && (
        <>
          <Halo size={size * 2.4} c={best[0] ? AWARD_LOOK[middle.id].tone : color.white} />
          <View style={styles.trio}>
            {side(best[1])}
            <Living size={size}>
              <Medal award={middle} size={size} />
            </Living>
            {side(best[2])}
          </View>
          <View style={{ marginTop: -size * 0.16 }}>
            <Podium width={size * 2.3} tone={ROOM} />
          </View>
        </>
      )}
    </View>
  );
}

/** The next one within reach. */
function Nearly({ award, onPress }: { award: Award; onPress: () => void }) {
  if (!award.next) return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Closest to winning: ${award.next.name}. ${progressLine(award)}`} onPress={onPress} style={styles.nearly}>
      <Medal award={award} level={award.next.level} size={84} />
      <View style={styles.flex}>
        <Txt size={13.5} weight="heavy" color={color.textSecondary}>
          Closest to winning
        </Txt>
        <Txt size={23} weight="display" leading={1.1}>
          {award.next.name}
        </Txt>
        <View style={styles.bar}>
          <Bar value={award.part} tone={AWARD_LOOK[award.id].tone} back={color.white} height={16} />
        </View>
        <Txt size={14} weight="bold" color={color.inkSoft}>
          {progressLine(award)}
        </Txt>
      </View>
    </Pressable>
  );
}

function Family({ award, onPress }: { award: Award; onPress: () => void }) {
  const tone = AWARD_LOOK[award.id].tone;
  const held = award.won > 0;
  const name = held ? award.tiers[award.won - 1].name : (award.next?.name ?? award.title);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${held ? `Level ${award.won} of ${award.tiers.length}.` : 'Not won yet.'} ${progressLine(award) ?? ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.family, pressed && styles.pressed]}
    >
      <Medal award={award} size={128} />
      {award.tiers.some((t) => t.isNew) && (
        <View style={styles.fresh}>
          <Txt size={12} weight="heavy" color={color.white} maxFontSizeMultiplier={1.1}>
            New
          </Txt>
        </View>
      )}
      <Txt size={20} weight="display" center leading={1.1} color={held ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.2}>
        {name}
      </Txt>
      {award.tiers.length > 1 && (
        <View style={styles.dots}>
          {award.tiers.map((t) => (
            <View key={t.level} style={[styles.dot, { backgroundColor: t.isUnlocked ? tone : color.border }]} />
          ))}
        </View>
      )}
      <Txt size={13.5} weight="bold" center leading={1.3} color={color.textSecondary} maxFontSizeMultiplier={1.2}>
        {award.next ? (progressLine(award) ?? award.next.description) : award.tiers.length > 1 ? 'Every level won' : 'Won'}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { backgroundColor: ROOM, paddingBottom: 34, alignItems: 'center', overflow: 'visible' },
  above: { position: 'absolute', left: 0, right: 0, bottom: '100%', height: 600, backgroundColor: ROOM },
  top: { alignSelf: 'stretch', alignItems: 'center', justifyContent: 'flex-end' },
  trio: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', zIndex: 1 },
  gap: { gap: 16 },
  nearly: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 28, backgroundColor: color.band, padding: 16 },
  bar: { marginTop: 6, marginBottom: 3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', rowGap: 26, paddingTop: 8 },
  cell: { width: '50%' },
  family: { alignItems: 'center', gap: 3, paddingHorizontal: 6 },
  pressed: { opacity: 0.65 },
  fresh: { position: 'absolute', top: 4, right: 18, borderRadius: 999, backgroundColor: color.wrong, paddingHorizontal: 10, paddingVertical: 3 },
  dots: { flexDirection: 'row', gap: 5, paddingVertical: 4 },
  dot: { width: 18, height: 7, borderRadius: 4 },
});
