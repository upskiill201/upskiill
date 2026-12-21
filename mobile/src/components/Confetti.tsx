/**
 * What bursts over a big moment. Paper for everyone, or the celebration the
 * learner bought and put on. One clock drives every piece of a burst.
 */
import { memo, useEffect, useMemo, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { useWorn } from '~/lib/shop';
import { color, mix, tint } from '~/theme/tokens';
import { starPath } from './prize/kit';
import { Lick, PhoenixBody, PhoenixWing } from './wear/FxArt';

const INKS = [color.brand, color.correct, color.gold, color.purple, color.wrong];

type Move = 'toss' | 'rain' | 'burst' | 'pop' | 'rise' | 'spray';

interface Bit {
  /** Where it starts, from the burst's centre. */
  x0: number;
  y0: number;
  /** How far it goes. */
  x: number;
  y: number;
  rise: number;
  spin: number;
  /** Its own part of the shared clock. */
  wait: number;
  life: number;
  size: number;
  ink: string;
  look?: 'paper' | 'streamer' | 'pixel' | 'dot' | 'star' | 'photo' | 'lick';
}

const DASH = 6;

function Piece({ bit, move, t }: { bit: Bit; move: Move; t: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - bit.wait) / bit.life));
    if (p <= 0 || p >= 1) return { opacity: 0, transform: [{ translateX: bit.x0 }, { translateY: bit.y0 }, { rotate: '0deg' }, { scale: 1 }] };
    const out = 1 - (1 - p) * (1 - p);
    const end = Math.min(1, (1 - p) / 0.18);
    let x = bit.x0 + bit.x * out;
    let y = bit.y0 + bit.y * out;
    let scale = 1;
    let opacity = end;
    let rotate = bit.spin * p;
    if (move === 'toss') {
      x = bit.x0 + bit.x * Math.min(1, p * 1.8);
      y = bit.y0 - bit.rise * 4 * p * (1 - p) + bit.y * p * p;
    } else if (move === 'rain') {
      x = bit.x0 + bit.x * p;
      y = bit.y0 + bit.y * p;
      rotate = 0;
    } else if (move === 'burst') {
      // Moves in whole steps, the way old games did.
      x = Math.round(x / DASH) * DASH;
      y = Math.round((y + bit.rise * p * p) / DASH) * DASH;
      rotate = 0;
      opacity = p > 0.8 ? (Math.floor(p * 40) % 2 ? 0.2 : 0.9) : 1;
    } else if (move === 'pop') {
      x = bit.x0 + bit.x * p;
      y = bit.y0 + bit.y * p * p;
      scale = p < 0.16 ? (p / 0.16) * 1.15 : p < 0.24 ? 1.15 - ((p - 0.16) / 0.08) * 0.15 : 1;
      rotate = bit.spin * (0.4 + p * 0.6);
    } else if (move === 'rise') {
      x = bit.x0 + Math.sin(p * 7 + bit.spin) * bit.x;
      y = bit.y0 + bit.y * p;
      scale = 1 - p * 0.75;
      rotate = Math.sin(p * 9 + bit.spin) * 9;
      opacity = Math.min(1, p * 8) * end;
    } else if (move === 'spray') {
      y += bit.rise * p * p;
      scale = 1 - p * 0.6;
      rotate = 0;
    }
    return { opacity, transform: [{ translateX: x }, { translateY: y }, { rotate: `${rotate}deg` }, { scale }] };
  });
  return <Animated.View style={[styles.bit, style]}>{LOOKS[bit.look ?? 'paper'](bit)}</Animated.View>;
}

const LOOKS: Record<NonNullable<Bit['look']>, (b: Bit) => ReactNode> = {
  paper: (b) => <View style={{ width: b.size, height: b.size * 0.6, borderRadius: 2, backgroundColor: b.ink }} />,
  pixel: (b) => <View style={{ width: b.size, height: b.size, backgroundColor: b.ink }} />,
  dot: (b) => <View style={{ width: b.size, height: b.size, borderRadius: b.size / 2, backgroundColor: b.ink }} />,
  streamer: (b) => (
    <Svg viewBox="0 0 20 80" width={b.size} height={b.size * 4}>
      <Path d="M10 4C24 14 -4 24 10 34S-4 54 10 64S16 74 10 77" stroke={b.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    </Svg>
  ),
  star: (b) => (
    <Svg viewBox="0 0 60 90" width={b.size * 2} height={b.size * 3}>
      <Defs>
        <LinearGradient id="rainTail" x1="1" y1="0" x2="0.25" y2="1">
          <Stop offset="0" stopColor={b.ink} stopOpacity={0} />
          <Stop offset="1" stopColor={b.ink} stopOpacity={0.85} />
        </LinearGradient>
      </Defs>
      <Path d="M59 0L28 78L9 68Z" fill="url(#rainTail)" />
      <Path d={starPath(18, 70, 14, 0.52)} fill={b.ink} stroke={b.ink} strokeWidth={5} strokeLinejoin="round" />
      <Path d={starPath(18, 70, 6, 0.52)} fill={color.white} opacity={0.85} />
    </Svg>
  ),
  photo: (b) => (
    <Svg viewBox="0 0 60 70" width={b.size} height={b.size * 1.17}>
      <Rect x="1" y="3" width="58" height="66" rx="5" fill={color.ink} opacity={0.2} />
      <Rect x="1" width="58" height="66" rx="5" fill={color.white} />
      <Rect x="7" y="6" width="46" height="42" rx="3" fill={b.ink} />
      <Path d={starPath(30, 27, 12, 0.52)} fill={color.white} stroke={color.white} strokeWidth={5} strokeLinejoin="round" />
      <Rect x="16" y="55" width="28" height="4" rx="2" fill={color.border} />
    </Svg>
  ),
  lick: (b) => <Lick size={b.size} />,
};

interface Plan {
  move: Move;
  ms: number;
  bits: Bit[];
  extra?: (p: { t: SharedValue<number>; w: number; up: number; down: number }) => ReactNode;
}

/** Everything a burst throws, for a space `w` wide with `up` above its centre and `down` below. */
function plan(art: string | null, pieces: number, w: number, up: number, down: number): Plan {
  const r = seeded(pieces * 7919);
  const many = <T,>(n: number, f: (i: number) => T) => Array.from({ length: Math.round(n) }, (_, i) => f(i));
  const h = up + down;
  const k = Math.min(1, w / 390);
  const base = { x0: 0, y0: 0, rise: 0, spin: 0, wait: 0, life: 1 };
  const paper = (n: number, extra?: Partial<Bit>) =>
    many(n, (i): Bit => ({ ...base, x: (r() - 0.5) * w * 1.1, rise: (60 + r() * 180) * (h / 844), y: h * (0.35 + r() * 0.4), spin: (r() - 0.5) * 1080, life: 0.8 + r() * 0.2, size: (8 + r() * 7) * (0.6 + k * 0.4), ink: INKS[i % INKS.length], ...extra }));
  switch (art) {
    case 'fx-confetti':
      return { move: 'toss', ms: 2900, bits: [...paper(pieces * 1.3), ...paper(pieces * 0.5).map((b) => ({ ...b, wait: 0.16, life: 0.84 })), ...paper(12).map((b): Bit => ({ ...b, look: 'streamer', size: 15 * (0.6 + k * 0.4), spin: b.spin * 0.35 }))] };
    case 'fx-star-shower': {
      const inks = [color.gold, color.white, tint(color.violet, 70), color.gold, tint(color.brand, 40)];
      return { move: 'rain', ms: 3000, bits: many(20, (i): Bit => ({ ...base, x0: (i / 19 - 0.28) * w * 1.35, y0: -up - 70, x: -h * 0.42, y: h + 120, wait: (i * 0.37) % 0.55, life: 0.34 + r() * 0.11, size: (13 + r() * 13) * (0.5 + k * 0.5), ink: inks[i % 5], look: 'star' })) };
    }
    case 'fx-pixel-burst': {
      const inks = [color.green, color.purple, color.gold, color.white, color.brand, color.wrong];
      const ring = (n: number, far: number, size: number, wait: number) =>
        many(n, (i): Bit => {
          const a = (i / n) * Math.PI * 2;
          return { ...base, x: Math.cos(a) * far * k, y: Math.sin(a) * far * k, rise: 90 * k, wait, life: 0.75, size: Math.max(5, size * k), ink: inks[i % 6], look: 'pixel' };
        });
      return { move: 'burst', ms: 1900, bits: [...ring(24, 210, 13, 0), ...ring(16, 130, 16, 0.06), ...ring(10, 66, 12, 0.12), ...ring(18, 250, 9, 0.22)] };
    }
    case 'fx-film-flash': {
      const inks = [color.gold, color.brand, color.purple, color.wrong, color.correct];
      return {
        move: 'pop',
        ms: 3200,
        bits: many(9, (i): Bit => ({ ...base, x0: ((i % 3) - 1) * w * 0.34 + (r() - 0.5) * 40 * k, y0: -up * 0.65 + Math.floor(i / 3) * h * 0.22 + r() * 30, x: (r() - 0.5) * 50, y: h * 0.45, spin: (r() - 0.5) * 60, wait: 0.05 + i * 0.055, life: 0.5, size: (46 + r() * 18) * (0.45 + k * 0.55), ink: inks[i % 5], look: 'photo' })),
        extra: (p) => [-0.28, 0.3, 0].map((x, i) => <Bloom key={x} t={p.t} x={x * p.w} y={[-0.5, -0.1, 0.35][i] * p.up} size={p.w * 1.1} at={0.04 + i * 0.16} />),
      };
    }
    case 'fx-phoenix':
      return {
        move: 'rise',
        ms: 3400,
        bits: many(20, (i): Bit => ({ ...base, x0: (i / 19 - 0.5) * w * 1.05, y0: down + 10, x: 14 * k, y: -h * (0.3 + r() * 0.55), spin: r() * 6, wait: r() * 0.45, life: 0.5, size: (34 + r() * 44) * (0.4 + k * 0.6), ink: color.amber, look: 'lick' })),
        extra: (p) => <Bird t={p.t} from={p.down + 80} to={-p.up - Math.min(230, p.w * 0.6) * 1.3} size={Math.min(230, p.w * 0.6)} />,
      };
    case 'fx-anniversary': {
      const inks = [color.gold, tint(color.violet, 80), color.wrong, tint(color.brand, 60)];
      const sites = [[-0.24, -0.42], [0.27, -0.6], [0, -0.1], [-0.3, 0.2], [0.3, 0.12]];
      return {
        move: 'spray',
        ms: 3400,
        bits: sites.flatMap(([sx, sy], s) =>
          many(13, (i): Bit => {
            const a = (i / 13) * Math.PI * 2 + s;
            const far = (i % 2 ? 88 : 124) * k;
            return { ...base, x0: sx * w, y0: sy * up, x: Math.cos(a) * far, y: Math.sin(a) * far, rise: 70 * k, wait: s * 0.13, life: 0.42, size: (i % 2 ? 7 : 10) * (0.5 + k * 0.5), ink: i % 2 ? color.white : inks[s % 4], look: 'dot' };
          }),
        ),
      };
    }
    default:
      return { move: 'toss', ms: 2200, bits: paper(pieces) };
  }
}

/** A soft bloom of studio light: up, down, gone. Never a flicker. */
function Bloom({ t, x, y, size, at }: { t: SharedValue<number>; x: number; y: number; size: number; at: number }) {
  const look = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - at) / 0.22));
    return { opacity: Math.sin(p * Math.PI) * 0.7, transform: [{ translateX: x - size / 2 }, { translateY: y - size / 2 }, { scale: 0.6 + p * 0.6 }] };
  });
  return (
    <Animated.View style={[styles.centre, look]}>
      <Svg viewBox="0 0 100 100" width={size} height={size}>
        <Defs>
          <RadialGradient id="bloom" cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={color.white} stopOpacity={1} />
            <Stop offset="0.35" stopColor={tint(color.gold, 30)} stopOpacity={0.6} />
            <Stop offset="1" stopColor={tint(color.gold, 30)} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" r="50" fill="url(#bloom)" />
      </Svg>
    </Animated.View>
  );
}

/** The phoenix climbs from below the screen, beating its wings, and leaves at the top. */
function Bird({ t, from, to, size }: { t: SharedValue<number>; from: number; to: number; size: number }) {
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    const beat = Math.sin(p * 34);
    // Slows in the middle, so it can be seen.
    const way = p < 0.5 ? 0.5 * (1 - (1 - p * 2) ** 2) : 0.5 + 0.5 * (p * 2 - 1) ** 2;
    return { opacity: p === 0 || p === 1 ? 0 : 1, transform: [{ translateX: -size / 2 + Math.sin(p * 5) * 14 }, { translateY: from + (to - from) * way + beat * size * 0.03 }] };
  });
  const left = useAnimatedStyle(() => ({ transform: [{ rotate: `${Math.sin(t.get() * 34) * -20}deg` }] }));
  const right = useAnimatedStyle(() => ({ transform: [{ rotate: `${Math.sin(t.get() * 34) * 20}deg` }] }));
  const part = (kids: ReactNode) => (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      {kids}
    </Svg>
  );
  return (
    <Animated.View style={[styles.centre, { width: size, height: size }, fly]}>
      <Svg style={[styles.free, { left: -size * 0.3, top: -size * 0.3 }]} viewBox="0 0 100 100" width={size * 1.6} height={size * 1.6}>
        <Defs>
          <RadialGradient id="birdGlow" cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={color.gold} stopOpacity={0.7} />
            <Stop offset="1" stopColor={mix(color.amber, 50, color.wrong)} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" r="50" fill="url(#birdGlow)" />
      </Svg>
      <Animated.View style={[styles.free, { transformOrigin: '54% 55%' }, right]}>{part(<PhoenixWing />)}</Animated.View>
      <Animated.View style={[styles.free, { transformOrigin: '46% 55%' }, left]}>
        {part(
          <G transform="translate(120 0) scale(-1 1)">
            <PhoenixWing />
          </G>,
        )}
      </Animated.View>
      <View style={styles.free}>{part(<PhoenixBody />)}</View>
    </Animated.View>
  );
}

/** One burst of a given celebration, inside any box. */
export const Burst = memo(function Burst({ art, pieces, width, height, top }: { art: string | null; pieces: number; width: number; height: number; top: number }) {
  const t = useSharedValue(0);
  const { move, ms, bits, extra } = useMemo(() => plan(art, pieces, width, height * top, height * (1 - top)), [art, pieces, width, height, top]);
  useEffect(() => {
    t.set(0);
    t.set(withDelay(120, withTiming(1, { duration: ms, easing: move === 'toss' ? Easing.out(Easing.quad) : Easing.linear })));
  }, [t, ms, move]);
  return (
    <View style={[StyleSheet.absoluteFill, styles.field, { top: height * top }, art === 'fx-phoenix' && styles.front]}>
      {extra?.({ t, w: width, up: height * top, down: height * (1 - top) })}
      {bits.map((b, i) => (
        <Piece key={i} bit={b} move={move} t={t} />
      ))}
    </View>
  );
});

/** Fills the screen once when it mounts. Nothing for learners who prefer less motion. */
export function Confetti({ pieces = 36, top = 0.35 }: { pieces?: number; top?: number }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const worn = useWorn().CELEBRATION_FX ?? null;
  if (reduce) return null;
  return <Burst art={worn} pieces={pieces} width={width} height={height} top={top} />;
}

const styles = StyleSheet.create({
  field: { pointerEvents: 'none' },
  // The bird passes in front of everything.
  front: { zIndex: 5 },
  bit: { position: 'absolute', left: '50%', top: 0 },
  centre: { position: 'absolute', left: '50%', top: 0 },
  free: { position: 'absolute', left: 0, top: 0 },
});
