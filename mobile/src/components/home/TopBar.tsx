/**
 * The bar over the map: your topic, then streak, Coins and hearts as bare
 * marks and numbers (no pills, as Duolingo does). Tapping a number opens a
 * card out of it in that number's own colour. The card is part of this page,
 * not a window over it, so it's there the moment the finger lifts.
 */
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { TopicTile } from '~/components/TopicTile';
import { Glyph } from '~/components/Glyph';
import { Tap } from '~/components/Tap';
import { Week } from '~/components/streak/Week';
import { Txt } from '~/components/Txt';
import { useBack } from '~/lib/back';
import { daysWord, useRecentDays } from '~/lib/habits';
import type { Enrollment, Stats } from '~/shared/course-types';
import { ART } from '~/theme/art';
import { shadow } from '~/theme/shadow';
import { alpha, color, mix, shade } from '~/theme/tokens';

export const TOP_BAR_H = 58;

type Peek = 'streak' | 'coins' | 'hearts';
/** Each card wears its number's colour, deep enough for its words. */
const TONE: Record<Peek, string> = { streak: mix(ART.o, 88, color.red), coins: ART.y, hearts: color.red };

const isToday = (iso: string | null | undefined) => !!iso && new Date(iso).toDateString() === new Date().toDateString();

function Stat({ art, value, ink, label, onPress, onPlace }: { art: ArtName; value: string; ink: string; label: string; onPress: () => void; onPlace: (x: number) => void }) {
  return (
    <Tap
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      onLayout={(e: LayoutChangeEvent) => onPlace(e.nativeEvent.layout.x + e.nativeEvent.layout.width / 2)}
      sound="sheetOpen"
      onPress={onPress}
      style={({ pressed }) => [styles.stat, pressed && styles.pressed]}
    >
      <Art name={art} size={28} />
      <Txt size={18} weight="display" leading={1.2} color={ink} maxFontSizeMultiplier={1.1}>
        {value}
      </Txt>
    </Tap>
  );
}

interface TopBarProps {
  enrollment: Enrollment | undefined;
  stats: Stats | undefined;
}

export function TopBar({ enrollment, stats }: TopBarProps) {
  const insets = useSafeAreaInsets();
  const [peek, setPeek] = useState<Peek | null>(null);
  const [at, setAt] = useState<Record<Peek, number>>({ streak: 0, coins: 0, hearts: 0 });
  const place = (p: Peek) => (x: number) => setAt((a) => (a[p] === x ? a : { ...a, [p]: x }));
  const lit = isToday(stats?.lastLessonCompletedAt);
  const streak = stats?.streakDays ?? 0;
  const show = (p: Peek) => () => {
    setPeek(p);
  };
  const hearts = stats?.unlimitedHearts ? '∞' : String(stats?.lives ?? '–');
  return (
    <View style={[styles.bar, { marginTop: insets.top }]}>
      <Tap
        accessibilityRole="button"
        accessibilityLabel={`Your courses. Now: ${enrollment?.course.title ?? 'none'}`}
        hitSlop={6}
        sound="tab"
        onPress={() => {
          router.navigate('/courses');
        }}
        style={({ pressed }) => [styles.course, pressed && styles.pressed]}
      >
        {enrollment ? <TopicTile course={enrollment.course} size={38} /> : <View style={styles.coverGap} />}
        <Glyph name="chevronDown" size={13} strokeWidth={3.4} color={color.textSecondary} />
      </Tap>
      <View style={styles.stats}>
        <Stat art="flame" value={String(stats?.streakDays ?? '–')} ink={lit ? ART.o : color.textMuted} label={`${daysWord(streak)} streak${lit ? '' : ', not yet today'}`} onPress={show('streak')} onPlace={place('streak')} />
        <Stat art="coin" value={String(stats?.coins ?? '–')} ink={ART.yd} label={`${stats?.coins ?? 0} Coins`} onPress={show('coins')} onPlace={place('coins')} />
        <Stat art="heart" value={hearts} ink={color.red} label={stats?.unlimitedHearts ? 'Unlimited hearts' : `${stats?.lives ?? 0} hearts`} onPress={show('hearts')} onPlace={place('hearts')} />
      </View>
      <PeekCard open={peek} x={peek ? at[peek] : 0} tone={peek ? TONE[peek] : color.brand} onClose={() => setPeek(null)}>
        {peek === 'streak' && <StreakPeek streak={streak} lit={lit} close={() => setPeek(null)} />}
        {peek === 'coins' && <CoinsPeek coins={stats?.coins ?? 0} close={() => setPeek(null)} />}
        {peek === 'hearts' && <HeartsPeek stats={stats} />}
      </PeekCard>
    </View>
  );
}

/** A card that drops from the bar, its point at the number tapped. */
function PeekCard({ open, x, tone, onClose, children }: { open: Peek | null; x: number; tone: string; onClose: () => void; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const point = Math.max(24, Math.min(width - 48, width - STATS_W - 12 + x - 9));
  useBack(onClose, open !== null);
  if (!open) return null;
  return (
    <>
      <Animated.View entering={FadeIn.duration(110)} exiting={FadeOut.duration(90)} style={[styles.dim, { height }]}>
        <Tap sound="sheetClose" accessibilityRole="button" accessibilityLabel="Close" style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>
      <Animated.View key={open} entering={ZoomIn.duration(150).easing(Easing.out(Easing.cubic))} exiting={ZoomOut.duration(90)} style={[styles.peek, { transformOrigin: [point - 1, 0, 0] }]} accessibilityViewIsModal>
        <View style={[styles.point, { left: point - 10, backgroundColor: tone }]} />
        <View style={[styles.peekBody, { backgroundColor: tone, borderBottomColor: shade(tone) }]}>{children}</View>
      </Animated.View>
    </>
  );
}

const STATS_W = 236;

function Head({ big, small, art, ink = color.white }: { big: string; small: string; art: ArtName; ink?: string }) {
  return (
    <View style={styles.head}>
      <View style={styles.flex}>
        <Txt size={30} weight="display" leading={1.1} color={ink}>
          {big}
        </Txt>
        <Txt size={16} weight="bold" leading={1.35} color={ink}>
          {small}
        </Txt>
      </View>
      <Animated.View entering={ZoomIn.delay(60).springify(300).dampingRatio(0.55)}>
        <Art name={art} size={84} />
      </Animated.View>
    </View>
  );
}

function StreakPeek({ streak, lit, close }: { streak: number; lit: boolean; close: () => void }) {
  const days = useRecentDays();
  return (
    <>
      <Head big={daysWord(streak)} small={lit ? 'You practised today. See you tomorrow!' : streak > 0 ? 'Do a lesson today to keep it alive.' : 'Do a lesson today to start one.'} art="pace20" />
      <View style={styles.week}>
        <Week days={days} streak={streak} todayDone={lit} />
      </View>
      <Button
        kind="inverted"
        tone={TONE.streak}
        label="See my streak calendar"
        onPress={() => {
          close();
          router.push('/streak');
        }}
      />
    </>
  );
}

function CoinsPeek({ coins, close }: { coins: number; close: () => void }) {
  return (
    <>
      <Head big={`${coins} Coins`} small="Spend them on streak freezes, outfits and more." art="coin" ink={color.ink} />
      <Button
        kind="inverted"
        tone={color.ink}
        label="Open the shop"
        onPress={() => {
          close();
          router.push('/shop');
        }}
      />
    </>
  );
}

function HeartsPeek({ stats }: { stats: Stats | undefined }) {
  if (stats?.unlimitedHearts) return <Head big="Unlimited hearts" small="Your plan keeps them full. Make all the mistakes you like." art="infinity" />;
  const lives = stats?.lives ?? 0;
  const refill = stats?.livesRefillAt ? new Date(stats.livesRefillAt) : null;
  return (
    <Head
      big={`${lives} ${lives === 1 ? 'heart' : 'hearts'}`}
      small={lives >= (stats?.maxLives ?? 5) ? "You're full. A wrong answer costs one." : refill ? `Your next one comes back at ${refill.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}.` : 'They come back over time.'}
      art="heart"
    />
  );
}

const styles = StyleSheet.create({
  bar: { zIndex: 5, height: TOP_BAR_H, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  course: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 5, marginRight: 'auto' },
  coverGap: { width: 38, height: 38 },
  stats: { width: STATS_W, flexDirection: 'row', justifyContent: 'space-between' },
  stat: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 4 },
  pressed: { opacity: 0.6, transform: [{ scale: 0.95 }] },
  dim: { position: 'absolute', left: 0, right: 0, top: TOP_BAR_H, backgroundColor: color.scrim },
  peek: { position: 'absolute', left: 10, right: 10, top: TOP_BAR_H - 4 },
  point: { position: 'absolute', top: -7, width: 18, height: 18, borderRadius: 4, transform: [{ rotate: '45deg' }] },
  peekBody: { borderRadius: 26, borderBottomWidth: 5, padding: 20, gap: 16, marginTop: 2, ...shadow(color.ink, 0.18, 24, 12) },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 2 },
  week: { borderRadius: 18, backgroundColor: color.white, paddingVertical: 12, paddingHorizontal: 6 },
});
