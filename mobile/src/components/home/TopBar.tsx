/**
 * The bar over the map: your course, then streak, Coins and hearts as bare
 * marks and numbers (no pills, as Duolingo does). Tapping a number drops a
 * card down from it — the streak card shows the week and only then offers the
 * calendar, so a tap never throws you onto another screen.
 */
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInUp, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { CourseCover } from '~/components/CourseCover';
import { Glyph } from '~/components/Glyph';
import { Week } from '~/components/streak/Week';
import { Txt } from '~/components/Txt';
import { daysWord, useRecentDays } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import type { Enrollment, Stats } from '~/shared/course-types';
import { ART } from '~/theme/art';
import { color } from '~/theme/tokens';

export const TOP_BAR_H = 58;

type Peek = 'streak' | 'coins' | 'hearts';

const isToday = (iso: string | null | undefined) => !!iso && new Date(iso).toDateString() === new Date().toDateString();

function Stat({ art, value, ink, label, onPress, onPlace }: { art: ArtName; value: string; ink: string; label: string; onPress: () => void; onPlace: (x: number) => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      onLayout={(e: LayoutChangeEvent) => onPlace(e.nativeEvent.layout.x + e.nativeEvent.layout.width / 2)}
      onPress={onPress}
      style={({ pressed }) => [styles.stat, pressed && styles.pressed]}
    >
      <Art name={art} size={28} />
      <Txt size={18} weight="display" leading={1.2} color={ink} maxFontSizeMultiplier={1.1}>
        {value}
      </Txt>
    </Pressable>
  );
}

interface TopBarProps {
  enrollment: Enrollment | undefined;
  cover: string | null | undefined;
  stats: Stats | undefined;
}

export function TopBar({ enrollment, cover, stats }: TopBarProps) {
  const insets = useSafeAreaInsets();
  const [peek, setPeek] = useState<Peek | null>(null);
  const [at, setAt] = useState<Record<Peek, number>>({ streak: 0, coins: 0, hearts: 0 });
  const place = (p: Peek) => (x: number) => setAt((a) => (a[p] === x ? a : { ...a, [p]: x }));
  const lit = isToday(stats?.lastLessonCompletedAt);
  const streak = stats?.streakDays ?? 0;
  const show = (p: Peek) => () => {
    haptic.tap();
    play('sheetOpen');
    setPeek(p);
  };
  const hearts = stats?.unlimitedHearts ? '∞' : String(stats?.lives ?? '–');
  return (
    <View style={[styles.bar, { marginTop: insets.top }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Your courses. Now: ${enrollment?.course.title ?? 'none'}`}
        hitSlop={6}
        onPress={() => {
          haptic.tap();
          play('tab');
          router.navigate('/courses');
        }}
        style={({ pressed }) => [styles.course, pressed && styles.pressed]}
      >
        {enrollment ? <CourseCover course={enrollment.course} url={cover} width={34} height={34} radius={10} /> : <View style={styles.coverGap} />}
        <Glyph name="chevronDown" size={13} strokeWidth={3.4} color={color.textSecondary} />
      </Pressable>
      <View style={styles.stats}>
        <Stat art="flame" value={String(stats?.streakDays ?? '–')} ink={lit ? ART.o : color.textMuted} label={`${daysWord(streak)} streak${lit ? '' : ', not yet today'}`} onPress={show('streak')} onPlace={place('streak')} />
        <Stat art="coin" value={String(stats?.coins ?? '–')} ink={ART.yd} label={`${stats?.coins ?? 0} Coins`} onPress={show('coins')} onPlace={place('coins')} />
        <Stat art="heart" value={hearts} ink={color.red} label={stats?.unlimitedHearts ? 'Unlimited hearts' : `${stats?.lives ?? 0} hearts`} onPress={show('hearts')} onPlace={place('hearts')} />
      </View>
      <PeekCard open={peek} x={peek ? at[peek] : 0} onClose={() => setPeek(null)}>
        {peek === 'streak' && <StreakPeek streak={streak} lit={lit} close={() => setPeek(null)} />}
        {peek === 'coins' && <CoinsPeek coins={stats?.coins ?? 0} close={() => setPeek(null)} />}
        {peek === 'hearts' && <HeartsPeek stats={stats} />}
      </PeekCard>
    </View>
  );
}

/** A card that drops from the bar, its point at the number tapped. */
function PeekCard({ open, x, onClose, children }: { open: Peek | null; x: number; onClose: () => void; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const reduce = useReducedMotion();
  const statsLeft = width - STATS_W - 12;
  return (
    <Modal visible={open !== null} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      {open && (
        <>
          <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(120)} style={[styles.dim, { top: insets.top + TOP_BAR_H }]}>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" style={StyleSheet.absoluteFill} onPress={onClose} />
          </Animated.View>
          <Animated.View entering={reduce ? FadeIn : SlideInUp.springify().damping(20).stiffness(260)} style={[styles.peek, { top: insets.top + TOP_BAR_H - 4 }]} accessibilityViewIsModal>
            <View style={[styles.point, { left: Math.max(24, Math.min(width - 48, statsLeft + x - 9)) }]} />
            <View style={styles.peekBody}>{children}</View>
          </Animated.View>
        </>
      )}
    </Modal>
  );
}

const STATS_W = 236;

function Head({ big, small, art }: { big: string; small: string; art: ArtName }) {
  return (
    <View style={styles.head}>
      <View style={styles.flex}>
        <Txt size={30} weight="display" leading={1.1}>
          {big}
        </Txt>
        <Txt size={16} weight="bold" color={color.textSecondary}>
          {small}
        </Txt>
      </View>
      <Art name={art} size={64} />
    </View>
  );
}

function StreakPeek({ streak, lit, close }: { streak: number; lit: boolean; close: () => void }) {
  const days = useRecentDays();
  return (
    <>
      <Head big={daysWord(streak)} small={lit ? 'You practised today. See you tomorrow!' : streak > 0 ? 'Do a lesson today to keep it alive.' : 'Do a lesson today to start one.'} art="flame" />
      <View style={styles.week}>
        <Week days={days} streak={streak} todayDone={lit} />
      </View>
      <Button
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
      <Head big={`${coins} Coins`} small="Spend them on streak freezes, outfits and more." art="coin" />
      <Button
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
  bar: { height: TOP_BAR_H, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  course: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 5, marginRight: 'auto' },
  coverGap: { width: 34, height: 34 },
  stats: { width: STATS_W, flexDirection: 'row', justifyContent: 'space-between' },
  stat: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 4 },
  pressed: { opacity: 0.6, transform: [{ scale: 0.95 }] },
  dim: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.scrim },
  peek: { position: 'absolute', left: 10, right: 10 },
  point: { position: 'absolute', top: -7, width: 18, height: 18, backgroundColor: color.white, borderRadius: 4, transform: [{ rotate: '45deg' }] },
  peekBody: { backgroundColor: color.white, borderRadius: 24, padding: 20, gap: 16, marginTop: 2, shadowColor: color.ink, shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: { width: 0, height: 12 } },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 2 },
  week: { borderRadius: 18, borderWidth: 2, borderColor: color.border, paddingVertical: 12, paddingHorizontal: 6 },
});
