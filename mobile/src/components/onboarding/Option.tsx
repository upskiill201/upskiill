/** An answer in onboarding: a chunky card with its own drawing that jumps when picked. */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { color } from '~/theme/tokens';

export function JumpArt({ name, size, on }: { name: ArtName; size: number; on: boolean }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (on && !reduce) t.set(withSequence(withTiming(1, { duration: 130 }), withSpring(0, { damping: 5, stiffness: 220 })));
  }, [on, reduce, t]);
  const jump = useAnimatedStyle(() => ({ transform: [{ translateY: -8 * t.get() }, { scale: 1 + 0.18 * t.get() }, { rotate: `${-9 * t.get()}deg` }] }));
  return (
    <Animated.View style={jump}>
      <Art name={name} size={size} />
    </Animated.View>
  );
}

interface OptionProps {
  label: string;
  sub?: string;
  art?: ArtName;
  media?: ReactNode;
  on: boolean;
  /** Order on screen: each arrives a beat after the one before. */
  order: number;
  tile?: boolean;
  /** Three to a row, for short answers. */
  third?: boolean;
  badge?: string;
  onPick: () => void;
}

export const arrive = (order: number) => FadeInDown.delay(90 + order * 55).springify().damping(16).stiffness(190);

export function Option({ label, sub, art, media, on, order, tile = false, third = false, badge, onPick }: OptionProps) {
  return (
    <Animated.View entering={arrive(order)} style={tile ? (third ? styles.third : styles.half) : undefined}>
      <PressFace
        face={on ? color.selectBg : color.white}
        lip={on ? color.brand : color.border}
        border={on ? color.brand : color.border}
        radius={20}
        depth={4}
        role="radio"
        label={sub ? `${label}. ${sub}` : label}
        state={{ checked: on }}
        onPress={() => {
          haptic.select();
          onPick();
        }}
        style={tile ? [styles.tile, third && styles.small] : styles.row}
      >
        {media ?? (art && <JumpArt name={art} size={tile ? 54 : 46} on={on} />)}
        <View style={tile ? styles.tileText : styles.rowText}>
          <Txt size={17} weight="heavy" center={tile} leading={1.22} color={on ? color.brandDeep : color.ink} maxFontSizeMultiplier={1.2}>
            {label}
          </Txt>
          {sub && (
            <Txt size={13.5} center={tile} leading={1.3} color={color.textSecondary} maxFontSizeMultiplier={1.2}>
              {sub}
            </Txt>
          )}
        </View>
        {badge && (
          <View style={styles.badge}>
            <Txt size={11} weight="heavy" caps color={color.white} maxFontSizeMultiplier={1.1}>
              {badge}
            </Txt>
          </View>
        )}
      </PressFace>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  half: { width: '48.4%' },
  third: { width: '31.8%' },
  small: { minHeight: 106, gap: 6, paddingHorizontal: 4 },
  tile: { minHeight: 132, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 10, paddingVertical: 12 },
  tileText: { gap: 1 },
  row: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, paddingVertical: 9 },
  rowText: { flex: 1 },
  badge: { borderRadius: 999, backgroundColor: color.brand, paddingHorizontal: 9, paddingVertical: 4 },
});
