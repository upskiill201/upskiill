/** The streak: a spark in the dark, the flame catches on the beat, yesterday's number rolls away, and the week burns through to today. */
import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInDown, FadeInUp, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { isStreakMilestone } from '@/lib/share/types';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Confetti } from '~/components/Confetti';
import { FIRE, GOLD } from '~/components/prize/kit';
import { Tey } from '~/components/Tey';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { lively, WILD } from '~/theme/motion';
import { color, dusk, mix, shade } from '~/theme/tokens';
import { Title } from './Glory';
import { at, Aura, Blaze, useClock } from './parts';
import { Buildup, hitMs, Impact, Quake, useHit } from './Reveal';
import { Rolling } from './Rolling';
import { Stage } from './Stage';

/** Night, so the flame is the brightest thing on screen. */
const NIGHT = mix(color.indigo, 62, color.ink);
/** A milestone sets the whole screen alight. */
const EMBER = shade(mix(color.amber, 50, color.wrong), 92);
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
  const [burnt, setBurnt] = useState(false);
  return (
    <Quake tone={big && burnt ? EMBER : dusk(NIGHT)} on={hit} beat={burnt ? 1 : 0} big={big}>
      {hit && big && !burnt ? <Fireball onDone={() => setBurnt(true)} /> : hit ? <Burning days={days} big={big} line={spoken} todayDone={todayDone} onDone={onDone} /> : <View style={[styles.fill, styles.night]} />}
      {!hit && (
        <Buildup tone={NIGHT} ms={hitMs('streak')} lights={Math.min(7, days)}>
          <Art name="flame" size={120} />
        </Buildup>
      )}
    </Quake>
  );
}

const BALL_MS = 1250;
/** Thirty days and he can't hold it any more: he spins himself into a ball of fire, and goes off. */
function Fireball({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const { width: w, height: h } = useWindowDimensions();
  const t = useClock(BALL_MS);
  const done = useEffectEvent(onDone);
  useEffect(() => {
    const end = setTimeout(() => done(), reduce ? 0 : BALL_MS);
    if (reduce) return () => clearTimeout(end);
    play('surge', { wait: 0.1 });
    play('slam', { wait: BALL_MS / 1000 });
    const beats = [150, 320, 470, 600, 710, 800, 880, 950, 1010, 1070, 1130].map((n) => setTimeout(haptic.select, n));
    const boom = setTimeout(haptic.heavy, BALL_MS);
    return () => [end, boom, ...beats].forEach(clearTimeout);
  }, [reduce]);
  const size = Math.min(230, w * 0.56);
  const [x, y] = [w / 2, h * 0.42];
  const spin = useAnimatedStyle(() => {
    const p = at(t.get(), 80, BALL_MS - 80);
    return { transform: [{ rotate: `${p ** 2.2 * 2160}deg` }, { scale: 1 + p * 0.12 - at(t.get(), BALL_MS - 170, 170) * 0.55 }] };
  });
  const ball = useAnimatedStyle(() => {
    const p = at(t.get(), 200, BALL_MS - 200);
    return { opacity: Math.min(1, p * 1.6), transform: [{ scale: 0.5 + p * 0.75 + Math.sin(t.get() / 24) * 0.05 }] };
  });
  const flood = useAnimatedStyle(() => ({ transform: [{ scale: at(t.get(), BALL_MS - 210, 210) ** 2 }] }));
  const wide = Math.hypot(w, h) * 2;
  return (
    <View style={[styles.fill, styles.dusk]} accessible={false}>
      {[0, 1, 2].map((i) => (
        <Aura key={i} t={t} i={i} from={120} until={BALL_MS} size={size * 2.3} x={x} y={y} fill={FIRE.m} />
      ))}
      <Animated.View style={[styles.ember, { left: x - size * 0.72, top: y - size * 0.72, width: size * 1.44, height: size * 1.44, borderRadius: size, backgroundColor: color.amber }, ball]} />
      <Animated.View style={[styles.ember, { left: x - size / 2, top: y - size * 0.57 }, spin]}>
        <Tey act="charge" size={size} floating shy />
      </Animated.View>
      <Animated.View style={[styles.ember, { left: x - wide / 2, top: y - wide / 2, width: wide, height: wide, borderRadius: wide / 2, backgroundColor: EMBER }, flood]} />
    </View>
  );
}

function Burning({ days, big, line, todayDone, onDone }: { days: number; big: boolean; line: string; todayDone: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const tone = big ? EMBER : NIGHT;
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
  // It spins up out of the ashes, then burns.
  const flame = useAnimatedStyle(() => ({ transform: [{ scaleX: Math.cos((1 - Math.min(1, grow.get())) * Math.PI * 3) * grow.get() * (1.02 - flick.get() * 0.05) }, { scaleY: grow.get() * (0.97 + flick.get() * 0.08) }, { rotate: `${(flick.get() - 0.5) * 3}deg` }] }));
  const size = Math.round(Math.max(130, Math.min(big ? 250 : 220, height * (big ? 0.29 : 0.26))));
  const number = Math.min(112, size * 0.5);
  return (
    <Stage corner={todayDone && big && <ShareButton card={{ kind: 'STREAK' }} tone={tone} />} tone={tone} at={0.32} says={{ line, act: big ? 'torch' : 'fire', wait: 1900 }} footer={<Button kind="inverted" tone={tone} label="Keep it going" onPress={onDone} />}>
      <Impact at={0.32} big={big} />
      <Confetti pieces={big ? 80 : 34} top={0.3} />
      {!reduce && <Embers size={size} count={big ? 14 : 8} />}
      <View>
        <Blaze size={size} fill={big ? color.gold : FIRE.m} />
        <Animated.View style={[styles.flame, flame]}>
          <Art name={days >= 30 ? 'pace30' : 'pace20'} size={size} />
        </Animated.View>
      </View>
      <View style={{ marginTop: -size * 0.17 }}>
        <Rolling key={String(rolling)} from={days - 1} to={rolling ? days : Math.max(0, days - 1)} size={number} s={big ? GOLD : FIRE} />
      </View>
      <View style={styles.title}>
        <Title size={big ? 38 : 32} tone={tone}>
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
  dusk: { backgroundColor: dusk(NIGHT) },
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
