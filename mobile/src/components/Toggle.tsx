/** Teyro's switch: the knob stretches as it slides. */
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { turn, useSetting, type Setting } from '~/lib/settings';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { Art, type ArtName } from './Art';
import { Txt } from './Txt';

const KNOB = 26;
const TRAVEL = 24;

export function SettingRow({ setting, label, art, last }: { setting: Setting; label: string; art: ArtName; last?: boolean }) {
  const on = useSetting(setting);
  const reduce = useReducedMotion();
  const v = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    v.set(reduce ? (on ? 1 : 0) : withSpring(on ? 1 : 0, { damping: 17, stiffness: 260 }));
  }, [on, reduce, v]);
  const track = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(v.get(), [0, 1], [color.borderStrong, color.correct]) }));
  const knob = useAnimatedStyle(() => ({ width: KNOB + 10 * Math.max(0, 1 - Math.abs(v.get() - 0.5) * 2), transform: [{ translateX: TRAVEL * v.get() }] }));
  const flip = () => {
    turn(setting, !on);
    // Turning sounds off is the last sound; turning them on is the first.
    play(on ? 'toggleOff' : 'toggleOn');
    haptic.select();
  };
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: on }} onPress={flip} style={[styles.row, !last && styles.rowLine]}>
      <Art name={art} size={30} />
      <Txt weight="heavy" style={styles.label}>
        {label}
      </Txt>
      <Animated.View style={[styles.track, track]}>
        <Animated.View style={[styles.knob, knob]} />
      </Animated.View>
      <View />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowLine: { borderBottomWidth: 1.5, borderBottomColor: color.border },
  label: { flex: 1 },
  track: { width: KNOB + TRAVEL + 6, height: KNOB + 6, borderRadius: KNOB, padding: 3, overflow: 'hidden' },
  knob: { height: KNOB, borderRadius: KNOB / 2, backgroundColor: color.white },
});
