/** Press and hold to promise. It fills under the thumb, ticking faster, and drains if let go. */
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { hush, play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

const HOLD_MS = 1300;

export function HoldButton({ label, onDone }: { label: string; onDone: () => void }) {
  const t = useSharedValue(0);
  const ticks = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => ticks.current.forEach(clearTimeout);
  useEffect(() => stop, []);

  const begin = () => {
    stop();
    haptic.tap();
    play('charge');
    ticks.current = [260, 480, 680, 850, 990, 1110, 1210].map((ms) => setTimeout(haptic.select, ms));
    t.set(
      withTiming(1, { duration: HOLD_MS, easing: Easing.linear }, (done) => {
        if (done) scheduleOnRN(onDone);
      }),
    );
  };
  const end = () => {
    stop();
    hush('charge');
    cancelAnimation(t);
    t.set(withTiming(0, { duration: 260 }));
  };
  const fill = useAnimatedStyle(() => ({ width: `${t.get() * 100}%` }));
  const press = useAnimatedStyle(() => ({ transform: [{ scale: 1 - Math.min(t.get() * 5, 1) * 0.04 }] }));
  return (
    // VoiceOver can't hold, so its double tap is the promise.
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={onDone} onPressIn={begin} onPressOut={end}>
      <Animated.View style={[styles.face, press]}>
        <Animated.View style={[styles.fill, fill]} />
        <View>
          <Txt size={17} weight="heavy" caps center color={color.white} maxFontSizeMultiplier={1.2}>
            {label}
          </Txt>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  face: { minHeight: 64, borderRadius: 32, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: color.brand, paddingHorizontal: 20 },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: color.correct },
});
