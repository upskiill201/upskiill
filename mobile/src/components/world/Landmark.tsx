/** Something an answer adds to the world: it drops in, squashes, settles, then sways. */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { LIVELY } from '~/theme/motion';

/** Stands with its bottom centre on (x, y). A new `id` drops in afresh. */
export function Landmark({ x, y, width, height, sway = 1.5, children }: { x: number; y: number; width: number; height: number; sway?: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  const fall = useSharedValue(reduce ? 1 : 0);
  const squash = useSharedValue(1);
  const lean = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    fall.set(withTiming(1, { duration: 300, easing: Easing.in(Easing.quad) }));
    squash.set(withDelay(290, withSequence(withTiming(0.72, { duration: 80 }), withSpring(1, LIVELY))));
    lean.set(withDelay(700, withRepeat(withSequence(withTiming(1, { duration: 1700, easing: Easing.inOut(Easing.sin) }), withTiming(-1, { duration: 1700, easing: Easing.inOut(Easing.sin) })), -1, true)));
  }, [reduce, fall, squash, lean]);
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, fall.get() * 4),
    transform: [{ translateY: (fall.get() - 1) * 150 }, { scaleX: 2 - squash.get() }, { scaleY: squash.get() }, { rotate: `${lean.get() * sway}deg` }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[styles.mark, { left: x - width / 2, top: y - height, width, height }, style]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  mark: { position: 'absolute', alignItems: 'center', justifyContent: 'flex-end', transformOrigin: 'center bottom' },
});
