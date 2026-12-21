import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { haptic } from '~/lib/haptics';
import { playTap } from '~/lib/sounds';
import { color, radius, shade } from '~/theme/tokens';
import { PressFace } from './PressFace';
import { Txt } from './Txt';

export function Button({
  label,
  onPress,
  tone = color.brand,
  kind = 'solid',
  busy = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  tone?: string;
  /** `inverted` is a white button on a coloured card; `quiet` has an outline; `plain` is just the words, for the way out of a big moment. */
  kind?: 'solid' | 'inverted' | 'quiet' | 'plain';
  busy?: boolean;
  disabled?: boolean;
}) {
  const off = disabled || busy;
  const press = () => {
    haptic.press();
    onPress();
    playTap();
  };
  if (kind === 'plain')
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={off} onPress={press} style={({ pressed }) => [styles.plain, pressed && styles.pressed]}>
        <Txt size={17} weight="heavy" center color={color.white}>
          {label}
        </Txt>
      </Pressable>
    );
  const face = disabled ? color.border : kind === 'solid' ? tone : color.white;
  const ink = disabled ? color.textMuted : kind === 'solid' ? color.white : tone;
  const lip = disabled ? color.borderStrong : kind === 'solid' ? shade(tone) : kind === 'inverted' ? shade(color.white, 85) : color.border;
  return (
    <PressFace
      face={face}
      lip={lip}
      radius={radius.input}
      border={kind === 'quiet' && !disabled ? color.border : undefined}
      disabled={off}
      state={{ busy }}
      label={label}
      onPress={press}
      style={styles.face}
    >
      {busy ? <ActivityIndicator color={ink} /> : <View><Txt size={16} weight="heavy" caps center color={ink}>{label}</Txt></View>}
    </PressFace>
  );
}

const styles = StyleSheet.create({
  plain: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  face: { minHeight: 52, paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
});
