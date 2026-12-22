/** A chunky progress bar that grows to where it belongs, with its count inside. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { CALM } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { Txt } from './Txt';

const part = (n: number) => Math.max(0, Math.min(1, n));

export function Bar({ value, from = 0, tone, label, height = 20, delay = 150, back = color.border }: { /** 0–1 */ value: number; /** Where it starts growing from. */ from?: number; tone: string; label?: string; height?: number; delay?: number; back?: string }) {
  const reduce = useReducedMotion();
  const v = useSharedValue(part(reduce ? value : from));
  useEffect(() => {
    v.set(reduce ? part(value) : withDelay(delay, withSpring(part(value), CALM)));
  }, [value, reduce, delay, v]);
  const fill = useAnimatedStyle(() => ({ width: `${Math.min(1, Math.max(0, v.get())) * 100}%` }));
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: back }]}>
      <Animated.View style={[styles.fill, { borderRadius: height / 2, backgroundColor: tone }, fill]}>
        <View style={[styles.gloss, { top: height * 0.2, height: height * 0.2 }]} />
      </Animated.View>
      {label !== undefined && (
        <Txt size={12.5} weight="heavy" center leading={1.2} maxFontSizeMultiplier={1.1}>
          {label}
        </Txt>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: 'hidden', justifyContent: 'center' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, overflow: 'hidden' },
  gloss: { position: 'absolute', left: 8, right: 8, borderRadius: 4, backgroundColor: color.gloss },
});
