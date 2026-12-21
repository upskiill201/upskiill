/** A living sky: four times of day that melt into each other, a sun that really rises, drifting clouds. */
import { memo, useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { SKY, SUN, type SkyTime } from '~/theme/sky';
import { color, tint } from '~/theme/tokens';

const TIMES = Object.keys(SKY) as SkyTime[];

const Gradient = memo(function Gradient({ time, on, width, height }: { time: SkyTime; on: boolean; width: number; height: number }) {
  const o = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    o.set(withTiming(on ? 1 : 0, { duration: 900, easing: Easing.inOut(Easing.quad) }));
  }, [on, o]);
  const fade = useAnimatedStyle(() => ({ opacity: o.get() }));
  const [a, b, c] = SKY[time];
  return (
    <Animated.View style={[StyleSheet.absoluteFill, fade]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id={`sky-${time}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={a} />
            <Stop offset="0.4" stopColor={b} />
            <Stop offset="0.72" stopColor={c} />
          </LinearGradient>
        </Defs>
        <Rect width={width} height={height} fill={`url(#sky-${time})`} />
      </Svg>
    </Animated.View>
  );
});

const Stars = memo(function Stars({ width, height }: { width: number; height: number }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(1);
  useEffect(() => {
    if (!reduce) t.set(withRepeat(withSequence(withTiming(0.45, { duration: 1600 }), withTiming(1, { duration: 1600 })), -1));
  }, [reduce, t]);
  const twinkle = useAnimatedStyle(() => ({ opacity: t.get() }));
  const draw = (seed: number, n: number) => {
    const r = seeded(seed);
    return Array.from({ length: n }, (_, i) => <Circle key={i} cx={r() * width} cy={r() * height * 0.5} r={0.7 + r() * 1.5} fill={color.white} opacity={0.5 + r() * 0.5} />);
  };
  return (
    <>
      <Svg style={StyleSheet.absoluteFill} width={width} height={height}>
        {draw(7, 34)}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, twinkle]}>
        <Svg width={width} height={height}>{draw(23, 22)}</Svg>
      </Animated.View>
    </>
  );
});

const SUN_SIZE = 220;
function Sun({ time, width, height, rise, halo }: { time: SkyTime; width: number; height: number; rise: boolean; halo?: number }) {
  const reduce = useReducedMotion();
  // On the welcome screen it stands behind Tey and lights him up.
  const atX = halo === undefined ? SUN[time].x : 0.5;
  const atY = halo ?? SUN[time].y;
  const big = useSharedValue(halo === undefined ? 1 : 1.75);
  const x = useSharedValue(atX * width);
  const y = useSharedValue(rise && !reduce ? height * 0.95 : atY * height);
  const glow = useSharedValue(1);
  useEffect(() => {
    const move = { damping: 17, stiffness: 42, mass: 1.2 };
    x.set(withSpring(atX * width, move));
    y.set(withSpring(atY * height, move));
    big.set(withSpring(halo === undefined ? 1 : 1.75, move));
  }, [atX, atY, halo, width, height, x, y, big]);
  useEffect(() => {
    if (!reduce) glow.set(withRepeat(withTiming(1.1, { duration: 2600, easing: Easing.inOut(Easing.quad) }), -1, true));
  }, [reduce, glow]);
  const place = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() - SUN_SIZE / 2 }, { translateY: y.get() - SUN_SIZE / 2 }, { scale: glow.get() * big.get() }] }));
  const moon = time === 'night';
  const face = moon ? tint(color.violet, 14) : tint(color.gold, time === 'evening' ? 70 : 60);
  return (
    <Animated.View style={[styles.sun, place]}>
      <Svg width={SUN_SIZE} height={SUN_SIZE} viewBox="0 0 220 220">
        <Defs>
          <RadialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0.2" stopColor={face} stopOpacity={0.7} />
            <Stop offset="1" stopColor={face} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={110} cy={110} r={110} fill="url(#sun-glow)" />
        <Circle cx={110} cy={110} r={moon ? 30 : 38} fill={face} />
        {moon && (
          <>
            <Circle cx={101} cy={102} r={6} fill={tint(color.violet, 30)} />
            <Circle cx={119} cy={117} r={8} fill={tint(color.violet, 30)} />
            <Circle cx={116} cy={97} r={3.5} fill={tint(color.violet, 30)} />
          </>
        )}
      </Svg>
    </Animated.View>
  );
}

function Cloud({ y, size, seconds, from, opacity }: { y: number; size: number; seconds: number; from: number; opacity: number }) {
  const reduce = useReducedMotion();
  const { width } = useWindowDimensions();
  const span = width + size;
  const t = useSharedValue(from);
  useEffect(() => {
    if (reduce) return;
    // Finish the crossing it started, then drift across for good.
    t.set(withSequence(withTiming(1, { duration: seconds * 1000 * (1 - from), easing: Easing.linear }), withTiming(0, { duration: 0 }), withRepeat(withTiming(1, { duration: seconds * 1000, easing: Easing.linear }), -1)));
  }, [reduce, seconds, from, t]);
  const drift = useAnimatedStyle(() => ({ transform: [{ translateX: -size + t.get() * span }] }));
  return (
    <Animated.View style={[styles.cloud, { top: y, opacity }, drift]}>
      <Svg width={size} height={size * 0.46} viewBox="0 0 100 46">
        <Ellipse cx={50} cy={34} rx={48} ry={11} fill={color.white} />
        <Circle cx={36} cy={24} r={16} fill={color.white} />
        <Circle cx={58} cy={19} r={18} fill={color.white} />
        <Circle cx={75} cy={28} r={11} fill={color.white} />
      </Svg>
    </Animated.View>
  );
}

export const Sky = memo(function Sky({ time, rise = false, halo }: { time: SkyTime; rise?: boolean; halo?: number }) {
  const { width, height } = useWindowDimensions();
  const dark = time === 'night' || time === 'evening';
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {TIMES.map((t) => (
        <Gradient key={t} time={t} on={t === time} width={width} height={height} />
      ))}
      {dark && <Stars width={width} height={height} />}
      <Sun time={time} width={width} height={height} rise={rise} halo={halo} />
      <Cloud y={height * 0.25} size={120} seconds={70} from={0.12} opacity={dark ? 0.14 : 0.9} />
      <Cloud y={height * 0.2} size={84} seconds={54} from={0.66} opacity={dark ? 0.1 : 0.7} />
      <Cloud y={height * 0.37} size={150} seconds={96} from={0.4} opacity={dark ? 0.12 : 0.75} />
    </View>
  );
});

const styles = StyleSheet.create({
  sun: { position: 'absolute', width: SUN_SIZE, height: SUN_SIZE },
  cloud: { position: 'absolute', left: 0 },
});
