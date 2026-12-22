/** The streak: a spark in the dark, the flame catches on the beat, yesterday's number rolls away, and the week burns through to today. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInDown, FadeInUp, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { isStreakMilestone } from '@/lib/share/types';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Confetti } from '~/components/Confetti';
import { FIRE } from '~/components/prize/kit';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { lively, WILD } from '~/theme/motion';
import { color, mix } from '~/theme/tokens';
import { Title } from './Glory';
import { Buildup, hitMs, Impact, Quake, useHit } from './Reveal';
import { Rolling } from './Rolling';
import { Stage } from './Stage';

/** Night, so the flame is the brightest thing on screen. */
const NIGHT = mix(color.indigo, 62, color.ink);
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** After the hit: the number, then the days one by one, then today. */
const ROLL_AT = 420;
const WEEK_AT = 1150;
const DAY_MS = 130;

export function Streak({ days, line, todayDone = true, onDone }: { days: number; /** What Tey says, when there's something particular to say. */ line?: string; /** A repaired streak runs up to yesterday; today is still to do. */ todayDone?: boolean; onDone: () => void }) {
  const [spoken] = useState(() => line ?? say.streak(days));
  const hit = useHit('streak');
  const big = isStreakMilestone(days);
  return (
    <Quake on={hit} big={big}>
      {hit ? <Burning days={days} big={big} line={spoken} todayDone={todayDone} onDone={onDone} /> : <View style={[styles.fill, styles.night]} />}
      {!hit && (
        <Buildup tone={NIGHT} ms={hitMs('streak')} lights={Math.min(7, days)}>
          <Art name="flame" size={92} />
        </Buildup>
      )}
    </Quake>
  );
}

function Burning({ days, big, line, todayDone, onDone }: { days: number; big: boolean; line: string; todayDone: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { height } = useWindowDimensions();
  const [rolling, setRolling] = useState(reduce);
  const grow = useSharedValue(reduce ? 1 : 0);
  const flick = useSharedValue(0);
  const today = (new Date().getDay() + 6) % 7;
  const last = todayDone ? today : today - 1;
  const first = Math.max(0, last - days + 1);
  const lit = Math.max(0, last - first + 1);
  useEffect(() => {
    grow.set(withSpring(1, WILD));
    if (!reduce) flick.set(withDelay(500, withRepeat(withTiming(1, { duration: 430, easing: Easing.inOut(Easing.sin) }), -1, true)));
    const roll = setTimeout(() => {
      setRolling(true);
      play('rollOver');
      haptic.press();
    }, ROLL_AT);
    for (let i = 0; i < lit; i++) play(i === lit - 1 ? 'slam' : 'dayFill', { wait: (WEEK_AT + i * DAY_MS + (i === lit - 1 ? 160 : 0)) / 1000, rate: i === lit - 1 ? 1 : 1 + i * 0.09 });
    const slam = setTimeout(haptic.heavy, WEEK_AT + lit * DAY_MS + 30);
    return () => {
      clearTimeout(roll);
      clearTimeout(slam);
    };
  }, [reduce, grow, flick, lit]);
  const flame = useAnimatedStyle(() => ({ transform: [{ scaleX: grow.get() * (1.02 - flick.get() * 0.05) }, { scaleY: grow.get() * (0.97 + flick.get() * 0.08) }, { rotate: `${(flick.get() - 0.5) * 3}deg` }] }));
  const size = Math.round(Math.max(130, Math.min(big ? 250 : 220, height * (big ? 0.29 : 0.26))));
  const number = Math.min(112, size * 0.5);
  return (
    <Stage corner={todayDone && big && <ShareButton card={{ kind: 'STREAK' }} tone={NIGHT} />} tone={NIGHT} at={0.32} says={{ line, act: 'fire', wait: 1900 }} footer={<Button kind="inverted" tone={NIGHT} label="Keep it going" onPress={onDone} />}>
      <Impact at={0.32} big={big} />
      <Confetti pieces={big ? 80 : 34} top={0.3} />
      {!reduce && <Embers size={size} count={big ? 14 : 8} />}
      <Animated.View style={[styles.flame, flame]}>
        <Art name="pace20" size={size} />
      </Animated.View>
      <View style={{ marginTop: -size * 0.17 }}>
        <Rolling key={String(rolling)} from={rolling ? days - 1 : days} to={rolling ? days : Math.max(0, days - 1)} size={number} s={FIRE} />
      </View>
      <View style={styles.title}>
        <Title size={big ? 38 : 32} tone={NIGHT}>
          {big ? `${days} days. Wow.` : 'day streak!'}
        </Title>
      </View>
      <Animated.View entering={lively(FadeInUp.delay(WEEK_AT - 380))} style={styles.week}>
        {DAYS.map((d, i) => {
          const on = i <= last && i >= first;
          return (
            <View key={i} style={styles.day} accessible accessibilityLabel={`${LONG[i]}${on ? ', done' : ''}`}>
              {on && i > first && <Fuse wait={WEEK_AT + (i - first - 0.5) * DAY_MS} />}
              <View style={[styles.dot, i === today && styles.now]}>{on && <Lit wait={WEEK_AT + (i - first) * DAY_MS} today={i === last} />}</View>
              <Txt size={14} weight="heavy" color={i === today ? color.gold : color.onColorSoft} maxFontSizeMultiplier={1.1}>
                {d}
              </Txt>
            </View>
          );
        })}
      </Animated.View>
      {big && (
        <Animated.View entering={lively(FadeInDown.delay(WEEK_AT + 700))}>
          <Txt size={17} weight="bold" center color={color.white}>
            Every one of them, you showed up.
          </Txt>
        </Animated.View>
      )}
    </Stage>
  );
}

/** The day's flame. Today's drops from above and lands last. */
function Lit({ wait, today }: { wait: number; today: boolean }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (!reduce) t.set(withDelay(wait + (today ? 160 : 0), withSpring(1, WILD)));
  }, [reduce, t, wait, today]);
  const drop = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 4), transform: [{ scale: today ? Math.max(0.8, 3.4 - 2.4 * t.get()) : t.get() }] }));
  return (
    <Animated.View style={drop}>
      <Art name="flame" size={today ? 42 : 31} />
    </Animated.View>
  );
}

/** Burns from one lit day to the next. */
function Fuse({ wait }: { wait: number }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (!reduce) t.set(withDelay(wait, withTiming(1, { duration: DAY_MS })));
  }, [reduce, t, wait]);
  const burn = useAnimatedStyle(() => ({ transform: [{ scaleX: t.get() }] }));
  return <Animated.View style={[styles.fuse, burn]} />;
}

function Embers({ size, count }: { size: number; count: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withRepeat(withTiming(1, { duration: 2400, easing: Easing.linear }), -1));
  }, [t]);
  return (
    <View style={styles.embers}>
      {Array.from({ length: count }, (_, i) => (
        <Ember key={i} t={t} i={i} of={count} size={size} />
      ))}
    </View>
  );
}
function Ember({ t, i, of, size }: { t: SharedValue<number>; i: number; of: number; size: number }) {
  const x = ((i * 47) % 100) / 100 - 0.5;
  const s = 6 + (i % 4) * 3;
  const rise = useAnimatedStyle(() => {
    const p = (t.get() + i / of) % 1;
    return { opacity: Math.sin(p * Math.PI), transform: [{ translateX: x * size * 1.1 + Math.sin(p * 7 + i) * 12 }, { translateY: size * (0.9 - p * 1.5) }, { scale: 1 - p * 0.6 }] };
  });
  return <Animated.View style={[styles.ember, { width: s, height: s, borderRadius: s, backgroundColor: i % 2 ? color.gold : FIRE.m }, rise]} />;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  night: { backgroundColor: NIGHT },
  flame: { transformOrigin: 'center bottom' },
  title: { marginTop: -12 },
  week: { flexDirection: 'row', alignSelf: 'stretch', marginTop: 4 },
  day: { flex: 1, alignItems: 'center', gap: 4 },
  dot: { width: 42, height: 42, borderRadius: 21, backgroundColor: color.chip, alignItems: 'center', justifyContent: 'center' },
  now: { borderWidth: 2.5, borderColor: color.gold },
  fuse: { position: 'absolute', top: 17, left: '-50%', width: '100%', height: 8, backgroundColor: FIRE.m, transformOrigin: 'left center' },
  embers: { position: 'absolute', left: '50%', top: '14%' },
  ember: { position: 'absolute' },
});
