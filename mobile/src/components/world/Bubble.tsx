/** What Tey says, arriving word by word. */
import { memo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { Txt } from '~/components/Txt';
import { lively } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';

export const Bubble = memo(function Bubble({ line }: { line: string }) {
  const reduce = useReducedMotion();
  return (
    <Animated.View key={line} entering={reduce ? FadeIn : lively(ZoomIn)} exiting={FadeOut.duration(90)} style={styles.bubble} accessible accessibilityLabel={line} accessibilityLiveRegion="polite">
      <View style={styles.tail} />
      <View style={styles.words}>
        {line.split(' ').map((w, i) => (
          <Animated.View key={i} entering={reduce ? undefined : FadeIn.delay(120 + i * 38).duration(130)}>
            <Txt size={19} weight="display" leading={1.22} maxFontSizeMultiplier={1.15}>
              {w}{' '}
            </Txt>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  bubble: { transformOrigin: 'left bottom', backgroundColor: color.white, borderRadius: 22, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10, ...shadow(color.ink, 0.16, 14, 6) },
  tail: { position: 'absolute', left: 18, bottom: -7, width: 20, height: 20, borderRadius: 4, backgroundColor: color.white, transform: Platform.OS === 'android' ? [{ rotate: '45deg' }] : [{ rotate: '45deg' }, { skewX: '12deg' }] },
  words: { flexDirection: 'row', flexWrap: 'wrap' },
});
