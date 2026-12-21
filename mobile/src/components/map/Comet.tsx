/**
 * The light that walks the road when a lesson is finished: it lifts off the
 * lesson just done and arcs down onto the next one, a bright head with a tail
 * of fading sparks, and the next lesson breaks open where it lands.
 */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';
import { play } from '~/lib/sounds';
import { color, tint } from '~/theme/tokens';

type Pt = { x: number; y: number };

/** Where the light is at p (0–1): a curve bowed out to the side, so it flies rather than slides. */
function at(p: number, a: Pt, b: Pt) {
  'worklet';
  const cx = (a.x + b.x) / 2 + (a.x <= b.x ? -1 : 1) * 70;
  const cy = Math.min(a.y, b.y) + Math.abs(b.y - a.y) * 0.25 - 30;
  const q = 1 - p;
  return { x: q * q * a.x + 2 * q * p * cx + p * p * b.x, y: q * q * a.y + 2 * q * p * cy + p * p * b.y };
}

function Dot({ t, lag, size, from, to, ink }: { t: SharedValue<number>; lag: number; size: number; from: Pt; to: Pt; ink: string }) {
  const look = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, t.get() - lag));
    const { x, y } = at(p, from, to);
    const live = t.get() > lag && t.get() < 1 + lag;
    return { opacity: live ? 1 - lag * 4 : 0, transform: [{ translateX: x - size / 2 }, { translateY: y - size / 2 }, { scale: 0.8 + Math.sin(p * Math.PI) * 0.6 }] };
  });
  return <Animated.View style={[styles.dot, { width: size, height: size, borderRadius: size / 2, backgroundColor: ink }, look]} />;
}

export function Comet({ from, to, delay, duration = 620 }: { from: Pt; to: Pt; delay: number; duration?: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(delay, withTiming(1.25, { duration: duration * 1.25, easing: Easing.inOut(Easing.cubic) })));
    const s = setTimeout(() => play('fly'), delay);
    return () => clearTimeout(s);
  }, [delay, duration, t]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {[0.2, 0.15, 0.1, 0.05].map((lag, i) => (
        <Dot key={lag} t={t} lag={lag} size={8 + i * 3} from={from} to={to} ink={tint(color.gold, 40 + i * 10)} />
      ))}
      <Dot t={t} lag={0} size={26} from={from} to={to} ink={tint(color.gold, 70)} />
      <Dot t={t} lag={0} size={14} from={from} to={to} ink={color.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  dot: { position: 'absolute', left: 0, top: 0, shadowColor: color.gold, shadowOpacity: 0.9, shadowRadius: 10, shadowOffset: { width: 0, height: 0 } },
});
