/**
 * What power looks like: spikes of light, a charging core, cracked ground, sparks
 * falling in. All of it runs off one clock in milliseconds, so what's seen lands
 * with what's heard.
 */
import { createContext, memo, useEffect, useMemo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { crooked, line } from '~/components/lesson/run/electric';
import { jagged } from '~/components/mascot/Shock';
import { GOLD, Paint, Solid } from '~/components/prize/kit';
import { color } from '~/theme/tokens';

export type Clock = SharedValue<number>;
export const at = (t: number, from: number, ms: number) => {
  'worklet';
  return Math.max(0, Math.min(1, (t - from) / ms));
};
export const pop = (p: number) => {
  'worklet';
  return p <= 0 ? 0 : 1 + Math.exp(-p * 6) * -Math.cos(p * 13);
};

const AURAS = [5, 19, 37].map((s) => jagged(s, 200, 200, 104, 196, 10));
/** Lightning standing behind him: it bursts out, then breathes. */
export function Aura({ t, i, from, until, size, x, y, fill }: { t: Clock; i: number; from: number; until: number; size: number; x: number; y: number; /** The outer spikes; inside it's white-hot. */ fill: string }) {
  const show = useAnimatedStyle(() => {
    const ms = t.get();
    const on = ms > from && ms < until && Math.floor((ms - from) / 105) % 3 === i;
    const p = pop(at(ms, from, 420));
    return { opacity: on ? 1 : 0, transform: [{ scale: Math.max(0.01, p) * (1 - at(ms, until - 180, 180) * 0.35) }] };
  });
  return (
    <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2 }, show]}>
      <Svg width={size} height={size} viewBox="0 0 400 400">
        <Path d={AURAS[i]} fill={fill} stroke={fill} strokeWidth={8} strokeLinejoin="round" />
        <Path d={AURAS[(i + 1) % 3]} transform="translate(44 44) scale(0.78)" fill={color.white} stroke={color.white} strokeWidth={8} strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}

/** The light gathering behind him before it goes. */
export function Core({ t, x, y, until, size, c }: { t: Clock; x: number; y: number; until: number; size: number; c: string }) {
  const swell = useAnimatedStyle(() => {
    const p = at(t.get(), 120, until - 120);
    return { opacity: t.get() < until ? p * 0.8 : 0, transform: [{ scale: 0.25 + p * p * 0.95 + Math.sin(t.get() / 17) * 0.05 * p }] };
  });
  return <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, backgroundColor: c }, swell]} />;
}

/** Motes falling into him while he fills up. */
export function Mote({ t, i, x, y, until, reach }: { t: Clock; i: number; x: number; y: number; until: number; reach: number }) {
  const [a, late, size] = useMemo(() => {
    const r = seeded(i * 17 + 3);
    return [r() * Math.PI * 2, r(), 7 + r() * 11];
  }, [i]);
  const fall = useAnimatedStyle(() => {
    const ms = t.get();
    const p = ((ms / 330 + late) % 1) ** 2;
    const far = reach * (1 - p);
    return { opacity: ms > 60 && ms < until ? Math.min(1, p * 5) : 0, transform: [{ translateX: Math.cos(a + p) * far }, { translateY: Math.sin(a + p) * far }, { rotate: `${a + p + Math.PI / 2}rad` }, { scaleY: 1.6 + p * 3 }] };
  });
  return <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, backgroundColor: i % 3 ? color.gold : color.white }, fall]} />;
}

export function Ring({ t, from, x, y, flat, c }: { t: Clock; from: number; x: number; y: number; /** Along the floor. */ flat?: boolean; c: string }) {
  const grow = useAnimatedStyle(() => {
    const p = at(t.get(), from, 560);
    const out = 1 - (1 - p) ** 3;
    return { opacity: p === 0 ? 0 : 0.95 * (1 - p), transform: [{ scaleX: 0.2 + out * 2.6 }, { scaleY: (0.2 + out * 2.6) * (flat ? 0.26 : 1) }] };
  });
  return <Animated.View style={[styles.ring, { left: x - 90, top: y - 90, borderColor: c }, grow]} />;
}

const CRACKS = Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2 + 0.25;
  const far = 120 + ((i * 37) % 70);
  const main = crooked(i * 11 + 4, [200, 200], [200 + Math.cos(a) * far, 200 + Math.sin(a) * far], 4, 15);
  const fork = main[2];
  return line(main) + line([fork, [fork[0] + Math.cos(a + 0.7) * 34, fork[1] + Math.sin(a + 0.7) * 34]]);
}).join('');
/** The floor gives way where he lands, and it's hot down there. */
export const Cracks = memo(function Cracks({ t, from, x, y, tone }: { t: Clock; from: number; x: number; y: number; tone: string }) {
  const open = useAnimatedStyle(() => {
    const p = 1 - (1 - at(t.get(), from, 170)) ** 3;
    return { opacity: p === 0 ? 0 : 1, transform: [{ scaleX: p * 1.15 }, { scaleY: p * 0.36 }] };
  });
  return (
    <Animated.View style={[styles.free, { left: x - 200, top: y - 200 }, open]}>
      <Svg width={400} height={400}>
        <Path d={CRACKS} stroke={tone} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        <Path d={CRACKS} stroke={color.gold} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      </Svg>
    </Animated.View>
  );
});

/** Lumps of floor. */
export function Rock({ t, i, from, x, y, c }: { t: Clock; i: number; from: number; x: number; y: number; c: string }) {
  const [side, far, up, size] = useMemo(() => {
    const r = seeded(i * 23 + 9);
    return [i % 2 ? 1 : -1, 40 + r() * 150, 70 + r() * 150, 9 + r() * 17];
  }, [i]);
  const fly = useAnimatedStyle(() => {
    const p = at(t.get(), from, 720);
    return { opacity: p === 0 || p === 1 ? 0 : 1, transform: [{ translateX: side * far * p }, { translateY: -4 * up * p * (1 - p) + 70 * p * p }, { rotate: `${side * p * 420}deg` }] };
  });
  return <Animated.View style={[styles.free, { left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.24, backgroundColor: c }, fly]} />;
}

const CROWN = 'M14 40L38 62L60 22L82 62L106 40L96 96H24Z';
export function Crown({ t, from, x, y, size }: { t: Clock; from: number; x: number; y: number; size: number }) {
  const drop = useAnimatedStyle(() => {
    const p = at(t.get(), from - 190, 190);
    const after = at(t.get(), from, 520);
    return { opacity: p === 0 ? 0 : 1, transform: [{ translateY: -(1 - p * p) * 420 + Math.sin(after * Math.PI) * -12 * (1 - after) }, { rotate: `${-9 + (1 - p) * 60}deg` }, { scaleY: 1 - Math.sin(after * Math.PI) * 0.16 * (1 - after) }] };
  });
  return (
    <Animated.View style={[styles.free, { left: x - size / 2, top: y - size * 0.8, transformOrigin: 'center bottom' }, drop]}>
      <Svg viewBox="0 0 120 120" width={size} height={size}>
        <Paint of={[GOLD]} />
        <Solid d={CROWN} s={GOLD} soft={7} depth={8} />
        {[14, 60, 106].map((cx, i) => (
          <Circle key={cx} cx={cx} cy={i === 1 ? 20 : 38} r={8} fill={GOLD.hi} stroke={GOLD.d} strokeWidth={2.5} />
        ))}
      </Svg>
    </Animated.View>
  );
}

/** How far in from the screen's corner things are laid out here, for what has to cover the whole screen. */
export const Inset = createContext({ x: 0, y: 0 });

/** Inside something that has just been hit: what's there is there at once, no fading in. */
export const Struck = createContext(false);

/** A clock that starts when the thing does, and runs for `ms`. */
export function useClock(ms: number): Clock {
  const reduce = useReducedMotion();
  const t = useSharedValue(reduce ? ms : 0);
  useEffect(() => {
    if (!reduce) t.set(withTiming(ms, { duration: ms, easing: Easing.linear }));
  }, [t, ms, reduce]);
  return t;
}

const BLAZE_MS = 860;
/** Spikes of light burst out behind a prize as it lands, then get out of its way. Fills the box it's put in. */
export function Blaze({ size, fill = color.gold }: { size: number; fill?: string }) {
  const reduce = useReducedMotion();
  const t = useClock(BLAZE_MS);
  if (reduce) return null;
  return (
    <View style={[styles.behind, { width: size, height: size }]} accessible={false} importantForAccessibility="no-hide-descendants">
      {[0, 1, 2].map((i) => (
        <Aura key={i} t={t} i={i} from={0} until={BLAZE_MS - 20} size={size * 1.95} x={size / 2} y={size / 2} fill={fill} />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <Shard key={i} t={t} i={i} x={size / 2} y={size / 2} c={i % 3 ? fill : color.white} />
      ))}
    </View>
  );
}

/** Splinters of light, thrown out in every direction. */
function Shard({ t, i, x, y, c }: { t: Clock; i: number; x: number; y: number; c: string }) {
  const [a, far, long] = useMemo(() => {
    const r = seeded(i * 29 + 5);
    return [(i / 14) * Math.PI * 2 + r() * 0.4, 150 + r() * 170, 18 + r() * 26];
  }, [i]);
  const fly = useAnimatedStyle(() => {
    const p = at(t.get(), 0, 620);
    const out = 1 - (1 - p) ** 3;
    return { opacity: p === 0 || p === 1 ? 0 : 1, transform: [{ translateX: Math.cos(a) * far * out }, { translateY: Math.sin(a) * far * out }, { rotate: `${a}rad` }, { scaleX: 1 - p * 0.7 }, { scaleY: 1 - p * 0.5 }] };
  });
  return <Animated.View style={[styles.free, { left: x - long / 2, top: y - 4, width: long, height: 8, borderRadius: 4, backgroundColor: c }, fly]} />;
}

/** Only the shape of it, black, until it's won. */
export const Mystery = ({ children }: { children: ReactNode }) => <View style={styles.dark}>{children}</View>;

const CUTS = 3;
/** Whatever was standing there cracks, and falls to bits. */
export function Shatter({ size, from, t, children }: { size: number; /** When it goes, on the clock. */ from: number; t: Clock; children: ReactNode }) {
  return (
    <View style={{ width: size, height: size }} accessible={false}>
      {Array.from({ length: CUTS * CUTS }, (_, i) => (
        <Bit key={i} i={i} size={size} from={from} t={t}>
          {children}
        </Bit>
      ))}
    </View>
  );
}
function Bit({ i, size, from, t, children }: { i: number; size: number; from: number; t: Clock; children: ReactNode }) {
  const cell = size / CUTS;
  const [cx, cy] = [i % CUTS, Math.floor(i / CUTS)];
  const [out, up, spin] = useMemo(() => {
    const r = seeded(i * 41 + 8);
    return [(cx - 1) * (70 + r() * 60) + (r() - 0.5) * 40, 60 + r() * 120, (r() - 0.5) * 520];
  }, [i, cx]);
  const fall = useAnimatedStyle(() => {
    const p = at(t.get(), from, 900);
    // It shudders before it goes.
    const shake = at(t.get(), from - 420, 420) * (p === 0 ? 1 : 0);
    return { opacity: p === 1 ? 0 : 1, transform: [{ translateX: out * p + Math.sin(t.get() * 0.11 + i) * shake * 5 }, { translateY: -4 * up * p * (1 - p) + 620 * p * p }, { rotate: `${spin * p}deg` }] };
  });
  return (
    <Animated.View style={[styles.free, styles.cut, { left: cx * cell, top: cy * cell, width: cell + 0.6, height: cell + 0.6 }, fall]}>
      <View style={{ position: 'absolute', left: -cx * cell, top: -cy * cell }}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  free: { position: 'absolute' },
  behind: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' },
  dark: { filter: 'brightness(0)' },
  cut: { overflow: 'hidden' },
  ring: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 11 },
});
