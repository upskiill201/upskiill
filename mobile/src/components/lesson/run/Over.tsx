/** A stage that floods the lesson from a point, and lifts away to show it again. */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, SlideOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { dusk } from '~/theme/tokens';

export function Over({ tone, from, children }: { tone: string; /** Where the colour starts, as parts of the screen. Left out, it's simply there. */ from?: { x: number; y: number }; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const flood = from !== undefined && !reduce;
  const t = useSharedValue(flood ? 0 : 1);
  useEffect(() => {
    if (flood) t.set(withTiming(1, { duration: 340, easing: Easing.inOut(Easing.quad) }));
  }, [flood, t]);
  const size = Math.hypot(width, height) * 2;
  const grow = useAnimatedStyle(() => ({ transform: [{ scale: t.get() }] }));
  return (
    <Animated.View exiting={reduce ? FadeOut.duration(150) : SlideOutUp.duration(320).easing(Easing.in(Easing.quad))} style={styles.all} accessibilityViewIsModal>
      <StatusBar style="light" />
      {flood && <Animated.View style={[styles.flood, { width: size, height: size, borderRadius: size / 2, left: from.x * width - size / 2, top: from.y * height - size / 2, backgroundColor: dusk(tone) }, grow]} />}
      <Animated.View entering={flood ? FadeIn.delay(200).duration(200) : undefined} style={styles.fill}>
        {children}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, zIndex: 20, overflow: 'hidden' },
  flood: { position: 'absolute' },
  fill: { flex: 1 },
});
