/** Sparks that leave a right answer and race up into the bar. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { Art } from '~/components/Art';

/** How long until the first one lands. */
export const FLIGHT_MS = 430;
export interface Spot {
  x: number;
  y: number;
}

const LANES = [-0.9, 0.7, -0.35, 1, 0.15, -0.65, 0.45];

function Flyer({ from, to, lane, order }: { from: Spot; to: Spot; lane: number; order: number }) {
  const t = useSharedValue(0);
  const size = 20 + (order % 3) * 6;
  useEffect(() => {
    t.set(withDelay(order * 38, withTiming(1, { duration: FLIGHT_MS + (order % 2) * 40, easing: Easing.inOut(Easing.quad) })));
  }, [t, order]);
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    const out = Math.sin(p * Math.PI);
    return {
      opacity: p === 0 ? 0 : p > 0.92 ? (1 - p) * 12 : 1,
      transform: [{ translateX: from.x + (to.x - from.x) * p + lane * 120 * out - size / 2 }, { translateY: from.y + (to.y - from.y) * p * p - size / 2 }, { scale: 0.5 + out * 0.8 }, { rotate: `${lane * 200 * p}deg` }],
    };
  });
  return (
    <Animated.View style={[styles.one, fly]}>
      <Art name="xp" size={size} />
    </Animated.View>
  );
}

export function Flights({ from, to, count }: { from: Spot; to: Spot; count: number }) {
  return (
    <View style={styles.sky} accessible={false} importantForAccessibility="no-hide-descendants">
      {LANES.slice(0, count).map((lane, i) => (
        <Flyer key={lane} from={from} to={to} lane={lane} order={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sky: { ...StyleSheet.absoluteFill, pointerEvents: 'none', zIndex: 5 },
  one: { position: 'absolute', left: 0, top: 0 },
});
