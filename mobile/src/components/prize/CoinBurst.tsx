/** Coins thrown out of a chest: up, over, and gone. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { Coin } from './Everyday';

/** How far across each one flies, how high, how big, and when. */
export type FlightPlan = readonly [across: number, up: number, size: number, wait: number];
const FLIGHTS: FlightPlan[] = [
  [-150, 190, 40, 0],
  [-92, 250, 34, 60],
  [-40, 220, 46, 20],
  [26, 270, 36, 90],
  [78, 215, 44, 40],
  [140, 235, 34, 10],
  [-120, 130, 30, 120],
  [112, 140, 32, 130],
];

function Flight({ across, up, size, wait }: { across: number; up: number; size: number; wait: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withTiming(1, { duration: 1250, easing: Easing.out(Easing.quad) })));
  }, [t, wait]);
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    return {
      opacity: p === 0 ? 0 : p > 0.75 ? (1 - p) * 4 : 1,
      transform: [{ translateX: across * p }, { translateY: -up * 4 * p * (1 - p) + 150 * p * p }, { rotateY: `${p * 720}deg` }, { scale: 0.5 + Math.min(0.5, p * 2) }],
    };
  });
  return (
    <Animated.View style={[styles.coin, { marginLeft: -size / 2 }, fly]}>
      <Coin size={size} />
    </Animated.View>
  );
}

export function CoinBurst({ flights = FLIGHTS, wait: after = 0 }: { flights?: FlightPlan[]; wait?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <View style={styles.from} accessible={false}>
      {flights.map(([across, up, size, wait]) => (
        <Flight key={across} across={across} up={up} size={size} wait={after + wait} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  from: { position: 'absolute', left: '50%', top: '34%', pointerEvents: 'none' },
  coin: { position: 'absolute' },
});
