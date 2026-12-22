/**
 * Every big moment goes the same way: the room holds its breath, one hit, then
 * the score. The hits are timed to the loudest beat of each fanfare, so what's
 * seen and what's heard land together.
 */
import { use, useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { play, type Sound } from '~/lib/sounds';
import { WILD } from '~/theme/motion';
import { color, dusk, mix } from '~/theme/tokens';
import { at as part, Inset, Mystery, Struck, type Clock } from './parts';

/** Where the big beat is, in ms. Measured from the mixed files. */
const HIT = { complete: 880, perfect: 1860, streak: 980, joinBoard: 1100, rankUp: 340, promoted: 980, course: 1940, award: 780, quest: 660, weekDone: 500, levelUp: 1000, friend: 540 } as const;
export type Fanfare = keyof typeof HIT & Sound;

/** Starts the fanfare, and says when its hit lands. */
export function useHit(name: Fanfare, wait = 0): boolean {
  const reduce = useReducedMotion();
  const [hit, setHit] = useState(false);
  useEffect(() => {
    play(name, { wait: wait / 1000 });
    const t = setTimeout(
      () => {
        setHit(true);
        haptic.success();
        setTimeout(haptic.heavy, 90);
      },
      reduce ? 0 : wait + HIT[name],
    );
    return () => clearTimeout(t);
  }, [name, wait, reduce]);
  return hit || reduce;
}
export const hitMs = (name: Fanfare) => HIT[name];

function Closing({ t, late, size }: { t: SharedValue<number>; late: number; size: number }) {
  const shut = useAnimatedStyle(() => {
    const p = (t.get() + late) % 1;
    return { opacity: p * 0.55, transform: [{ scale: 1.9 - p * 1.7 }], borderWidth: 3 + p * 9 };
  });
  return <Animated.View style={[styles.ring, { width: size, height: size, borderRadius: size / 2 }, shut]} />;
}

function Light({ i, of, ms, r }: { i: number; of: number; ms: number; r: number }) {
  const on = useSharedValue(0);
  useEffect(() => {
    // Quicker and quicker, so the last ones run together.
    on.set(withDelay(ms * 0.9 * Math.pow((i + 1) / of, 0.7), withSpring(1, WILD)));
  }, [on, i, of, ms]);
  const a = (i / of) * Math.PI * 2 - Math.PI / 2;
  const lit = useAnimatedStyle(() => ({ transform: [{ scale: on.get() }] }));
  return (
    <View style={[styles.lamp, { transform: [{ translateX: Math.cos(a) * r }, { translateY: Math.sin(a) * r }] }]}>
      <Animated.View style={[styles.lit, lit]} />
    </View>
  );
}

/** A streak of light, pulled in quicker and quicker. */
function Pulled({ i, t, ms, reach }: { i: number; t: Clock; ms: number; reach: number }) {
  const a = i * 2.4;
  const late = ((i * 37) % 100) / 100;
  const fall = useAnimatedStyle(() => {
    const now = t.get();
    const p = ((now / 380 + late) % 1) ** 2;
    const far = reach * (1 - p) + 40;
    return { opacity: Math.min(1, p * 4) * part(now, 0, ms * 0.4), transform: [{ translateX: Math.cos(a) * far }, { translateY: Math.sin(a) * far }, { rotate: `${a}rad` }, { scaleX: 1.2 + p * 2.4 }] };
  });
  return <Animated.View style={[styles.streak, i % 3 === 0 && styles.gold, fall]} />;
}

/** The breath before the hit: only a black shape at first, shaking harder as the light is pulled into it, and one lamp for each thing they did. */
export function Buildup({ tone, ms, lights = 0, ticks = false, lit = false, children }: { tone: string; ms: number; lights?: number; /** Shown as it is, not as a black shape. */ lit?: boolean; /** Tick along with the lights, when the fanfare is quiet there. */ ticks?: boolean; children?: ReactNode }) {
  const { width } = useWindowDimensions();
  const t = useSharedValue(0);
  const swell = useSharedValue(0);
  const shake = useSharedValue(0);
  const count = Math.min(16, lights);
  useEffect(() => {
    t.set(withRepeat(withTiming(1, { duration: 520, easing: Easing.linear }), -1));
    swell.set(withTiming(1, { duration: ms, easing: Easing.in(Easing.cubic) }));
    shake.set(withRepeat(withSequence(withTiming(1, { duration: 45 }), withTiming(-1, { duration: 45 })), -1, true));
    if (!ticks) return;
    for (let i = 0; i < count; i++) play('stat', { wait: (ms / 1000) * 0.9 * Math.pow((i + 1) / count, 0.7), rate: 1 + (i / count) * 0.7, level: 0.6 });
  }, [t, swell, shake, ms, ticks, count]);
  const size = Math.min(300, width * 0.74);
  const clock = useSharedValue(0);
  useEffect(() => {
    clock.set(withTiming(ms, { duration: ms, easing: Easing.linear }));
    // It fills up under the thumb too, quicker and quicker.
    const beats: ReturnType<typeof setTimeout>[] = [];
    for (let n = 120, gap = 150; n < ms - 60; n += gap, gap = Math.max(55, gap * 0.86)) beats.push(setTimeout(haptic.select, n));
    return () => beats.forEach(clearTimeout);
  }, [clock, ms]);
  const glow = useAnimatedStyle(() => ({ opacity: 0.25 + swell.get() * 0.75, transform: [{ scale: 0.35 + swell.get() * 0.95 + shake.get() * swell.get() * 0.03 }] }));
  const core = useAnimatedStyle(() => ({ transform: [{ translateX: shake.get() * swell.get() * 9 }, { rotate: `${shake.get() * swell.get() * 4}deg` }, { scale: 0.8 + swell.get() * 0.4 }] }));
  return (
    <Animated.View exiting={FadeOut.duration(90)} style={[styles.all, { backgroundColor: dusk(tone) }]} accessible={false}>
      <Animated.View style={[styles.core, { width: size, height: size, borderRadius: size, backgroundColor: mix(tone, 62, color.white) }, glow]} />
      {Array.from({ length: 16 }, (_, i) => (
        <Pulled key={i} i={i} t={clock} ms={ms} reach={size * 0.9} />
      ))}
      {[0, 0.33, 0.66].map((late) => (
        <Closing key={late} t={t} late={late} size={size} />
      ))}
      {Array.from({ length: count }, (_, i) => (
        <Light key={i} i={i} of={count} ms={ms} r={size * 0.52} />
      ))}
      <Animated.View style={core}>{children === undefined ? <View style={styles.seed} /> : lit ? children : <Mystery>{children}</Mystery>}</Animated.View>
    </Animated.View>
  );
}

/** The hit itself: a white flash and rings running off the screen. Mount it as it lands. */
export function Impact({ at = 0.4, big = false }: { /** Part of the way down the screen. */ at?: number; big?: boolean }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: big ? 900 : 650, easing: Easing.out(Easing.quad) }));
  }, [t, big]);
  const flash = useAnimatedStyle(() => ({ opacity: Math.max(0, 0.7 - t.get() * 4) }));
  const from = use(Inset);
  if (reduce) return null;
  return (
    <View style={[styles.over, { left: -from.x, top: -from.y, width, height }]} accessible={false} importantForAccessibility="no-hide-descendants">
      <Animated.View style={[StyleSheet.absoluteFill, styles.white, flash]} />
      {(big ? [0, 0.14, 0.28] : [0, 0.16]).map((late) => (
        <Shock key={late} t={t} late={late} x={width / 2} y={height * at} reach={Math.hypot(width, height)} />
      ))}
    </View>
  );
}

function Shock({ t, late, x, y, reach }: { t: SharedValue<number>; late: number; x: number; y: number; reach: number }) {
  const run = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, (t.get() - late) / (1 - late)));
    return { opacity: p === 0 ? 0 : 0.75 * (1 - p), borderWidth: 2 + 16 * (1 - p), transform: [{ scale: 0.05 + p }] };
  });
  return <Animated.View style={[styles.shock, { left: x - reach / 2, top: y - reach / 2, width: reach, height: reach, borderRadius: reach / 2 }, run]} />;
}

/** The floor jumps when something heavy lands on it. */
export function Quake({ on, beat = 0, big = false, tone, children }: { /** What shows past the edges while it jumps. */ tone?: string; on: boolean; /** Every change is another jolt. */ beat?: number; big?: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  const s = useSharedValue(0);
  useEffect(() => {
    if (!on || reduce) return;
    const k = big ? 13 : 8;
    s.set(withSequence(withTiming(k, { duration: 35 }), withTiming(-k * 0.8, { duration: 50 }), withTiming(k * 0.5, { duration: 50 }), withTiming(-k * 0.3, { duration: 50 }), withTiming(0, { duration: 60 })));
  }, [on, beat, big, reduce, s]);
  const jump = useAnimatedStyle(() => ({ transform: [{ translateY: s.get() }, { translateX: s.get() * -0.4 }] }));
  return (
    <View style={[styles.fill, tone !== undefined && { backgroundColor: tone }]}>
      <Animated.View style={[styles.fill, jump]}>
        <Struck value={on}>{children}</Struck>
      </Animated.View>
    </View>
  );
}

/** Dropped from above the screen's own height, onto the hit. */
export function Slam({ from = 3, children }: { from?: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (!reduce) t.set(withSpring(1, WILD));
  }, [reduce, t]);
  const land = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 4), transform: [{ scale: Math.max(0.86, from - (from - 1) * t.get()) }] }));
  return <Animated.View style={land}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  all: { ...StyleSheet.absoluteFill, zIndex: 30, alignItems: 'center', justifyContent: 'center' },
  over: { position: 'absolute', zIndex: 31, pointerEvents: 'none', overflow: 'hidden' },
  white: { backgroundColor: color.white },
  ring: { position: 'absolute', borderColor: color.white },
  shock: { position: 'absolute', borderColor: color.white },
  lamp: { position: 'absolute', width: 18, height: 18, borderRadius: 9, backgroundColor: color.chip },
  lit: { flex: 1, borderRadius: 9, backgroundColor: color.gold },
  core: { position: 'absolute' },
  streak: { position: 'absolute', width: 16, height: 6, borderRadius: 3, backgroundColor: color.white },
  gold: { backgroundColor: color.gold },
  seed: { width: 46, height: 46, borderRadius: 23, backgroundColor: color.white },
});
