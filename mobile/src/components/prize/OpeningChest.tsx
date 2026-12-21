/**
 * The chest you open yourself. It drops in and something inside keeps moving.
 * Each tap makes it leap higher and lets more light out; then it shakes, pulls
 * the light in, holds its breath, and bursts.
 */
import { useContext, useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, interpolate, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { CoinBurst, type FlightPlan } from './CoinBurst';
import { Box, ChestArt, ChestSkin, CoinHeap, Lid, LidBack, Lock } from './Honors';
import { GOLD, NIGHT, Paint, Shadow, Spark } from './kit';
import { Glint } from './Living';

/** How long it builds before it can burst, and how long it holds its breath. */
export const BUILD_MS = 1650;
const BREATH = 150;

/** How far the lid lifts, in the drawing's units. The rims overlap by 8, so light only shows past that. */
const CRACK = [0, 14, 18, 20];
const AJAR = [0, 0, 10, 11];
const GLOW = [0, 0.1, 0.32, 0.42];

const SLIPS: FlightPlan[][] = [
  [],
  [[128, 135, 36, 170]],
  [
    [-138, 150, 36, 170],
    [120, 180, 42, 210],
    [-60, 200, 32, 240],
  ],
  [],
];
const GLINTS = [
  { left: 0.5, top: 0.04, size: 0.15, wait: 500 },
  { left: 0.2, top: 0.16, size: 0.11, wait: 1250 },
  { left: 0.72, top: 0.14, size: 0.12, wait: 2000 },
];

const ease = Easing.inOut(Easing.quad);
const up = Easing.out(Easing.quad);
const down = Easing.in(Easing.quad);

const BEAMS = [-64, -38, -13, 13, 38, 64]
  .map((a, i) => {
    const at = (deg: number) => `${100 + 100 * Math.sin((deg * Math.PI) / 180)} ${100 - 100 * Math.cos((deg * Math.PI) / 180)}`;
    const half = i % 2 ? 5 : 7.5;
    return `M100 100L${at(a - half)}L${at(a + half)}Z`;
  })
  .join('');

/** One drawing on the chest's own grid, so the parts line up by themselves. */
function Part({ size, children }: { size: number; children: ReactNode }) {
  const { body, trim } = useContext(ChestSkin);
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[GOLD, body, trim, NIGHT]} />
      {children}
    </Svg>
  );
}

/** Light being pulled into the chest while it builds. */
function Pulled({ angle, wait, size }: { angle: number; wait: number; size: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withRepeat(withTiming(1, { duration: 620, easing: down }), -1)));
  }, [t, wait]);
  const look = useAnimatedStyle(() => {
    const far = size * 0.82 * (1 - t.get());
    return { opacity: Math.min(1, t.get() * 3), transform: [{ translateX: Math.cos(angle) * far }, { translateY: Math.sin(angle) * far }, { scale: 1 - t.get() * 0.6 }] };
  });
  return (
    <Animated.View style={[styles.mote, look]}>
      <Svg viewBox="0 0 20 20" width={20} height={20}>
        <Spark x={10} y={10} r={10} c={GOLD.l} />
      </Svg>
    </Animated.View>
  );
}
const ANGLES = Array.from({ length: 12 }, (_, i) => ({ angle: (i / 12) * Math.PI * 2 + (i % 3) * 0.2, wait: (i * 137) % 600 }));

export type ChestPhase = 'shut' | 'building' | 'open';

export function OpeningChest(props: { phase: ChestPhase; /** Taps so far, 0–3. */ taps: number; size?: number }) {
  const reduce = useReducedMotion();
  const { phase, taps, size = 250 } = props;
  if (reduce) return <ChestArt state={phase === 'open' ? 'open' : taps > 1 ? 'ready' : 'locked'} size={size} />;
  return <Moving {...props} size={size} />;
}

function Moving({ phase, taps, size }: { phase: ChestPhase; taps: number; size: number }) {
  const unit = size / 120;
  const y = useSharedValue(-size * 2.4);
  const turn = useSharedValue(0);
  const squash = useSharedValue(1);
  const swell = useSharedValue(1);
  const lid = useSharedValue(0);
  const light = useSharedValue(0);
  const peek = useSharedValue(0);
  const build = useSharedValue(0);
  const buzz = useSharedValue(0);
  const open = useSharedValue(0);
  const flash = useSharedValue(0);
  const heap = useSharedValue(0);
  const float = useSharedValue(0);

  // It lands, and then it won't sit still.
  useEffect(() => {
    y.set(withDelay(120, withSequence(withTiming(0, { duration: 380, easing: Easing.in(Easing.quad) }), withTiming(-size * 0.11, { duration: 130, easing: up }), withTiming(0, { duration: 130, easing: down }))));
    squash.set(withDelay(500, withSequence(withTiming(0.78, { duration: 70 }), withSpring(1, { damping: 7, stiffness: 240 }))));
    peek.set(withDelay(1500, withRepeat(withSequence(withTiming(1, { duration: 110 }), withTiming(0.2, { duration: 90 }), withTiming(0.8, { duration: 90 }), withTiming(0, { duration: 130 }), withDelay(1500, withTiming(0, { duration: 1 }))), -1)));
    const land = setTimeout(() => {
      haptic.heavy();
      play('land');
    }, 500);
    return () => clearTimeout(land);
  }, [y, squash, peek, size]);

  useEffect(() => {
    if (phase === 'open' || taps === 0) {
      if (taps === 0) {
        lid.set(withTiming(0));
        light.set(withTiming(0));
      }
      return;
    }
    const leap = size * (0.1 + taps * 0.085);
    const lean = 4 + taps * 4;
    const air = 130 + taps * 25;
    const side = taps % 2 ? 1 : -1;
    // Crouch, leap, hang, land, bounce.
    squash.set(withSequence(withTiming(0.84, { duration: 80 }), withTiming(1.1, { duration: 90 }), withTiming(1, { duration: air * 2 - 100 }), withTiming(0.8, { duration: 60 }), withSpring(1, { damping: 6, stiffness: 260 })));
    y.set(withDelay(80, withSequence(withTiming(-leap, { duration: air, easing: up }), withTiming(0, { duration: air, easing: down }), withTiming(-leap * 0.2, { duration: 90, easing: up }), withTiming(0, { duration: 90, easing: down }))));
    turn.set(withDelay(80, withSequence(withTiming(side * lean, { duration: air }), withTiming(-side * lean * 0.8, { duration: air }), withTiming(side * lean * 0.4, { duration: 100 }), withSpring(0, { damping: 6, stiffness: 220 }))));
    lid.set(withDelay(130, withSequence(withTiming(CRACK[taps], { duration: air, easing: up }), withTiming(AJAR[taps], { duration: air, easing: down }))));
    light.set(withDelay(130, withSequence(withTiming(0.35 + taps * 0.18, { duration: air }), withTiming(GLOW[taps], { duration: air * 1.6 }))));
    const land = setTimeout(() => (taps > 1 ? haptic.heavy() : haptic.press()), 80 + air * 2);
    return () => clearTimeout(land);
  }, [taps, phase, size, squash, y, turn, lid, light]);

  useEffect(() => {
    if (phase !== 'building') return;
    cancelAnimation(peek);
    peek.set(withTiming(0, { duration: 80 }));
    const from = 420;
    build.set(withDelay(from, withTiming(1, { duration: BUILD_MS - from, easing: Easing.in(Easing.quad) })));
    buzz.set(withRepeat(withTiming(1, { duration: 48, easing: Easing.linear }), -1, true));
    const sound = setTimeout(() => play('charge'), from);
    // A heartbeat that gets faster and harder.
    const beats: ReturnType<typeof setTimeout>[] = [];
    for (let at = from, gap = 210; at < BUILD_MS; at += gap, gap = Math.max(60, gap * 0.82)) beats.push(setTimeout(() => (gap > 130 ? haptic.tap() : haptic.press()), at));
    return () => {
      clearTimeout(sound);
      beats.forEach(clearTimeout);
      // If it wouldn't open after all, it settles down again.
      cancelAnimation(buzz);
      buzz.set(0);
      build.set(withTiming(0, { duration: BREATH }));
    };
  }, [phase, peek, build, buzz]);

  useEffect(() => {
    if (phase !== 'open') return;
    // One breath in: it shrinks, shuts and goes dark. Then everything at once.
    lid.set(withTiming(0, { duration: BREATH * 0.7 }));
    light.set(withSequence(withTiming(0.1, { duration: BREATH * 0.7 }), withTiming(1, { duration: 90 }), withTiming(0.55, { duration: 900 })));
    swell.set(withSequence(withTiming(0.8, { duration: BREATH, easing: up }), withSpring(1, { damping: 9, stiffness: 170, velocity: 6 })));
    squash.set(withDelay(BREATH, withSequence(withTiming(1.16, { duration: 90 }), withSpring(1, { damping: 9, stiffness: 200 }))));
    open.set(withDelay(BREATH, withSpring(1, { damping: 13, stiffness: 190 })));
    flash.set(withDelay(BREATH - 20, withTiming(1, { duration: 650, easing: up })));
    heap.set(withDelay(BREATH + 40, withSpring(1, { damping: 10, stiffness: 130 })));
    float.set(withDelay(1200, withRepeat(withTiming(1, { duration: 1500, easing: ease }), -1, true)));
    const bang = setTimeout(() => haptic.heavy(), BREATH);
    return () => clearTimeout(bang);
  }, [phase, lid, light, swell, squash, open, flash, heap, float]);

  const body = useAnimatedStyle(() => {
    const b = build.get();
    const z = (buzz.get() * 2 - 1) * b;
    const s = swell.get() * (1 + b * 0.14);
    return {
      transform: [{ translateX: z * 5 }, { translateY: y.get() }, { rotate: `${turn.get() + z * 2.4 + (peek.get() - 0.5) * Math.min(1, peek.get() * 4) * 4}deg` }, { scaleX: s * (2 - squash.get()) }, { scaleY: s * squash.get() }],
    };
  });
  const ground = useAnimatedStyle(() => {
    const high = Math.min(1, -y.get() / (size * 0.9));
    return { opacity: 1 - high * 0.75, transform: [{ scale: (1 - high * 0.45) * swell.get() }] };
  });
  // The front of the lid folds up and away; its inside rises behind it.
  const front = useAnimatedStyle(() => {
    const o = open.get();
    const lift = lid.get() + build.get() * 8 + buzz.get() * build.get() * 3 + peek.get() * 9.5;
    return { opacity: o > 0.5 ? 0 : 1, transform: [{ translateY: (-lift - o * 22) * unit }, { rotate: `${(lift > 8 ? lift - 8 : 0) * 0.28}deg` }, { scaleY: Math.max(0.02, 1 - o * 1.9) }] };
  });
  const back = useAnimatedStyle(() => {
    const o = open.get();
    return { opacity: o > 0.25 ? 1 : 0, transform: [{ scaleY: interpolate(o, [0.25, 1, 1.3], [0.1, 1, 1.14]) }] };
  });
  const coins = useAnimatedStyle(() => ({ opacity: heap.get() > 0.05 ? 1 : 0, transform: [{ translateY: (1 - heap.get()) * 34 * unit - float.get() * 1.5 }] }));
  const inside = useAnimatedStyle(() => ({ opacity: open.get() > 0.4 ? 0 : 1 }));
  const latch = useAnimatedStyle(() => ({ transform: [{ translateY: open.get() * 6 * unit }, { rotate: `${turn.get() * -0.9 + (buzz.get() * 2 - 1) * build.get() * 7}deg` }] }));

  return (
    <View accessible={false} style={{ width: size, height: size }}>
      <Dim build={build} />
      <Light light={light} build={build} size={size} />
      <Animated.View style={[styles.part, { transformOrigin: '50% 91%' }, ground]}>
        <Part size={size}>
          <Shadow rx={46} y={110} />
        </Part>
      </Animated.View>
      {/* A coin or two gets out, from behind the lid. */}
      {phase === 'shut' && taps > 0 && <CoinBurst key={taps} flights={SLIPS[taps]} />}
      <Animated.View style={[styles.part, { width: size, height: size, transformOrigin: '50% 88%' }, body]}>
        <Animated.View style={[styles.part, { transformOrigin: '50% 45%' }, back]}>
          <Part size={size}>
            <LidBack />
          </Part>
        </Animated.View>
        <Animated.View style={[styles.part, inside]}>
          <Part size={size}>
            <Rect x="20" y="32" width="80" height="28" fill={GOLD.m} />
            <Rect x="26" y="36" width="68" height="24" rx="4" fill={GOLD.hi} />
            <Rect x="36" y="40" width="48" height="20" rx="4" fill={color.white} />
          </Part>
        </Animated.View>
        <Animated.View style={[styles.part, coins]}>
          <Part size={size}>
            <CoinHeap />
          </Part>
        </Animated.View>
        <View style={styles.part}>
          <Part size={size}>
            <Box />
          </Part>
        </View>
        <Animated.View style={[styles.part, { transformOrigin: '50% 16%' }, front]}>
          <Part size={size}>
            <Lid />
          </Part>
        </Animated.View>
        <Animated.View style={[styles.part, { transformOrigin: '50% 40%' }, latch]}>
          <Part size={size}>
            <Lock />
          </Part>
        </Animated.View>
        {phase === 'open' && GLINTS.map((g) => <Glint key={g.wait} {...g} across={size} />)}
      </Animated.View>
      {phase === 'building' && (
        <View style={[styles.heart, { left: size / 2, top: size * 0.42 }]}>
          {ANGLES.map((a) => (
            <Pulled key={a.angle} {...a} size={size} />
          ))}
        </View>
      )}
      <Flash flash={flash} size={size} />
      {phase === 'open' && <CoinBurst wait={BREATH} />}
    </View>
  );
}

/** The room goes quiet around it. */
function Dim({ build }: { build: SharedValue<number> }) {
  const look = useAnimatedStyle(() => ({ opacity: build.get() * 0.5 }));
  return <Animated.View style={[styles.dim, look]} />;
}

/** A warm halo, and beams that fan out of the gap. */
function Light({ light, build, size }: { light: SharedValue<number>; build: SharedValue<number>; size: number }) {
  const across = size * 2.2;
  const halo = useAnimatedStyle(() => ({ opacity: Math.min(1, light.get() + build.get() * 0.5), transform: [{ scale: 0.7 + 0.3 * light.get() + build.get() * 0.2 }] }));
  const beams = useAnimatedStyle(() => ({ opacity: Math.max(0, light.get() - 0.12) * 0.75 + build.get() * 0.35, transform: [{ scale: 0.45 + 0.4 * light.get() + build.get() * 0.35 }] }));
  const at = { width: across, height: across, left: (size - across) / 2, top: size * 0.44 - across / 2 };
  return (
    <>
      <Animated.View style={[styles.part, at, halo]}>
        <Svg viewBox="0 0 200 200" width={across} height={across}>
          <Defs>
            <RadialGradient id="chestHalo" cx="0.5" cy="0.5" r="0.5">
              <Stop offset="0.15" stopColor={GOLD.m} stopOpacity={0.85} />
              <Stop offset="1" stopColor={GOLD.m} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx="100" cy="100" r="100" fill="url(#chestHalo)" />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.part, at, beams]}>
        <Svg viewBox="0 0 200 200" width={across} height={across}>
          <Defs>
            <RadialGradient id="chestBeam" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="100">
              <Stop offset="0.2" stopColor={GOLD.hi} stopOpacity={1} />
              <Stop offset="1" stopColor={GOLD.hi} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Path d={BEAMS} fill="url(#chestBeam)" />
        </Svg>
      </Animated.View>
    </>
  );
}

/** The burst itself: one soft flash and a ring. Once, never a flicker. */
function Flash({ flash, size }: { flash: SharedValue<number>; size: number }) {
  const at = { left: 0, top: -size * 0.08 };
  const glow = useAnimatedStyle(() => {
    const t = flash.get();
    return { opacity: t === 0 ? 0 : (1 - t) * 0.95, transform: [{ scale: 0.3 + t * 2 }] };
  });
  const ring = useAnimatedStyle(() => {
    const t = flash.get();
    return { opacity: t === 0 ? 0 : (1 - t) * 0.8, borderWidth: 2 + (1 - t) * 16, transform: [{ scale: 0.25 + t * 2.1 }] };
  });
  return (
    <>
      <Animated.View style={[styles.part, at, glow]}>
        <Svg viewBox="0 0 100 100" width={size} height={size}>
          <Defs>
            <RadialGradient id="chestFlash" cx="0.5" cy="0.5" r="0.5">
              <Stop offset="0.3" stopColor={color.white} stopOpacity={1} />
              <Stop offset="1" stopColor={GOLD.hi} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx="50" cy="50" r="50" fill="url(#chestFlash)" />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.part, at, { width: size, height: size, borderRadius: size / 2, borderColor: color.white }, ring]} />
    </>
  );
}

const styles = StyleSheet.create({
  part: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' },
  dim: { position: 'absolute', left: -600, right: -600, top: -1200, bottom: -1200, backgroundColor: color.ink, pointerEvents: 'none' },
  heart: { position: 'absolute', pointerEvents: 'none' },
  mote: { position: 'absolute', left: -10, top: -10 },
});
