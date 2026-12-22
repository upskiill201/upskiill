/** Turns a prize slowly in the light, with glints that come and go. */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { useStill } from '~/lib/still';
import { color } from '~/theme/tokens';
import { Spark } from './kit';

const GLINTS = [
  { left: 0.2, top: 0.2, size: 0.2, wait: 300 },
  { left: 0.7, top: 0.34, size: 0.15, wait: 1300 },
  { left: 0.38, top: 0.56, size: 0.13, wait: 2200 },
] as const;

export function Glint({ left, top, size, wait, across }: { left: number; top: number; size: number; wait: number; across: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withRepeat(withSequence(withTiming(1, { duration: 320, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 420 }), withDelay(2100, withTiming(0, { duration: 1 }))), -1)));
  }, [t, wait]);
  const look = useAnimatedStyle(() => ({ opacity: t.get(), transform: [{ scale: 0.3 + 0.7 * t.get() }, { rotate: `${t.get() * 45}deg` }] }));
  return (
    <Animated.View style={[styles.glint, { left: left * across, top: top * across }, look]}>
      <Svg viewBox="0 0 20 20" width={size * across} height={size * across}>
        <Spark x={10} y={10} r={10} c={color.white} />
      </Svg>
    </Animated.View>
  );
}

export function Living({ size, children }: { size: number; children: ReactNode }) {
  const still = useStill();
  const t = useSharedValue(0);
  useEffect(() => {
    if (still) {
      t.set(withTiming(0));
      return;
    }
    const turn = (to: number, duration: number) => withTiming(to, { duration, easing: Easing.inOut(Easing.sin) });
    t.set(withSequence(turn(1, 1100), withRepeat(turn(-1, 2200), -1, true)));
  }, [still, t]);
  const sway = useAnimatedStyle(() => ({ transform: [{ perspective: 600 }, { rotateY: `${t.get() * 16}deg` }, { translateY: Math.abs(t.get()) * -size * 0.015 }] }));
  return (
    <View accessible={false}>
      <Animated.View style={sway}>{children}</Animated.View>
      {!still && GLINTS.map((g) => <Glint key={g.wait} {...g} across={size} />)}
    </View>
  );
}

const styles = StyleSheet.create({ glint: { position: 'absolute', pointerEvents: 'none' } });
