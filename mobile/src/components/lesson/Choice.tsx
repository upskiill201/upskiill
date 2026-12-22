import { useEffect, useRef, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeIn, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { InlineText } from '~/components/RichText';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import type { Sound } from '~/lib/sounds';
import { WILD } from '~/theme/motion';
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
export function Choice({ text, mark = 'idle', onPress, disabled, compact, mono, sound = compact ? 'leap' : 'select', children }: { text: string; mark?: Mark; onPress?: () => void; disabled?: boolean; compact?: boolean; mono?: boolean; sound?: Sound | null; children?: ReactNode }) {
  const look = LOOK[mark];
  const reduce = useReducedMotion();
  const size = useSharedValue(1);
  const push = useSharedValue(0);
  const squash = useSharedValue(0);
  const before = useRef(mark);
  useEffect(() => {
    const was = before.current;
    before.current = mark;
    if (reduce || was === mark) return;
    if (mark === 'picked') squash.set(withSequence(withTiming(1, { duration: 55 }), withSpring(0, WILD)));
    if (mark === 'right') size.set(withSequence(withTiming(0.94, { duration: 60 }), withTiming(compact ? 1.2 : 1.08, { duration: 100 }), withSpring(1, WILD)));
    if (mark === 'wrong') push.set(withSequence(withTiming(-13, { duration: 40 }), withTiming(12, { duration: 50 }), withTiming(-9, { duration: 50 }), withTiming(6, { duration: 50 }), withTiming(-3, { duration: 45 }), withTiming(0, { duration: 50 })));
  }, [mark, compact, reduce, size, push, squash]);
  const react = useAnimatedStyle(() => ({ transform: [{ translateX: push.get() }, { scaleX: size.get() + squash.get() * 0.035 }, { scaleY: size.get() - squash.get() * 0.09 }, { rotate: `${push.get() * 0.12}deg` }] }));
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
      inList
      feel="select"
      sound={sound}
      onPress={onPress}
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
    {mark === 'wrong' && <Crack compact={compact} />}
    </Animated.View>
  );
}

/** It splits where it was hit. */
function Crack({ compact }: { compact?: boolean }) {
  return (
    <Animated.View entering={FadeIn.duration(60)} style={styles.crack}>
      <Svg width="100%" height="100%" viewBox="0 0 200 60" preserveAspectRatio="none">
        <Path d={compact ? 'M120 0L104 20L124 32L100 60' : 'M150 0L138 17L156 27L136 41L148 60M138 17L118 24L108 38M156 27L176 33L182 48'} stroke={color.wrong} strokeWidth={2.4} strokeOpacity={0.55} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // A long tile wraps inside the screen instead of running off it.
  fit: { maxWidth: '100%' },
  face: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  crack: { ...StyleSheet.absoluteFill, bottom: 4, pointerEvents: 'none' },
  compact: { minHeight: 46, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  text: { flexShrink: 1 },
});
