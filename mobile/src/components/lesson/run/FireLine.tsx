/** From "On fire" up, the bottom of the page burns: a row of flames licking over the answer button. */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSpring, withTiming } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import type { Heat } from '~/lib/lessonRun';
import { LIVELY } from '~/theme/motion';
import { HEAT } from './heat';

function Lick({ i, x, size, heat, up }: { i: number; x: number; size: number; heat: Exclude<Heat, 0>; up: boolean }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  const rise = useSharedValue(0);
  useEffect(() => {
    rise.set(withDelay(i * 45, up ? withSpring(1, LIVELY) : withTiming(0, { duration: 260 })));
  }, [up, i, rise]);
  useEffect(() => {
    if (!reduce) t.set(withDelay(i * 70, withRepeat(withTiming(1, { duration: 340 + ((i * 53) % 190), easing: Easing.inOut(Easing.sin) }), -1, true)));
  }, [reduce, t, i]);
  const burn = useAnimatedStyle(() => ({ transform: [{ translateY: size * (1 - rise.get()) }, { scaleY: 0.86 + t.get() * 0.28 }, { rotate: `${(t.get() - 0.5) * (i % 2 ? 9 : -9)}deg` }] }));
  const { fire, core } = HEAT[heat];
  return (
    <Animated.View style={[styles.lick, { left: x - size / 2, width: size, height: size }, burn]}>
      <Svg viewBox="0 0 120 120" width={size} height={size}>
        <Paint of={[fire, core]} />
        <FlameShape fire={fire} core={core} />
      </Svg>
    </Animated.View>
  );
}

const COUNT = 7;
export function FireLine({ heat }: { heat: Heat }) {
  const { width } = useWindowDimensions();
  if (heat < 3) return null;
  const size = (width / COUNT) * (1.25 + heat * 0.16);
  return (
    <View style={[styles.line, { height: size * 0.72 }]} accessible={false} importantForAccessibility="no-hide-descendants">
      {Array.from({ length: COUNT }, (_, i) => (
        <Lick key={i} i={i} x={((i + 0.5) / COUNT) * width} size={size * (i % 2 ? 0.8 : 1)} heat={heat as Exclude<Heat, 0>} up />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { position: 'absolute', left: 0, right: 0, bottom: '100%', marginBottom: -26, overflow: 'hidden', pointerEvents: 'none', opacity: 0.92 },
  lick: { position: 'absolute', bottom: -6, transformOrigin: 'center bottom' },
});
