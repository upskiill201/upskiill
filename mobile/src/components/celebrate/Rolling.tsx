/** The streak's number: an odometer. Each digit rolls to its new value, the way a car turns a thousand. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import type { Stuff } from '~/components/prize/kit';
import { Chunky } from './Glory';

export const ROLL_MS = 520;

function Digit({ from, to, size, s, order }: { from: string; to: string; size: number; s: Stuff; order: number }) {
  const reduce = useReducedMotion();
  const same = from === to || reduce;
  const t = useSharedValue(same ? 1 : 0);
  const tall = size * 1.32;
  useEffect(() => {
    if (!same) t.set(withDelay(order * 90, withSequence(withTiming(1.12, { duration: ROLL_MS * 0.75, easing: Easing.inOut(Easing.cubic) }), withTiming(1, { duration: ROLL_MS * 0.25, easing: Easing.out(Easing.quad) }))));
  }, [same, t, order]);
  const roll = useAnimatedStyle(() => ({ transform: [{ translateY: (t.get() - 1) * tall }] }));
  return (
    <View style={[styles.window, { height: tall }]}>
      <Animated.View style={roll}>
        <View style={[styles.one, { height: tall }]}>
          <Chunky size={size} s={s}>
            {to}
          </Chunky>
        </View>
        {!same && (
          <View style={[styles.one, { height: tall }]}>
            <Chunky size={size} s={s}>
              {from}
            </Chunky>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

/** Mount it when it should start rolling. */
export function Rolling({ from, to, size, s }: { from: number; to: number; size: number; s: Stuff }) {
  const now = String(to);
  const before = String(Math.max(0, from)).padStart(now.length, ' ');
  return (
    <View style={styles.row} accessible accessibilityLabel={now}>
      {[...now].map((d, i) => (
        <Digit key={`${now.length - i}`} from={before[i]} to={d} size={size} s={s} order={now.length - 1 - i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
  window: { overflow: 'hidden', marginHorizontal: -3 },
  one: { alignItems: 'center', justifyContent: 'center' },
});
