/** The tap on Start floods the screen with the lesson's colour, from under the finger. The lesson opens beneath it. */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeOut, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { at, useClock } from '~/components/celebrate/parts';
import { dive } from '~/lib/moments';
import { useSignal } from '~/lib/signal';
import { color } from '~/theme/tokens';

const FULL_MS = 290;
/** Long enough for the lesson to be there when the colour lifts. */
const HOLD_MS = 230;

function Flood({ x, y, go }: { x: number; y: number; go: () => void }) {
  const { width: w, height: h } = useWindowDimensions();
  const t = useClock(FULL_MS);
  useEffect(() => {
    const open = setTimeout(go, FULL_MS);
    const lift = setTimeout(() => dive.set(null), FULL_MS + HOLD_MS);
    return () => {
      clearTimeout(open);
      clearTimeout(lift);
    };
  }, [go]);
  const size = Math.hypot(w, h) * 2;
  const spot = { width: size, height: size, borderRadius: size / 2, left: x - size / 2, top: y - size / 2 };
  const ahead = useAnimatedStyle(() => ({ transform: [{ scale: 0.02 + 0.98 * at(t.get(), 0, 220) ** 2 }] }));
  const behind = useAnimatedStyle(() => ({ transform: [{ scale: 0.01 + 0.99 * at(t.get(), 60, 225) ** 2 }] }));
  return (
    <Animated.View exiting={FadeOut.duration(120)} style={styles.all} accessible={false} importantForAccessibility="no-hide-descendants">
      <Animated.View style={[styles.spot, spot, styles.gold, ahead]} />
      <Animated.View style={[styles.spot, spot, styles.brand, behind]} />
    </Animated.View>
  );
}

/** Lives over the whole app. */
export function DiveHost() {
  const now = useSignal(dive);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!now || !reduce) return;
    now.go();
    dive.set(null);
  }, [now, reduce]);
  return <View style={styles.host}>{now && !reduce && <Flood {...now} />}</View>;
}

const styles = StyleSheet.create({
  host: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  all: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  spot: { position: 'absolute' },
  gold: { backgroundColor: color.gold },
  brand: { backgroundColor: color.brand },
});
