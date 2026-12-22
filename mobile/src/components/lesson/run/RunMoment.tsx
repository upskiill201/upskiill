/** A run worth stopping the room for: the number slams in, the light turns, and it's gone before the next tap. */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeInDown, FadeOut, Keyframe, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { ComboRung } from '@/lib/lesson/hype';
import { Chunky, Title } from '~/components/celebrate/Glory';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { heatOf } from '~/lib/lessonRun';
import { lively, WILD } from '~/theme/motion';
import { color, dusk, tint } from '~/theme/tokens';
import { HEAT } from './heat';
import { Sky } from './Sky';

export const RUN_MOMENT_MS = 1500;
const RAYS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  const p = (b: number) => `${50 + 80 * Math.cos(b)} ${50 + 80 * Math.sin(b)}`;
  return `M50 50L${p(a - 0.11)}L${p(a + 0.11)}Z`;
}).join('');

/** Up into the bar, where the bonus goes. */
const away = new Keyframe({
  0: { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
  100: { opacity: 0, transform: [{ translateY: -260 }, { scale: 0.35 }], easing: Easing.in(Easing.quad) },
}).duration(240);

export function RunMoment({ run, rung, gain, news }: { run: number; rung: ComboRung; gain: number; /** What this rung changes. */ news?: string | null }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const heat = heatOf(run) || 1;
  const { tone, fire, core } = HEAT[heat];
  const size = Math.min(340, width * 0.86);
  const slam = useSharedValue(reduce ? 1 : 0);
  const turn = useSharedValue(reduce ? 1 : 0);
  const shake = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    slam.set(withDelay(90, withSpring(1, WILD)));
    turn.set(withTiming(1, { duration: RUN_MOMENT_MS + 300, easing: Easing.out(Easing.quad) }));
    const k = 3 + heat * 2;
    shake.set(withDelay(210, withSequence(withTiming(k, { duration: 40 }), withTiming(-k, { duration: 50 }), withTiming(k * 0.5, { duration: 50 }), withTiming(-k * 0.3, { duration: 50 }), withTiming(0, { duration: 60 }))));
  }, [reduce, slam, turn, shake, heat]);
  const number = useAnimatedStyle(() => ({ opacity: Math.min(1, slam.get() * 3), transform: [{ scale: Math.max(0.88, 3.2 - 2.2 * slam.get()) }, { rotate: `${(1 - slam.get()) * -16}deg` }] }));
  const flame = useAnimatedStyle(() => ({ transform: [{ scale: 0.3 + 0.7 * slam.get() }] }));
  const rays = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get() * 70}deg` }, { scale: 0.6 + turn.get() * 0.5 }] }));
  const quake = useAnimatedStyle(() => ({ transform: [{ translateX: shake.get() }, { translateY: shake.get() * -0.6 }] }));
  const ring = useAnimatedStyle(() => ({ opacity: 0.9 * (1 - Math.min(1, turn.get() * 1.7)), transform: [{ scale: 0.3 + Math.min(1, turn.get() * 1.7) * 2.6 }] }));
  const across = height * 1.2;
  return (
    <Animated.View entering={FadeIn.duration(90)} exiting={FadeOut.duration(260)} style={styles.all} accessible accessibilityLiveRegion="assertive" accessibilityLabel={`${run} in a row. ${rung.name}.${gain > 0 ? ` ${gain} more XP.` : ''}`}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id={`run${heat}`} gradientUnits="userSpaceOnUse" cx={width / 2} cy={height * 0.42} r={height * 0.62}>
            <Stop offset="0" stopColor={tint(tone, 72)} />
            <Stop offset="0.5" stopColor={tone} stopOpacity={0.96} />
            <Stop offset="1" stopColor={dusk(tone)} stopOpacity={0.96} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={height} fill={`url(#run${heat})`} />
      </Svg>
      <Animated.View style={[styles.rays, { width: across, height: across, left: (width - across) / 2, top: height * 0.42 - across / 2 }, rays]}>
        <Svg viewBox="0 0 100 100" width={across} height={across}>
          <Path d={RAYS} fill={color.white} fillOpacity={0.14} />
        </Svg>
      </Animated.View>
      {!reduce && <Sky run={run} w={width} h={height} fire={fire} core={core} />}
      <Animated.View exiting={away} style={[styles.middle, quake]}>
        <View style={[styles.center, { width: size, height: size }]}>
          {!reduce && <Animated.View style={[styles.ring, ring]} />}
          <Animated.View style={[StyleSheet.absoluteFill, flame]}>
            <Svg viewBox="0 0 120 120" width={size} height={size}>
              <Paint of={[fire, core]} />
              <FlameShape fire={fire} core={core} />
            </Svg>
          </Animated.View>
          <Animated.View style={[styles.number, number]}>
            <Chunky size={run > 9 ? 100 : 120}>{String(run)}</Chunky>
          </Animated.View>
        </View>
        <Animated.View entering={lively(FadeInDown.delay(200))} style={styles.words}>
          <Title size={46} tone={tone}>{`${rung.name}!`}</Title>
          <Txt size={19} weight="heavy" center color={color.white}>
            {news ?? (gain > 0 ? `${run} in a row, +${gain} XP` : `${run} in a row`)}
          </Txt>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, pointerEvents: 'none', zIndex: 10, overflow: 'hidden' },
  rays: { position: 'absolute' },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: '22%' },
  center: { alignItems: 'center', justifyContent: 'center' },
  number: { marginTop: '30%' },
  ring: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 10, borderColor: color.white },
  words: { gap: 2, marginTop: 6 },
});
