/** The chest at the end of a quest: asleep, hopping when it's ready, and opened. */
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { Glyph } from '~/components/Glyph';
import { ChestArt } from '~/components/prize/Honors';
import { haptic } from '~/lib/haptics';
import { color } from '~/theme/tokens';

export type ChestState = 'locked' | 'ready' | 'open';

export function Chest({ state, size = 56, label, onOpen }: { state: ChestState; size?: number; label: string; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (state !== 'ready' || reduce) {
      t.set(0);
      return;
    }
    const to = (v: number, duration: number) => withTiming(v, { duration, easing: Easing.inOut(Easing.quad) });
    t.set(withRepeat(withSequence(withDelay(900, to(1, 150)), to(0, 170), to(0.45, 110), to(0, 130)), -1));
  }, [state, reduce, t]);
  const hop = useAnimatedStyle(() => ({ transform: [{ translateY: -10 * t.get() }, { rotate: `${-7 * t.get()}deg` }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: state !== 'ready' }}
      disabled={state !== 'ready'}
      hitSlop={8}
      onPress={() => {
        haptic.press();
        onOpen();
      }}
      style={[styles.box, { width: size, height: size }]}
    >
      <Animated.View style={[state === 'locked' && styles.asleep, hop]}>
        <ChestArt state={state} size={size} />
      </Animated.View>
      {state === 'open' && (
        <View style={styles.done}>
          <Glyph name="check" size={12} strokeWidth={4.5} color={color.white} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
  asleep: { opacity: 0.45 },
  done: { position: 'absolute', right: -2, bottom: 0, width: 20, height: 20, borderRadius: 10, backgroundColor: color.correct, alignItems: 'center', justifyContent: 'center' },
});
