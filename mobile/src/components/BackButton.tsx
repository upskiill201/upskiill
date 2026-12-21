/** The round way out, over the top left of a page. */
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { haptic } from '~/lib/haptics';
import { playTap } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { Glyph } from './Glyph';

export function BackButton({ tone, close, onPress = () => router.back() }: { /** What it sits in, on a coloured page. */ tone?: string; close?: boolean; onPress?: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={close ? 'Close' : 'Back'}
      onPress={() => {
        haptic.tap();
        playTap('back');
        onPress();
      }}
      style={[styles.back, { top: insets.top + 6 }, tone ? { backgroundColor: tone } : styles.plain]}
    >
      <Glyph name={close ? 'close' : 'back'} size={24} color={tone ? color.white : color.ink} />
    </Pressable>
  );
}

/** Keeps words that scroll up out from under the clock and the way out. */
export function TopStrip() {
  const insets = useSafeAreaInsets();
  return <View style={[styles.strip, { height: insets.top + 56 }]} />;
}

const styles = StyleSheet.create({
  back: { position: 'absolute', left: 12, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  strip: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: color.white, borderBottomWidth: 1.5, borderBottomColor: color.section, pointerEvents: 'none' },
  plain: { borderWidth: 2, borderColor: color.border, backgroundColor: color.white },
});
