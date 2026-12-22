/** The speed round's fuse. Nothing is lost when it burns out: it's only there to beat. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { play } from '~/lib/sounds';
import { SPEED_MS } from '~/lib/lessonMood';
import { color } from '~/theme/tokens';

export function Fuse({ stopped }: { stopped: boolean }) {
  const t = useSharedValue(1);
  useEffect(() => {
    if (stopped) return cancelAnimation(t);
    t.set(withTiming(0, { duration: SPEED_MS, easing: Easing.linear }));
    const from = Date.now();
    // Ticks once a second, twice near the end.
    let half = 0;
    const tick = setInterval(() => {
      half += 1;
      const gone = Date.now() - from;
      if (gone >= SPEED_MS) return clearInterval(tick);
      if (half % 2 === 0 || gone > SPEED_MS * 0.7) play('ticking');
    }, 500);
    return () => clearInterval(tick);
  }, [stopped, t]);
  const left = useAnimatedStyle(() => ({ width: `${t.get() * 100}%` }));
  return (
    <View style={styles.row} accessible accessibilityLabel="Speed round">
      <Art name="hourglass" size={26} />
      <View style={styles.track}>
        <Animated.View style={[styles.left, left]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  track: { flex: 1, height: 12, borderRadius: 6, backgroundColor: color.white, overflow: 'hidden' },
  left: { height: 12, borderRadius: 6, backgroundColor: color.indigo },
});
