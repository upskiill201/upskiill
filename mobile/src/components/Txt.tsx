import { Platform, StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';
import { color as tokens, font } from '~/theme/tokens';

type Weight = 'medium' | 'semibold' | 'bold' | 'heavy' | 'display' | 'mono';

export interface TxtProps extends TextProps {
  size?: number;
  weight?: Weight;
  color?: string;
  center?: boolean;
  caps?: boolean;
  leading?: number;
}

/** Android adds room above and below letters that iPhones don't, which pushes words off centre. */
export const snug = StyleSheet.create({ text: Platform.OS === 'android' ? { includeFontPadding: false } : {} }).text;

/** All text in the app. Follows the learner's own text size, up to 1.4×. */
export function Txt({ size = 16, weight = 'semibold', color = tokens.ink, center, caps, leading = 1.4, style, ...rest }: TxtProps) {
  const own: TextStyle = {
    fontFamily: font[weight],
    fontSize: size,
    lineHeight: Math.round(size * leading),
    color,
    ...(center && { textAlign: 'center' }),
    ...(caps && { textTransform: 'uppercase', letterSpacing: size * 0.07 }),
  };
  return <Text maxFontSizeMultiplier={1.4} style={[own, snug, style]} {...rest} />;
}
