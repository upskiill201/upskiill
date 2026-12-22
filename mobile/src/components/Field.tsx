import { forwardRef, useState, type ComponentRef } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { Tap } from '~/components/Tap';
import { color, font } from '~/theme/tokens';
import { Glyph } from './Glyph';
import { snug } from './Txt';

export interface FieldProps extends TextInputProps {
  label: string;
  secret?: boolean;
  big?: boolean;
}

/** A text box that lights up while it's being typed in. */
export const Field = forwardRef<ComponentRef<typeof TextInput>, FieldProps>(function Field({ label, secret, big, style, ...rest }, ref) {
  const [on, setOn] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <View>
      <TextInput
        ref={ref}
        placeholder={label}
        accessibilityLabel={label}
        placeholderTextColor={color.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={secret && !show}
        maxFontSizeMultiplier={1.3}
        {...rest}
        onFocus={(e) => {
          setOn(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setOn(false);
          rest.onBlur?.(e);
        }}
        style={[styles.input, snug, on && styles.on, secret && styles.secret, big && styles.big, style]}
      />
      {secret && (
        <Tap accessibilityRole="button" accessibilityLabel={show ? 'Hide password' : 'Show password'} onPress={() => setShow((s) => !s)} style={styles.eye}>
          <Glyph name={show ? 'eyeOff' : 'eye'} size={24} strokeWidth={2.4} color={color.textSecondary} />
        </Tap>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  input: { minHeight: 58, borderWidth: 2, borderColor: color.border, borderRadius: 18, backgroundColor: color.section, paddingHorizontal: 18, fontFamily: font.bold, fontSize: 17, color: color.ink },
  on: { borderColor: color.brand, backgroundColor: color.white },
  secret: { paddingRight: 56 },
  big: { textAlign: 'center', fontSize: 30, letterSpacing: 10, minHeight: 68 },
  eye: { position: 'absolute', right: 5, top: 5, width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
