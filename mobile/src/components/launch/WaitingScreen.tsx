/**
 * What a learner sees while the app gets their account ready, just after
 * onboarding or signing in (founder, 2026-12-21): the homepage sky with
 * drifting clouds, Tey reading in a white window, and a line worth reading
 * that changes every few seconds.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, FadeIn, FadeInDown, FadeOut, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { color, font, tint } from '~/theme/tokens';

/** Tey's voice: short, true, and worth the second it takes to read. */
export const WAIT_LINES = [
  'Five minutes today\nbeats an hour someday.',
  'Every expert you admire\nstarted as a beginner.',
  'Small lessons, every day.\nThat is how skills grow.',
  'Showing up is the hard part.\nYou just did it.',
  'Mistakes are how\nyour brain learns.',
  'One lesson today\nis one step closer.',
  'Curious people go far.\nYou are one of them.',
  'A little each day\nadds up to a lot.',
  'Your future self\nis already cheering for you.',
  'You do not need more time.\nYou need a little, often.',
];
const EVERY_MS = 3400;

function Cloud({ top, width, from, ms, faint }: { top: number; width: number; from: number; ms: number; faint?: boolean }) {
  const { width: W } = useWindowDimensions();
  const reduce = useReducedMotion();
  const x = useSharedValue(from * W);
  useEffect(() => {
    if (reduce) return;
    const left = (from * W + width) / (W + width);
    x.set(
      withSequence(
        withTiming(-width, { duration: ms * left, easing: Easing.linear }),
        withRepeat(withSequence(withTiming(W, { duration: 0 }), withTiming(-width, { duration: ms, easing: Easing.linear })), -1),
      ),
    );
  }, [reduce, x, W, width, from, ms]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  return (
    <Animated.View style={[styles.cloud, { top, opacity: faint ? 0.6 : 0.95 }, move]}>
      <Svg width={width} height={width * 0.4} viewBox="0 0 200 80">
        <Path d="M30 78a28 28 0 010-56 36 36 0 0168-6 30 30 0 0150 16 26 26 0 0122 46z" fill={tint(color.brand, 6)} />
      </Svg>
    </Animated.View>
  );
}

function Window({ size }: { size: number }) {
  const reduce = useReducedMotion();
  const float = useSharedValue(0);
  useEffect(() => {
    if (!reduce) float.set(withRepeat(withSequence(withTiming(-8, { duration: 1700, easing: Easing.inOut(Easing.sin) }), withTiming(0, { duration: 1700, easing: Easing.inOut(Easing.sin) })), -1));
  }, [reduce, float]);
  const bob = useAnimatedStyle(() => ({ transform: [{ translateY: float.get() }] }));
  return (
    <Animated.View style={[styles.halo, { width: size + 28, height: size + 28, borderRadius: (size + 28) / 2 }, bob]}>
      <View style={[styles.window, { width: size, height: size, borderRadius: size / 2 }]}>
        <Tey act="read" size={size * 0.66} />
      </View>
    </Animated.View>
  );
}

function Lines() {
  const [i, setI] = useState(() => Math.floor(Math.random() * WAIT_LINES.length));
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WAIT_LINES.length), EVERY_MS);
    return () => clearInterval(t);
  }, []);
  return (
    <View style={styles.lineBox}>
      <Animated.View key={i} entering={FadeInDown.duration(380).delay(120)} exiting={FadeOutUp.duration(240)} style={styles.lineSlot}>
        <Txt size={23} center leading={1.28} style={styles.line}>
          {WAIT_LINES[i]}
        </Txt>
      </Animated.View>
    </View>
  );
}

function Progress() {
  const reduce = useReducedMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    if (!reduce) x.set(withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.quad) }), -1));
  }, [reduce, x]);
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: -80 + x.get() * 240 }] }));
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, slide]} />
    </View>
  );
}

export function WaitingScreen() {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width * 0.66, 290);
  return (
    <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(320)} style={styles.screen} accessibilityLabel="Getting your lessons ready">
      <Svg style={StyleSheet.absoluteFill} width={width} height={height}>
        <Defs>
          <LinearGradient id="wait-sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={tint(color.brand, 50)} />
            <Stop offset="0.6" stopColor={tint(color.brand, 24)} />
            <Stop offset="1" stopColor={tint(color.brand, 12)} />
          </LinearGradient>
        </Defs>
        <Rect width={width} height={height} fill="url(#wait-sky)" />
      </Svg>
      <Cloud top={height * 0.09} width={170} from={0.55} ms={52_000} />
      <Cloud top={height * 0.2} width={120} from={-0.1} ms={64_000} faint />
      <Cloud top={height * 0.84} width={150} from={0.75} ms={58_000} faint />
      <View style={styles.body}>
        <Window size={size} />
        <Txt size={13} weight="heavy" caps color={color.brandDeep} center style={styles.kicker}>
          Getting your lessons ready
        </Txt>
        <Lines />
      </View>
      <View style={styles.foot}>
        <Progress />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 10, backgroundColor: color.band },
  cloud: { position: 'absolute', left: 0 },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  halo: { alignItems: 'center', justifyContent: 'center', backgroundColor: color.gloss },
  window: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: color.white },
  kicker: { marginTop: 40 },
  lineBox: { marginTop: 12, minHeight: 96, justifyContent: 'flex-start', alignSelf: 'stretch' },
  lineSlot: { position: 'absolute', top: 0, left: 0, right: 0 },
  line: { fontFamily: font.display, color: color.ink },
  foot: { position: 'absolute', left: 0, right: 0, bottom: 64, alignItems: 'center' },
  track: { width: 160, height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: color.onColorSoft },
  fill: { width: 80, height: 8, borderRadius: 4, backgroundColor: color.brand },
});
