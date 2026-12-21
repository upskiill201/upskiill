/** The streak: today's flame, the week, the next chest, the calendar and what protects it. */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { yesterdayWasFrozen } from '@/lib/streak/week';
import { Art } from '~/components/Art';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Streak } from '~/components/celebrate/Streak';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { Skeleton } from '~/components/Skeleton';
import { Calendar } from '~/components/streak/Calendar';
import { RepairCard } from '~/components/streak/Repair';
import { Week } from '~/components/streak/Week';
import { ChestArt, SocietyCrest } from '~/components/prize/Honors';
import { Txt } from '~/components/Txt';
import { daysWord, useRecentDays, useRefreshHabits, useStreak } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { HOME } from '~/lib/nav';
import { play, playTap } from '~/lib/sounds';
import { ART } from '~/theme/art';
import { color, mix, shade } from '~/theme/tokens';

const LIT = shade(ART.o, 88);
const DIM = mix(color.indigo, 62, color.ink);
const ICE = color.brandDeep;

/** The big flame: burning when today is done, small while it waits, inside ice when a freeze holds it. */
function Flame({ state }: { state: 'lit' | 'waiting' | 'frozen' }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduce || state === 'frozen') return;
    const move = (to: number) => withTiming(to, { duration: 420, easing: Easing.inOut(Easing.sin) });
    t.set(withRepeat(withSequence(move(1), move(-1)), -1, true));
  }, [reduce, state, t]);
  const flick = useAnimatedStyle(() => ({ transform: [{ scaleX: 1 - t.get() * 0.025 }, { scaleY: 1 + t.get() * 0.04 }, { skewX: `${t.get() * 1.6}deg` }] }));
  return (
    <Animated.View style={[styles.flame, flick]}>
      <Art name={state === 'frozen' ? 'ice' : state === 'lit' ? 'pace20' : 'pace10'} size={168} />
    </Animated.View>
  );
}

export default function StreakScreen() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate } = useStreak();
  const days = useRecentDays();
  const refresh = useRefreshHabits();
  const [pulling, setPulling] = useState(false);
  const [repaired, setRepaired] = useState<number | null>(null);

  const streak = data?.currentStreak ?? 0;
  const done = data?.hasCompletedToday ?? false;
  const state = done ? 'lit' : streak > 0 && yesterdayWasFrozen(days) ? 'frozen' : 'waiting';
  const ground = state === 'lit' ? LIT : state === 'frozen' ? ICE : DIM;
  const slots = data?.maxFreezes ?? 2;
  const toSociety = Math.max(0, 7 - streak);

  return (
    <View style={styles.page}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            tintColor={color.white}
            onRefresh={() => {
              setPulling(true);
              void refresh().finally(() => setPulling(false));
            }}
          />
        }
        style={{ backgroundColor: color.white }}
      >
        <View style={[styles.hero, { backgroundColor: ground, paddingTop: insets.top + 56 }]}>
          {/* Pulling down shows more of the same colour, not white. */}
          <View style={[styles.above, { backgroundColor: ground }]} />
          <Flame state={state} />
          <Animated.View entering={FadeInDown.springify().damping(12).stiffness(170)} accessible accessibilityLabel={`${streak} day streak`}>
            <Txt size={96} weight="display" center leading={1.05} color={color.white} maxFontSizeMultiplier={1}>
              {data ? streak : '–'}
            </Txt>
            <Txt size={26} weight="display" center leading={1.1} color={color.white} maxFontSizeMultiplier={1.15}>
              day streak{done && streak > 1 ? '!' : ''}
            </Txt>
          </Animated.View>
          <Txt weight="bold" center color={color.white} style={styles.line}>
            {!data ? ' ' : done ? 'Today is done. See you tomorrow!' : state === 'frozen' ? "It's on ice. One lesson today thaws it." : streak > 0 ? 'One lesson today keeps it burning.' : 'One lesson today lights it.'}
          </Txt>
        </View>

        <View style={styles.body}>
          {!data && error ? (
            <LoadFailed line="I couldn't load your streak. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : !data ? (
            <View style={styles.gap} accessible accessibilityLabel="Loading your streak">
              <Skeleton height={92} radius={28} />
              <Skeleton height={120} radius={28} />
              <Skeleton height={340} radius={28} />
            </View>
          ) : (
            <>
              <Animated.View entering={arrive(0)} style={styles.card}>
                <Week days={days} streak={streak} todayDone={done} />
              </Animated.View>

              {!done && (
                <Button
                  tone={color.correctDark}
                  label={streak > 0 ? 'Keep it burning' : 'Light it'}
                  onPress={() => {
                    play('start');
                    router.dismissTo(HOME);
                  }}
                />
              )}

              {data.repair?.available && <RepairCard offer={data.repair} onRepaired={setRepaired} />}

              {data.goal && (
                <Animated.View entering={arrive(1)} style={[styles.card, styles.goal]}>
                  <View style={styles.flex}>
                    <Txt size={20} weight="display" leading={1.15}>
                      {data.goal.daysLeft === 1 ? 'One more day to a chest' : `${data.goal.daysLeft} days to a chest`}
                    </Txt>
                    <Txt size={14} weight="bold" color={color.textSecondary} style={styles.sub}>
                      It opens at {data.goal.target} days in a row.
                    </Txt>
                    <Bar tone={ART.o} value={(streak - data.goal.previous) / Math.max(1, data.goal.target - data.goal.previous)} label={`${streak} / ${data.goal.target}`} />
                  </View>
                  <ChestArt state="locked" size={88} />
                </Animated.View>
              )}

              <Calendar />

              <View style={styles.pair}>
                <View style={[styles.card, styles.flex, styles.small]} accessibilityLabel={`${data.freezesAvailable} of ${slots} streak freezes ready. One covers a day you miss.`}>
                  <View style={styles.freezes}>
                    {Array.from({ length: slots }, (_, i) => (
                      <View key={i} style={i < data.freezesAvailable ? undefined : styles.emptySlot}>
                        <Art name="ice" size={slots > 2 ? 36 : 46} />
                      </View>
                    ))}
                  </View>
                  <Txt size={18} weight="display" center leading={1.15}>
                    {data.freezesAvailable} of {slots} freezes
                  </Txt>
                  <Txt size={13} weight="bold" center leading={1.3} color={color.textSecondary}>
                    Each one covers a day you miss.
                  </Txt>
                  {data.freezesAvailable < slots && (
                    <Pressable
                      accessibilityRole="button"
                      hitSlop={10}
                      onPress={() => {
                        haptic.tap();
                        play('next');
                        router.push('/shop');
                      }}
                    >
                      <Txt size={14.5} weight="heavy" color={color.brandDark}>
                        Get one
                      </Txt>
                    </Pressable>
                  )}
                </View>
                <View style={[styles.card, styles.flex, styles.small]} accessible accessibilityLabel={`Longest streak: ${daysWord(data.longestStreak)}`}>
                  <Art name="trophy" size={46} />
                  <Txt size={18} weight="display" center leading={1.15}>
                    {daysWord(data.longestStreak)}
                  </Txt>
                  <Txt size={13} weight="bold" center leading={1.3} color={color.textSecondary}>
                    {data.isNewPersonalBest && streak > 1 ? 'Your best ever, right now.' : 'Your longest streak.'}
                  </Txt>
                </View>
              </View>

              <View style={[styles.society, !data.streakSocietyUnlocked && styles.societyShut]} accessible>
                <SocietyCrest on={data.streakSocietyUnlocked} size={78} />
                <View style={styles.flex}>
                  <Txt size={19} weight="display" leading={1.15} color={data.streakSocietyUnlocked ? color.white : color.ink}>
                    Streak Society
                  </Txt>
                  <Txt size={14} weight="bold" leading={1.35} color={data.streakSocietyUnlocked ? color.onColorSoft : color.textSecondary}>
                    {data.streakSocietyUnlocked ? "You're in. Members can hold a third freeze." : `${daysWord(toSociety)} to go. Members can hold a third freeze.`}
                  </Txt>
                </View>
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => {
          haptic.tap();
          playTap('back');
          router.back();
        }}
        style={[styles.back, { top: insets.top + 6, backgroundColor: mix(color.ink, 30, ground) }]}
      >
        <Glyph name="back" size={24} color={color.white} />
      </Pressable>
      <Modal visible={repaired !== null} animationType="fade">
        {repaired !== null && <Streak days={repaired} todayDone={false} line="Good as new. One lesson today keeps it going." onDone={() => setRepaired(null)} />}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  gap: { gap: 14 },
  hero: { alignItems: 'center', paddingBottom: 58, paddingHorizontal: 24 },
  above: { position: 'absolute', left: 0, right: 0, bottom: '100%', height: 600 },
  flame: { transformOrigin: 'center bottom', marginBottom: -14 },
  line: { marginTop: 8 },
  body: { marginTop: -34, borderTopLeftRadius: 34, borderTopRightRadius: 34, backgroundColor: color.white, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40, gap: 14 },
  card: { borderRadius: 28, backgroundColor: color.section, padding: 18 },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sub: { marginBottom: 10 },
  pair: { flexDirection: 'row', gap: 12 },
  small: { alignItems: 'center', gap: 5, paddingHorizontal: 12 },
  freezes: { flexDirection: 'row', gap: 4, height: 46, alignItems: 'center' },
  emptySlot: { opacity: 0.22 },
  society: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 28, backgroundColor: color.ink, padding: 18 },
  societyShut: { backgroundColor: color.section },
  back: { position: 'absolute', left: 12, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
