/** The room warms up behind a good run: a glow from below, and embers rising through it. */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import type { Heat } from '~/lib/lessonRun';
import { color } from '~/theme/tokens';
import { HEAT } from './heat';

const r = seeded(77);
const ALL = Array.from({ length: 22 }, () => ({ x: r(), at: r(), size: 4 + r() * 7, sway: 8 + r() * 22, up: 0.45 + r() * 0.5, gold: r() > 0.5 }));

function Ember({ e, t, w, h, c }: { e: (typeof ALL)[number]; t: SharedValue<number>; w: number; h: number; c: string }) {
  const rise = useAnimatedStyle(() => {
    const p = (t.get() + e.at) % 1;
    return { opacity: Math.sin(p * Math.PI) * 0.75, transform: [{ translateX: Math.sin(p * 9 + e.x * 6) * e.sway }, { translateY: -h * e.up * p }, { scale: 1 - p * 0.6 }] };
  });
  return <Animated.View style={[styles.ember, { left: e.x * w, width: e.size, height: e.size, borderRadius: e.size / 2, backgroundColor: e.gold ? color.gold : c }, rise]} />;
}

export function Embers({ heat }: { heat: Heat }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const t = useSharedValue(0);
  useEffect(() => {
    if (!reduce) t.set(withRepeat(withTiming(1, { duration: 5200, easing: Easing.linear }), -1));
  }, [reduce, t]);
  if (heat < 2) return null;
  const c = HEAT[heat as 2 | 3 | 4 | 5].tone;
  return (
    <Animated.View key={heat} entering={FadeIn.duration(500)} exiting={FadeOut.duration(400)} style={styles.room}>
      <Svg width={width} height={height * 0.6} style={styles.glow}>
        <Defs>
          <LinearGradient id={`room${heat}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c} stopOpacity={0} />
            <Stop offset="1" stopColor={c} stopOpacity={0.1 + heat * 0.06} />
          </LinearGradient>
        </Defs>
        <Rect width={width} height={height * 0.6} fill={`url(#room${heat})`} />
      </Svg>
      {!reduce && ALL.slice(0, heat * 4 + 2).map((e, i) => <Ember key={i} e={e} t={t} w={width} h={height} c={c} />)}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  room: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  glow: { position: 'absolute', bottom: 0, left: 0 },
  ember: { position: 'absolute', bottom: -10 },
});
