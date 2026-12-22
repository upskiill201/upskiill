/** What a right answer throws into the air, and what a wrong one knocks loose. Hotter runs throw more. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Glyph } from '~/components/Glyph';
import { Chunky } from '~/components/celebrate/Glory';
import type { Heat } from '~/lib/lessonRun';
import type { Spark } from '~/lib/lessonMood';
import { color } from '~/theme/tokens';
import type { Spot } from './Flights';
import { HEAT } from './heat';

function Piece({ kind, size, c }: { kind: Spark; size: number; c: string }) {
  if (kind === 'star') return <Glyph name="star" size={size * 1.6} color={c} strokeWidth={5} />;
  const shape = {
    square: { width: size, height: size, borderRadius: size * 0.22 },
    dot: { width: size, height: size, borderRadius: size },
    dash: { width: size * 0.42, height: size * 1.7, borderRadius: size },
    drop: { width: size, height: size, borderRadius: size, borderTopRightRadius: 0 },
  }[kind];
  return <View style={[shape, { backgroundColor: c }]} />;
}

const spread = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const wobble = Math.sin(i * 12.9898) * 43758.5453;
    const r = wobble - Math.floor(wobble);
    return { a: (i / n) * Math.PI * 2 + r * 0.5, far: 0.55 + r * 0.45, size: 8 + ((i * 7) % 9), spin: (r - 0.5) * 900 };
  });

function Shard({ t, a, far, size, spin, reach, kind, c }: { t: SharedValue<number>; a: number; far: number; size: number; spin: number; reach: number; kind: Spark; c: string }) {
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    const out = 1 - (1 - p) ** 3;
    return {
      opacity: p < 0.65 ? 1 : (1 - p) / 0.35,
      transform: [{ translateX: Math.cos(a) * reach * far * out }, { translateY: Math.sin(a) * reach * far * out + 150 * p * p }, { rotate: `${spin * p}deg` }, { scale: 1.15 - p * 0.7 }],
    };
  });
  return (
    <Animated.View style={[styles.piece, fly]}>
      <Piece kind={kind} size={size} c={c} />
    </Animated.View>
  );
}

function Ring({ t, c, late, size }: { t: SharedValue<number>; c: string; late: number; size: number }) {
  const grow = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, (t.get() - late) / (0.55 - late * 0.4)));
    return { opacity: p === 0 ? 0 : 0.85 * (1 - p), transform: [{ scale: 0.15 + p }], borderWidth: 14 * (1 - p) + 1 };
  });
  return <Animated.View style={[styles.ring, { width: size, height: size, borderRadius: size / 2, marginLeft: -size / 2, marginTop: -size / 2, borderColor: c }, grow]} />;
}

/** From the finger outwards: rings, pieces, and what the answer was worth. */
export function Burst({ at, heat, kind, tone, worth }: { at: Spot; heat: Heat; kind: Spark; tone: string; /** Bonus XP it put in the pot. */ worth: number }) {
  const t = useSharedValue(0);
  const up = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: 820, easing: Easing.linear }));
    up.set(withDelay(60, withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) })));
  }, [t, up]);
  const look = heat ? HEAT[heat] : null;
  const c = look?.tone ?? tone;
  const palette = [c, color.gold, look?.core.m ?? color.correct, color.white];
  const reach = 90 + heat * 26;
  const number = useAnimatedStyle(() => {
    const p = up.get();
    return { opacity: p < 0.7 ? Math.min(1, p * 8) : (1 - p) / 0.3, transform: [{ translateY: -46 - p * 74 }, { scale: 0.5 + Math.min(0.5, p * 2.4) }, { rotate: `${(1 - Math.min(1, p * 3)) * -18}deg` }] };
  });
  return (
    <View style={[styles.from, { left: at.x, top: at.y }]} accessible={false} importantForAccessibility="no-hide-descendants">
      <Ring t={t} c={c} late={0} size={190 + heat * 44} />
      {heat >= 2 && <Ring t={t} c={color.gold} late={0.14} size={250 + heat * 50} />}
      {spread(10 + heat * 3).map((s, i) => (
        <Shard key={i} t={t} {...s} reach={reach} kind={kind} c={palette[i % palette.length]} />
      ))}
      {worth > 0 && (
        <Animated.View style={[styles.worth, number]}>
          <Chunky size={30 + heat * 4}>{`+${worth}`}</Chunky>
        </Animated.View>
      )}
    </View>
  );
}

function Coin({ i, from, floor }: { i: number; from: Spot; floor: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(i * 26, withTiming(1, { duration: 760 + (i % 3) * 90, easing: Easing.linear })));
  }, [t, i]);
  const side = (((i * 37) % 100) / 100 - 0.72) * 260;
  const fall = useAnimatedStyle(() => {
    const p = t.get();
    return { opacity: p === 0 ? 0 : p > 0.85 ? (1 - p) / 0.15 : 1, transform: [{ translateX: from.x + side * p - 13 }, { translateY: from.y - 70 * Math.sin(Math.min(1, p * 2.6) * Math.PI * 0.5) * (1 - p) + (floor - from.y) * p * p }, { rotate: `${side * 4 * p}deg` }] };
  });
  return (
    <Animated.View style={[styles.piece, styles.corner, fall]}>
      <Art name="xp" size={26} />
    </Animated.View>
  );
}
/** The pot tips over: what was in it falls down the screen. */
export function Spill({ from, floor, count }: { from: Spot; floor: number; count: number }) {
  return (
    <View style={styles.sky} accessible={false} importantForAccessibility="no-hide-descendants">
      {Array.from({ length: Math.min(14, 3 + count) }, (_, i) => (
        <Coin key={i} i={i} from={from} floor={floor} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  from: { position: 'absolute', width: 0, height: 0, zIndex: 6, pointerEvents: 'none' },
  sky: { ...StyleSheet.absoluteFill, zIndex: 6, pointerEvents: 'none' },
  piece: { position: 'absolute' },
  corner: { left: 0, top: 0 },
  ring: { position: 'absolute' },
  worth: { position: 'absolute', width: 160, left: -80, alignItems: 'center' },
});
