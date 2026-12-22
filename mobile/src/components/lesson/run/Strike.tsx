/**
 * The bar can't hold it: a bolt leaves its tip, goes through the right answer
 * and into the button. A big enough run brings down a whole pillar of it.
 */
import { memo, useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { color, mix, tint } from '~/theme/tokens';
import { Crawl } from './Charge';
import { blade, crooked, pillar } from './electric';
import type { Spot } from './Flights';

/** 1 a bolt, 2 a heavy one, 3 the pillar. */
export type Power = 1 | 2 | 3;
export const STRIKE_MS: Record<Power, number> = { 1: 620, 2: 720, 3: 1150 };
const WIDE: Record<Power, [number, number]> = { 1: [13, 8], 2: [27, 15], 3: [92, 60] };
const EDGE = tint(color.gold, 45);

interface Props {
  power: Power;
  from: Spot;
  /** The answer it goes through. */
  via: Spot;
  /** Where the ground is. */
  floor: number;
  /** Only the bolt: whatever it hits looks after itself. */
  bare?: boolean;
}

/** `lay` 0 is the thin line that finds the way; the rest are the bolt, flickering. */
const Drawn = memo(function Drawn({ lay, power, from, via, floor, w, h }: Props & { lay: number; w: number; h: number }) {
  const d = useMemo(() => {
    const [a, b] = WIDE[power];
    const thick = lay === 0 ? 0.22 : [1, 0.62, 1.2][lay - 1];
    if (power === 3 && lay > 0) return pillar(lay * 13, from.x * 0.4 + w * 0.3, from.y - 6, floor, a * thick);
    const down = [...crooked(lay ? 23 : 31, [from.x, from.y], [via.x, via.y], via.y - from.y > 260 ? 5 : 3, 34), ...crooked(47, [via.x, via.y], [w * 0.5 + (via.x > w / 2 ? -30 : 30), floor], 3, 30).slice(1)];
    return blade(down, a * thick, b * thick);
  }, [lay, power, from, via, floor, w]);
  return (
    <Svg width={w} height={h}>
      <Path d={d} fill={color.gold} stroke={EDGE} strokeWidth={lay ? 3 : 1.5} strokeLinejoin="round" />
    </Svg>
  );
});

function Layer({ lay, t, ms, w, h, children }: { lay: number; t: SharedValue<number>; ms: number; w: number; h: number; children: React.ReactNode }) {
  // The page is uncovered from the top as it falls, and from the bottom as it leaves.
  const hold = ms - 170;
  const mask = useAnimatedStyle(() => {
    const at = t.get();
    const beat = Math.floor((at - 80) / 85) % 3;
    const on = lay === 0 ? at > 0 && at < 95 : at >= 80 && at < ms && beat === lay - 1;
    const down = Math.min(1, at / 80);
    const gone = Math.max(0, (at - hold) / (ms - hold));
    return { opacity: on ? 1 : 0, height: h * (lay === 0 ? down : 1 - gone * gone) };
  });
  return <Animated.View style={[styles.mask, { width: w }, mask]}>{children}</Animated.View>;
}

/** Bits of the pillar, thrown clear when it breaks. */
function Splinter({ i, t, x, y, w }: { i: number; t: SharedValue<number>; x: number; y: number; w: number }) {
  const [side, far, size, spin, late] = useMemo(() => {
    const r = seeded(i * 31 + 2);
    return [i % 2 ? 1 : -1, 0.35 + r() * 0.6, 34 + r() * 46, (r() - 0.5) * 260, r() * 60];
  }, [i]);
  const fly = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, (t.get() - 430 - late) / 560));
    const out = 1 - (1 - p) ** 3;
    return { opacity: p === 0 || p === 1 ? 0 : p > 0.55 ? (1 - p) / 0.45 : 1, transform: [{ translateX: side * w * far * out }, { translateY: -40 * out + 190 * p * p }, { rotate: `${spin * out}deg` }, { scale: 1 - p * 0.35 }] };
  });
  return (
    <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2 }, fly]}>
      <Svg width={size} height={size} viewBox="0 0 40 40">
        <Path d={['M2 6L22 14L18 20L38 34L14 24L18 17Z', 'M34 2L20 18L28 20L8 38L14 22L6 20Z', 'M4 20L20 12L22 20L36 14L20 30L18 22Z'][i % 3]} fill={color.gold} stroke={EDGE} strokeWidth={1.6} strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}

const SMOKE = mix(color.ink, 62, color.white);
export function Smoke({ i, t, from, x, y }: { i: number; t: SharedValue<number>; from: number; x: number; y: number }) {
  const size = 62 + ((i * 29) % 38);
  const lane = i - 3.5;
  const roll = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, (t.get() - from) / 700));
    const out = 1 - (1 - p) ** 3;
    return { opacity: p === 0 ? 0 : 0.85 * (1 - p * p), transform: [{ translateX: lane * 46 * out }, { translateY: -14 * out - Math.abs(4 - Math.abs(lane)) * 5 * out }, { scale: 0.25 + out * 0.95 }] };
  });
  return <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size / 2, backgroundColor: i % 2 ? SMOKE : mix(SMOKE, 82, color.white) }, roll]} />;
}

export function Strike({ power, from, via, floor, bare }: Props) {
  const { width: w, height: h } = useWindowDimensions();
  const ms = STRIKE_MS[power];
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(ms + 300, { duration: ms + 300, easing: Easing.linear }));
  }, [t, ms]);
  const x = power === 3 ? from.x * 0.4 + w * 0.3 : via.x;
  // One soft flash, never a strobe.
  const sky = useAnimatedStyle(() => ({ opacity: t.get() < 80 ? 0 : Math.max(0, 1 - (t.get() - 80) / 260) * (power - 1) * 0.24 }));
  const bolt = power === 3 ? 640 : ms;
  return (
    <Animated.View style={styles.all} accessible={false} importantForAccessibility="no-hide-descendants">
      {power > 1 && <Animated.View style={[StyleSheet.absoluteFill, styles.sky, sky]} />}
      {power === 3 && Array.from({ length: 8 }, (_, i) => <Smoke key={i} i={i} t={t} from={110} x={x} y={floor} />)}
      {[0, 1, 2, 3].map((lay) => (
        <Layer key={lay} lay={lay} t={t} ms={bolt} w={w} h={h}>
          <Drawn lay={lay} power={power} from={from} via={via} floor={floor} w={w} h={h} />
        </Layer>
      ))}
      {power === 3 && Array.from({ length: 10 }, (_, i) => <Splinter key={i} i={i} t={t} x={x} y={from.y + ((floor - from.y) * (i + 0.5)) / 10} w={w} />)}
      {!bare && (
        <Animated.View style={[styles.free, { left: 20, top: floor - 20 }]}>
          <Crawl width={w - 40} wait={90} />
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, pointerEvents: 'none', zIndex: 9, overflow: 'hidden' },
  mask: { position: 'absolute', left: 0, top: 0, overflow: 'hidden' },
  free: { position: 'absolute' },
  sky: { backgroundColor: tint(color.gold, 35) },
});
