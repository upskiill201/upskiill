/** Three, two, one, go. Tap to skip it. */
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { Easing, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Chunky } from '~/components/celebrate/Glory';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { WILD } from '~/theme/motion';
import { color, dusk } from '~/theme/tokens';

const BEAT_MS = 520;
const SAY = ['3', '2', '1', 'Go!'];

export function Countdown({ tone, onDone }: { tone: string; onDone: () => void }) {
  const [n, setN] = useState(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const go = n === SAY.length - 1;
    play(go ? 'countGo' : 'countIn', go ? undefined : { rate: 1 + n * 0.06 });
    haptic[go ? 'success' : 'press']();
    const t = setTimeout(() => (go ? done.current() : setN(n + 1)), go ? BEAT_MS * 0.85 : BEAT_MS);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <Animated.View exiting={FadeOut.duration(160)} style={[styles.all, { backgroundColor: n % 2 ? dusk(tone) : tone }]} accessibilityViewIsModal>
      <Pressable style={styles.fill} accessibilityRole="button" accessibilityLabel="Start now" onPress={onDone}>
        <Beat key={n} go={n === SAY.length - 1}>
          {SAY[n]}
        </Beat>
      </Pressable>
    </Animated.View>
  );
}

function Beat({ children, go }: { children: string; go: boolean }) {
  const reduce = useReducedMotion();
  const s = useSharedValue(reduce ? 1 : 0);
  const ring = useSharedValue(0);
  useEffect(() => {
    s.set(withSpring(1, WILD));
    ring.set(withTiming(1, { duration: BEAT_MS, easing: Easing.out(Easing.quad) }));
  }, [s, ring]);
  const slam = useAnimatedStyle(() => ({ opacity: Math.min(1, s.get() * 3), transform: [{ scale: 2.6 - s.get() * 1.6 }, { rotate: `${(1 - s.get()) * -20}deg` }] }));
  const wave = useAnimatedStyle(() => ({ opacity: 0.7 * (1 - ring.get()), transform: [{ scale: 0.4 + ring.get() * (go ? 3.4 : 1.8) }] }));
  return (
    <>
      {!reduce && <Animated.View style={[styles.ring, wave]} />}
      <Animated.View style={slam}>
        <Chunky size={go ? 128 : 190}>{children}</Chunky>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, zIndex: 24 },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', width: 240, height: 240, borderRadius: 120, borderWidth: 12, borderColor: color.white },
});
