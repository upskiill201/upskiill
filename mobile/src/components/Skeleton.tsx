/** A grey shape breathing where something is about to be. */
import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { color } from '~/theme/tokens';

export function Skeleton({ height, width = '100%', radius = 20 }: { height: number; width?: number | `${number}%`; radius?: number }) {
  const reduce = useReducedMotion();
  const v = useSharedValue(1);
  useEffect(() => {
    if (!reduce) v.set(withRepeat(withTiming(0.5, { duration: 700 }), -1, true));
  }, [reduce, v]);
  const breathe = useAnimatedStyle(() => ({ opacity: v.get() }));
  return <Animated.View accessible={false} style={[{ height, width, borderRadius: radius, backgroundColor: color.section }, breathe]} />;
}
