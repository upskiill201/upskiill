/**
 * The bar is a live wire. Every right answer sends a charge down it; from three
 * in a row it never quite settles, and by ten it's barely holding it in.
 */
import { memo, useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import type { Heat } from '~/lib/lessonRun';
import { color, tint } from '~/theme/tokens';
import { crooked, line, type Point } from './electric';

const ROOM = 20;
const FRAMES = 4;
/** How much of the time it crackles, by heat. */
const LIVE = [0, 0, 0.35, 0.6, 0.8, 1];

const Wire = memo(function Wire({ seed, width, thick, heat }: { seed: number; width: number; thick: number; heat: number }) {
  const [main, stray] = useMemo(() => {
    const r = seeded(seed);
    const mid = ROOM + thick / 2;
    const out: string[] = [];
    // Loops that leave the bar and come back to it.
    for (let i = 0; i < heat - 1; i++) {
      const x = r() * Math.max(1, width - 60);
      const up = r() < 0.5 ? -1 : 1;
      const long = 26 + r() * 30;
      const edge = mid + (up * thick) / 2;
      const far = edge + up * (6 + r() * (4 + heat * 1.7));
      const path: Point[] = [[x, edge], [x + long * 0.3, far], [x + long * 0.45, edge + up * 3], [x + long * 0.75, far - up * 2], [x + long, edge]];
      out.push(line(path));
    }
    return [line(crooked(seed, [2, mid], [width - 2, mid], Math.max(5, Math.round(width / 17)), thick * 0.42)), out.join('')];
  }, [seed, width, thick, heat]);
  const high = thick + ROOM * 2;
  return (
    <Svg width={width} height={high}>
      <Path d={main} stroke={tint(color.gold, 45)} strokeWidth={4.5} strokeLinejoin="round" fill="none" />
      <Path d={main} stroke={color.white} strokeWidth={2} strokeLinejoin="round" fill="none" />
      {stray !== '' && <Path d={stray} stroke={color.amber} strokeWidth={4.6} strokeLinejoin="round" strokeLinecap="round" fill="none" />}
      {stray !== '' && <Path d={stray} stroke={tint(color.gold, 60)} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" fill="none" />}
    </Svg>
  );
});

function Turn({ i, t, live, children }: { i: number; t: SharedValue<number>; live: number; children: React.ReactNode }) {
  const show = useAnimatedStyle(() => {
    const n = Math.floor(t.get() * 20);
    // Crackles for a while, rests for a while.
    return { opacity: n % FRAMES === i && (n % 20) / 20 < live ? 1 : 0 };
  });
  return <Animated.View style={[styles.wire, show]}>{children}</Animated.View>;
}

/** The current that stays in the bar while a run is on. `p` is how full the bar is. */
export function Current({ width, thick, heat, p }: { width: number; thick: number; heat: Heat; p: SharedValue<number> }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withRepeat(withTiming(1, { duration: 1700, easing: Easing.linear }), -1));
  }, [t]);
  const lit = useAnimatedStyle(() => ({ width: Math.max(thick, Math.min(1, p.get()) * width) }));
  return (
    <Animated.View style={[styles.lit, { top: -ROOM, height: thick + ROOM * 2 }, lit]}>
      {Array.from({ length: FRAMES }, (_, i) => (
        <Turn key={i} i={i} t={t} live={LIVE[heat]}>
          <Wire seed={i * 7 + 5} width={width} thick={thick} heat={heat} />
        </Turn>
      ))}
    </Animated.View>
  );
}

/** One charge, from the start of the bar to its tip. The hotter the run, the bigger it is. */
export function Surge({ width, thick, heat, p, wait }: { width: number; thick: number; heat: Heat; p: SharedValue<number>; wait: number }) {
  const t = useSharedValue(0);
  const long = 54 + heat * 12;
  useEffect(() => {
    t.set(withDelay(wait, withTiming(1, { duration: 300, easing: Easing.in(Easing.quad) })));
  }, [t, wait]);
  const run = useAnimatedStyle(() => {
    const q = t.get();
    return { opacity: q <= 0 || q >= 1 ? 0 : 1, transform: [{ translateX: -long * 0.5 + q * Math.min(1, p.get()) * width - long * 0.5 }] };
  });
  const high = thick + ROOM * 2;
  const mid = high / 2;
  const [tail, forks] = useMemo(() => [line(crooked(17, [4, mid], [long - 8, mid], 6, 7)), [-1, 1].map((s) => line([[long - 10, mid], [long - 20, mid + s * 13], [long - 25, mid + s * 9], [long - 36, mid + s * (13 + heat)]])).join('')], [long, mid, heat]);
  return (
    <Animated.View style={[styles.wire, { top: -ROOM, width: long, height: high }, run]}>
      <Svg width={long} height={high}>
        <Path d={`M0 ${mid}Q${long * 0.6} ${mid - thick * 0.62} ${long - 9} ${mid - thick * 0.56}a${thick * 0.56} ${thick * 0.56} 0 0 1 0 ${thick * 1.12}Q${long * 0.6} ${mid + thick * 0.62} 0 ${mid}Z`} fill={tint(color.gold, 45)} />
        <Path d={tail} stroke={color.white} strokeWidth={4} strokeLinejoin="round" fill="none" />
        <Path d={forks} stroke={color.gold} strokeWidth={heat > 1 ? 3.4 : 0} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      </Svg>
    </Animated.View>
  );
}

/** Just before it strikes, the whole bar glows and swells. */
export function Overload({ width, thick }: { width: number; thick: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withSequence(withTiming(1, { duration: 150, easing: Easing.out(Easing.quad) }), withTiming(0.8, { duration: 380 }), withTiming(0, { duration: 200 })));
  }, [t]);
  const swell = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 1.4), transform: [{ scaleX: 0.96 + t.get() * 0.04 }, { scaleY: 0.6 + t.get() * 0.4 }] }));
  const high = thick + ROOM * 2;
  const edge = useMemo(() => {
    const r = seeded(9);
    const n = Math.max(6, Math.round(width / 24));
    const row = (y: number, s: 1 | -1) => Array.from({ length: n + 1 }, (_, i) => [ROOM + (i / n) * width, y + s * (i % 2 ? 9 + r() * 7 : 3 + r() * 3)] as const);
    return `${line([[4, high / 2], ...row(ROOM, -1), [width + ROOM * 2 - 4, high / 2], ...row(ROOM + thick, 1).reverse()])}Z`;
  }, [width, thick, high]);
  return (
    <Animated.View style={[styles.wire, { left: -ROOM, top: -ROOM }, swell]}>
      <Svg width={width + ROOM * 2} height={high}>
        <Path d={edge} fill={color.gold} stroke={tint(color.gold, 45)} strokeWidth={3} strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}

/** The run ends: the wire shorts, and all that's left is smoke. */
export function Short() {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) }));
  }, [t]);
  return [0, 1, 2, 3, 4].map((i) => <Puff key={i} i={i} t={t} />);
}
function Puff({ i, t }: { i: number; t: SharedValue<number> }) {
  const size = 13 + (i % 3) * 6;
  const drift = useAnimatedStyle(() => {
    const q = Math.max(0, Math.min(1, t.get() * 1.3 - i * 0.07));
    return { opacity: q === 0 ? 0 : (1 - q) * 0.75, transform: [{ translateX: (i - 2) * 9 * q + Math.sin(q * 6 + i) * 4 }, { translateY: -34 * q }, { scale: 0.4 + q }] };
  });
  return <Animated.View style={[styles.puff, { width: size, height: size, borderRadius: size / 2, left: -size / 2 }, drift]} />;
}

/** Sparks crawling along the top of something that's just been hit. */
export function Crawl({ width, wait }: { width: number; wait: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withTiming(1, { duration: 620, easing: Easing.linear })));
  }, [t, wait]);
  return (
    <View style={styles.wire}>
      {[0, 1, 2].map((i) => (
        <Crawler key={i} i={i} t={t}>
          <Wire seed={i * 5 + 40} width={width} thick={10} heat={5} />
        </Crawler>
      ))}
    </View>
  );
}
function Crawler({ i, t, children }: { i: number; t: SharedValue<number>; children: React.ReactNode }) {
  const show = useAnimatedStyle(() => {
    const q = t.get();
    return { opacity: q > 0 && q < 1 && Math.floor(q * 8) % 3 === i ? 1 : 0 };
  });
  return <Animated.View style={[styles.wire, show]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  lit: { position: 'absolute', left: 0, overflow: 'hidden', pointerEvents: 'none' },
  wire: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' },
  puff: { position: 'absolute', top: -6, backgroundColor: color.textMuted },
});
