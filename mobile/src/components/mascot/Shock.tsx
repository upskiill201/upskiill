/** What a bolt does to Tey: a jagged flash behind him, and his wiring showing through. */
import { memo, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { color, tint } from '~/theme/tokens';
import { cup, HEAD, SHAPE } from './Rig';

export const SHOCK_MS = 640;

/** A star of lightning round a point: long spikes, short ones, none the same. */
export function jagged(seed: number, x: number, y: number, inner: number, outer: number, spikes: number): string {
  const r = seeded(seed);
  return `M${Array.from({ length: spikes * 2 }, (_, i) => {
    const a = ((i + (r() - 0.5) * 0.7) / (spikes * 2)) * Math.PI * 2 - 1.4;
    const far = i % 2 ? inner * (0.88 + r() * 0.24) : inner + (outer - inner) * (0.3 + r() ** 2 * 0.95);
    return `${(x + Math.cos(a) * far).toFixed(1)} ${(y + Math.sin(a) * far).toFixed(1)}`;
  }).join('L')}Z`;
}
const FLASHES = [3, 11, 29].map((s) => jagged(s, 150, 150, 122, 205, 9));

/** His insides. Robots have bones too, apparently. */
const Bones = memo(function Bones() {
  const dark = color.ink;
  const lit = color.white;
  return (
    <>
      <Path d="M108 210Q68 206 37 189M192 210Q232 206 263 189" stroke={dark} strokeWidth={30} strokeLinecap="round" fill="none" />
      <Path d="M170 62Q174 38 192 27" stroke={dark} strokeWidth={15} strokeLinecap="round" fill="none" />
      <Path d={SHAPE} fill={dark} stroke={dark} strokeWidth={6} />
      <Rect x={107} y={254} width={38} height={17} rx={8} fill={dark} />
      <Rect x={155} y={254} width={38} height={17} rx={8} fill={dark} />
      <G stroke={lit} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <Path d="M170 60l5 -9l-5 -5l11 -5l-2 -8l12 -4" strokeWidth={4.5} />
        <Path d={HEAD} strokeWidth={5} transform="translate(15 12.5) scale(0.9)" />
        <Path d={cup(54)} strokeWidth={4} transform="translate(13.5 29) scale(0.75)" />
        <Path d={cup(246)} strokeWidth={4} transform="translate(61.5 29) scale(0.75)" />
        <Path d="M150 200V246M126 210H174M130 222H170M134 234H166" strokeWidth={6.5} />
        <Path d="M104 211L72 204L42 191M196 211L228 204L258 191" strokeWidth={8} />
        <Path d="M116 262H136M164 262H184" strokeWidth={7} />
      </G>
      <Path d="M98 104h36l-5 34h-26zM166 104h36l-5 34h-26z" fill={lit} />
      <Path d="M150 140l7 11h-14z" fill={lit} />
      <Path d="M118 160h64v15h-64z" fill={lit} />
      <Path d="M131 159v17M144 159v17M157 159v17M170 159v17" stroke={dark} strokeWidth={4} />
      {[72, 104, 196, 228].map((x) => (
        <Circle key={x} cx={x} cy={x === 72 || x === 228 ? 204 : 211} r={7} fill={lit} />
      ))}
      {[40, 260].map((x) => (
        <Circle key={x} cx={x} cy={190} r={11} fill={lit} />
      ))}
      <Circle cx={196} cy={25} r={9} fill={lit} />
    </>
  );
});

function Frame({ k, on, children }: { k: number; on: (ms: number) => boolean; children: React.ReactNode }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(SHOCK_MS, { duration: SHOCK_MS, easing: Easing.linear }));
  }, [t]);
  const show = useAnimatedStyle(() => {
    const ms = t.get();
    return { opacity: on(ms) ? 1 : 0, transform: [{ translateX: Math.sin(ms * 0.11) * 3 * k }, { scale: ms < 90 ? 0.55 + ms / 200 : 1 }] };
  });
  return (
    <Animated.View style={[styles.free, { left: -75 * k, top: -75 * k }, show]}>
      <Svg width={450 * k} height={450 * k} viewBox="-75 -75 450 450">
        {children}
      </Svg>
    </Animated.View>
  );
}

const LAST = SHOCK_MS - 110;
/** Bones for two beats, himself in between. Never quicker: a strobe is no fun. */
const bare = (ms: number) => {
  'worklet';
  return (ms > 60 && ms < 250) || (ms > 340 && ms < LAST);
};
const flash = (i: number) => (ms: number) => {
  'worklet';
  return ms < SHOCK_MS - 30 && Math.floor(ms / 95) % 3 === i;
};
const SHOWS = [flash(0), flash(1), flash(2)];

export function Shock({ k, under }: { k: number; /** The part behind him. */ under?: boolean }) {
  if (!under) {
    return (
      <Frame k={k} on={bare}>
        <Bones />
      </Frame>
    );
  }
  return FLASHES.map((d, i) => (
    <Frame key={i} k={k} on={SHOWS[i]}>
      <Path d={d} fill={color.gold} stroke={tint(color.gold, 45)} strokeWidth={7} strokeLinejoin="round" />
    </Frame>
  ));
}

const styles = StyleSheet.create({ free: { position: 'absolute', pointerEvents: 'none' } });
