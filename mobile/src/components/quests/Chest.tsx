/** The chest at the end of a quest: asleep, hopping when it's ready, and opened. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { Glyph } from '~/components/Glyph';
import { Tap } from '~/components/Tap';
import { ChestArt } from '~/components/prize/Honors';
import { useStill } from '~/lib/still';
import { color } from '~/theme/tokens';

export type ChestState = 'locked' | 'ready' | 'open';

export function Chest({ state, size = 56, label, onOpen }: { state: ChestState; size?: number; label: string; onOpen: () => void }) {
  const still = useStill();
  const t = useSharedValue(0);
  useEffect(() => {
    if (state !== 'ready' || still) {
      t.set(0);
      return;
    }
    const to = (v: number, duration: number) => withTiming(v, { duration, easing: Easing.inOut(Easing.quad) });
    t.set(withRepeat(withSequence(withDelay(900, to(1, 150)), to(0, 170), to(0.45, 110), to(0, 130)), -1));
  }, [state, still, t]);
  const hop = useAnimatedStyle(() => ({ transform: [{ translateY: -10 * t.get() }, { rotate: `${-7 * t.get()}deg` }] }));
  return (
    <Tap
      sound={null}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: state !== 'ready' }}
      disabled={state !== 'ready'}
      hitSlop={8}
      feel="press"
      onPress={() => {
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
    </Tap>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
  asleep: { opacity: 0.45 },
  done: { position: 'absolute', right: -2, bottom: 0, width: 20, height: 20, borderRadius: 10, backgroundColor: color.correct, alignItems: 'center', justifyContent: 'center' },
});
