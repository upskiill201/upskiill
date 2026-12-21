import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { InlineText } from '~/components/RichText';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { playTap, type Sound } from '~/lib/sounds';
import { color } from '~/theme/tokens';

export type Mark = 'idle' | 'picked' | 'right' | 'wrong' | 'out';

const LOOK: Record<Mark, { face: string; edge: string; ink: string }> = {
  idle: { face: color.white, edge: color.border, ink: color.ink },
  picked: { face: color.selectBg, edge: color.brand, ink: color.brandDeep },
  right: { face: color.correctBg, edge: color.correct, ink: color.correctInk },
  wrong: { face: color.wrongBg, edge: color.wrong, ink: color.wrongInk },
  out: { face: color.section, edge: color.border, ink: color.textMuted },
};

/** One answer to tap. */
export function Choice({ text, mark = 'idle', onPress, disabled, compact, mono, sound = compact ? 'tile' : 'select', children }: { text: string; mark?: Mark; onPress?: () => void; disabled?: boolean; compact?: boolean; mono?: boolean; sound?: Sound; children?: ReactNode }) {
  const look = LOOK[mark];
  const reduce = useReducedMotion();
  const size = useSharedValue(1);
  const push = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    if (mark === 'right') size.set(withSequence(withTiming(compact ? 1.12 : 1.05, { duration: 110 }), withSpring(1, { damping: 7, stiffness: 260 })));
    if (mark === 'wrong') push.set(withSequence(withTiming(-9, { duration: 45 }), withTiming(8, { duration: 60 }), withTiming(-5, { duration: 60 }), withTiming(3, { duration: 55 }), withTiming(0, { duration: 60 })));
  }, [mark, compact, reduce, size, push]);
  const react = useAnimatedStyle(() => ({ transform: [{ translateX: push.get() }, { scale: size.get() }] }));
  return (
    <Animated.View style={[styles.fit, react]}>
    <PressFace
      face={look.face}
      lip={look.edge}
      border={look.edge}
      radius={compact ? 15 : 20}
      depth={compact ? 3 : 4}
      role="radio"
      label={text}
      state={{ checked: mark === 'picked' || mark === 'right' || mark === 'wrong' }}
      disabled={disabled || mark === 'out' || !onPress}
      onPress={() => {
        haptic.select();
        onPress?.();
        playTap(sound);
      }}
      style={compact ? styles.compact : styles.face}
    >
      {children}
      {mono ? (
        <Txt weight="mono" size={15} color={look.ink}>
          {text}
        </Txt>
      ) : (
        <View style={compact ? undefined : styles.text}>
          <InlineText text={text} weight="bold" size={compact ? 16 : 17} tone={look.ink} />
        </View>
      )}
    </PressFace>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // A long tile wraps inside the screen instead of running off it.
  fit: { maxWidth: '100%' },
  face: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  compact: { minHeight: 46, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  text: { flexShrink: 1 },
});
