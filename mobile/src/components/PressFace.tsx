/**
 * Teyro's 3D press: a coloured face sitting on a darker lip, pushed down by
 * the finger. The movement runs on the UI thread, so it answers the touch
 * even while JavaScript is busy.
 */
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type AccessibilityState, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SWIPE_MS, touch, type Touch } from '~/lib/touch';

export interface PressFaceProps extends Touch {
  face: string;
  lip: string;
  depth?: number;
  radius: number;
  border?: string;
  onPress?: () => void;
  disabled?: boolean;
  /** One of many in a page that scrolls: a swipe that starts here stays silent. */
  inList?: boolean;
  label?: string;
  role?: 'button' | 'radio';
  state?: AccessibilityState;
  /** Sizes and lays out the face. */
  style?: StyleProp<ViewStyle>;
  /** Places the whole button. */
  containerStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function PressFace({ face, lip, depth = 4, radius, border, onPress, disabled, inList, feel = 'press', sound = 'tap', label, role = 'button', state, style, containerStyle, children }: PressFaceProps) {
  const down = useSharedValue(0);
  const moved = useAnimatedStyle(() => ({ transform: [{ translateY: down.value * depth }] }));
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={{ disabled, ...state }}
      disabled={disabled}
      onPress={onPress}
      unstable_pressDelay={inList ? SWIPE_MS : 0}
      onPressIn={() => {
        touch(feel, sound);
        down.value = withTiming(1, { duration: 50 });
      }}
      onPressOut={() => {
        down.value = withTiming(0, { duration: 110 });
      }}
      style={[{ paddingBottom: depth }, containerStyle]}
    >
      <View style={[StyleSheet.absoluteFill, { top: depth, borderRadius: radius, backgroundColor: lip }]} />
      <Animated.View style={[{ borderRadius: radius, backgroundColor: face }, border !== undefined && { borderWidth: 2, borderColor: border }, style, moved]}>{children}</Animated.View>
    </Pressable>
  );
}
