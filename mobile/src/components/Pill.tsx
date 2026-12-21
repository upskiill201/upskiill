/** A small 3D button for the end of a row. */
import { ActivityIndicator, StyleSheet } from 'react-native';
import { haptic } from '~/lib/haptics';
import { playTap } from '~/lib/sounds';
import { color, shade } from '~/theme/tokens';
import { Glyph, type GlyphName } from './Glyph';
import { PressFace } from './PressFace';
import { Txt } from './Txt';

export function Pill({ label, says, icon, tone = color.brand, quiet, busy, disabled, onPress }: { label: string; /** For VoiceOver, when the label alone isn't enough. */ says?: string; icon?: GlyphName; tone?: string; quiet?: boolean; busy?: boolean; disabled?: boolean; onPress: () => void }) {
  const ink = disabled ? color.textMuted : quiet ? tone : color.white;
  return (
    <PressFace
      face={disabled ? color.section : quiet ? color.white : tone}
      lip={disabled ? color.border : quiet ? color.border : shade(tone)}
      border={quiet && !disabled ? color.border : undefined}
      radius={15}
      depth={3}
      label={says ?? label}
      state={{ busy }}
      disabled={disabled || busy}
      onPress={() => {
        haptic.press();
        onPress();
        playTap();
      }}
      style={styles.face}
    >
      {busy ? (
        <ActivityIndicator size="small" color={ink} />
      ) : (
        <>
          {icon && <Glyph name={icon} size={18} color={ink} />}
          <Txt size={14.5} weight="heavy" color={ink} maxFontSizeMultiplier={1.15}>
            {label}
          </Txt>
        </>
      )}
    </PressFace>
  );
}

const styles = StyleSheet.create({ face: { minHeight: 42, minWidth: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 15 } });
