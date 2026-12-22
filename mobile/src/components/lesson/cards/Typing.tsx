/** Three dots that take turns: someone is typing. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';
import { color } from '~/theme/tokens';

function Dot({ t, i, tone }: { t: SharedValue<number>; i: number; tone: string }) {
  const hop = useAnimatedStyle(() => {
    const p = (t.get() - i * 0.16 + 1) % 1;
    const up = p < 0.42 ? Math.sin((p / 0.42) * Math.PI) : 0;
    return { opacity: 0.4 + up * 0.6, transform: [{ translateY: -5 * up }] };
  });
  return <Animated.View style={[styles.dot, { backgroundColor: tone }, hop]} />;
}

export function TypingDots({ tone = color.textMuted }: { tone?: string }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (!reduce) t.set(withRepeat(withTiming(1, { duration: 1050, easing: Easing.linear }), -1));
  }, [reduce, t]);
  return (
    <View style={styles.dots}>
      {[0, 1, 2].map((i) => (
        <Dot key={i} t={t} i={i} tone={tone} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dots: { flexDirection: 'row', gap: 5, height: 22, alignItems: 'center', paddingHorizontal: 2 },
  dot: { width: 9, height: 9, borderRadius: 5 },
});
