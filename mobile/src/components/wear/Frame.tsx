/** The ring a learner wears around their face: one band of blended metal, dressed differently for each frame. */
import { memo, useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { Spark, starPath } from '~/components/prize/kit';
import { stopsOf } from '~/lib/cosmetics';
import { useStill } from '~/lib/still';
import { color, mix, tint } from '~/theme/tokens';

const R = 49;
const SEGMENTS = 72;
const point = (deg: number, r = R) => [60 + r * Math.sin((deg * Math.PI) / 180), 60 - r * Math.cos((deg * Math.PI) / 180)] as const;
const arc = (from: number, to: number) => `M${point(from).map((n) => n.toFixed(2)).join(' ')}A${R} ${R} 0 0 1 ${point(to).map((n) => n.toFixed(2)).join(' ')}`;

/** The site paints these as a conic gradient, which SVG lacks: many short arcs blend the same way. */
const Band = ({ stops }: { stops: string[] }) => (
  <>
    {Array.from({ length: SEGMENTS }, (_, i) => {
      const at = (i / SEGMENTS) * (stops.length - 1);
      const k = Math.floor(at);
      return <Path key={i} d={arc((i * 360) / SEGMENTS, ((i + 1.3) * 360) / SEGMENTS)} stroke={mix(stops[k], (1 - (at - k)) * 100, stops[k + 1] ?? stops[k])} strokeWidth={10} fill="none" />;
    })}
  </>
);

/** Puts a drawing on the band, its feet towards the middle. */
const On = ({ at, r = R, k = 1, children }: { at: number; r?: number; k?: number; children: ReactNode }) => {
  const [x, y] = point(at, r);
  return <G transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${at}) scale(${k})`}>{children}</G>;
};
const rim = { stroke: color.white, strokeWidth: 2, strokeLinejoin: 'round' as const };

type Ink = { a: string; b: string; c: string };
const Lick = ({ a, b }: Ink) => (
  <>
    <Path d="M0 8C-8 8 -10 1 -7 -5C-6 -2 -4 -2 -3 -4C-2 -9 1 -12 3 -15C4 -9 10 -5 9 1C9 6 5 8 0 8Z" fill={a} {...rim} />
    <Path d="M0 7C-4 7 -5 3 -3 0C-1 -1 0 -4 1 -6C3 -2 5 0 4 3C4 6 2 7 0 7Z" fill={b} />
  </>
);
const Shard = ({ a, b }: Ink) => (
  <>
    <Path d="M0 -15L7 -3L4 8H-4L-7 -3Z" fill={a} {...rim} />
    <Path d="M0 -15L0 8H-4L-7 -3Z" fill={b} opacity={0.8} />
  </>
);
const Star = ({ a, b }: Ink) => (
  <>
    <Path d={starPath(0, 0, 11, 0.52)} fill={a} {...rim} strokeWidth={2.6} />
    <Path d="M0 -8L2.6 -2.8L0 0L-2.6 -2.8Z" fill={b} />
  </>
);
const Leaf = ({ a }: Ink) => <Path d="M-8 0C-5 -6 4 -7 9 -2C5 5 -4 6 -8 0Z" fill={a} {...rim} strokeWidth={1.4} />;
const Crown = ({ a, b, c }: Ink) => (
  <>
    <Path d="M-17 8L-20 -9L-9 -3L0 -15L9 -3L20 -9L17 8Z" fill={a} {...rim} strokeWidth={2.6} />
    <Path d="M-16.4 4.5H16.4L17 8H-17Z" fill={c} />
    <Circle cx="0" cy="-2" r="3" fill={b} />
    <Circle cx="-10" cy="1" r="2" fill={b} />
    <Circle cx="10" cy="1" r="2" fill={b} />
  </>
);
const Planet = ({ a, b, c }: Ink) => (
  <>
    <Circle cx="0" cy="0" r="9" fill={a} {...rim} />
    <Path d="M-8 3A9 9 0 0 0 8 3A12 8 0 0 1 -8 3Z" fill={c} opacity={0.5} />
    <Ellipse cx="0" cy="0" rx="15" ry="4" fill="none" stroke={b} strokeWidth={2.6} transform="rotate(-18)" />
    <Path d="M-8.4 -2A9 9 0 0 1 8.4 -3A13 10 0 0 0 -8.4 -2Z" fill={a} />
  </>
);
const Chip = ({ a, b }: Ink) => (
  <>
    {[-6, 0, 6].map((y) => (
      <Path key={y} d={`M-13 ${y}H13`} stroke={b} strokeWidth={2.4} strokeLinecap="round" />
    ))}
    <Rect x="-9" y="-9" width="18" height="18" rx="4" fill={a} {...rim} />
    <Rect x="-4" y="-4" width="8" height="8" rx="2" fill={b} />
  </>
);
const Pixels = ({ a, b, c }: Ink) => (
  <>
    <Path d="M-9 -9H-3V-3H3V-9H9V3H3V9H-3V3H-9Z" fill={a} {...rim} />
    <Rect x="-6" y="-3" width="4" height="4" fill={c} />
    <Rect x="2" y="-3" width="4" height="4" fill={c} />
    <Rect x="-2" y="3" width="4" height="4" fill={b} />
  </>
);
const Lamp = ({ a, b, c }: Ink) => (
  <>
    <Path d="M-8 4L-18 20H18L8 4Z" fill={b} opacity={0.45} />
    <Path d="M-9 -10H9L12 5H-12Z" fill={c} {...rim} />
    <Ellipse cx="0" cy="5" rx="11" ry="3.4" fill={a} />
  </>
);
const Clapper = ({ a, b, c }: Ink) => (
  <>
    <Rect x="-14" y="-5" width="28" height="16" rx="3" fill={b} {...rim} />
    <G transform="rotate(-12 -14 -6)">
      <Rect x="-14" y="-13" width="28" height="7" rx="2" fill={b} {...rim} strokeWidth={1.4} />
      <Path d="M-9 -13H-4L-7 -6H-12ZM1 -13H6L3 -6H-2ZM11 -13H14V-9L12.6 -6H8Z" fill={a} />
    </G>
    <Path d="M-3 -1L6 3.4L-3 7.6Z" fill={c} />
  </>
);
const Bat = ({ b }: Ink) => <Path d="M0 -5L3 -9L5 -4C10 -9 15 -8 19 -4C14 -4 13 0 12 3C9 0 6 1 4 3C3 6 1 8 0 9C-1 8 -3 6 -4 3C-6 1 -9 0 -12 3C-13 0 -14 -4 -19 -4C-15 -8 -10 -9 -5 -4L-3 -9Z" fill={b} {...rim} strokeWidth={1.6} />;
const Pumpkin = ({ a, b }: Ink) => (
  <>
    <Rect x="-2" y="-14" width="5" height="7" rx="2" fill={b} />
    <Ellipse cx="0" cy="0" rx="13" ry="10" fill={a} {...rim} />
    <Path d="M-7 -3L-4 -6L-2 -2ZM7 -3L4 -6L2 -2ZM-7 2Q0 8 7 2L4 3.4L2 2L0 4L-2 2L-4 3.4Z" fill={b} />
  </>
);

type Dress = (ink: Ink) => ReactNode;
const DRESS: Record<string, Dress> = {
  'frame-ember': (i) => [-58, -30, 0, 30, 58].map((at, n) => <On key={at} at={at} r={51} k={[0.75, 1, 1.35, 1, 0.75][n]}><Lick {...i} /></On>),
  'frame-frost': (i) => [-64, -42, -20, 0, 20, 42, 64, 180].map((at) => <On key={at} at={at} r={52} k={at === 0 ? 1.15 : at === 180 ? 0.7 : 0.8}><Shard {...i} a={tint(i.a, 45)} /></On>),
  'frame-nebula': (i) => (
    <>
      <On at={42} k={1.15}><G transform="rotate(-42)"><Planet {...i} a={i.b} b={color.white} /></G></On>
      {[-50, -22, 150, 210, 258].map((at, n) => <On key={at} at={at}><Spark x={0} y={0} r={n % 2 ? 6 : 9} /></On>)}
    </>
  ),
  'frame-circuit': (i) => [0, 90, 180, 270].map((at) => <On key={at} at={at} k={at === 0 ? 1.15 : 0.75}><Chip {...i} a={i.c} b={i.b} /></On>),
  'frame-studio': (i) => [-40, 40].map((at) => <On key={at} at={at} r={51}><Lamp {...i} a={color.white} /></On>),
  'frame-champion': (i) => (
    <>
      {[105, 125, 145, 165, 195, 215, 235, 255].map((at) => <On key={at} at={at}><G transform={at < 180 ? 'rotate(-24)' : 'rotate(204)'}><Leaf {...i} a={i.b} /></G></On>)}
      <On at={0} r={53}><Star {...i} a={i.b} b={color.white} /></On>
    </>
  ),
  'frame-legend': (i) => (
    <>
      <On at={0} r={54}><Crown {...i} c={mix(i.a, 70, color.ink)} b={color.purple} /></On>
      {[-52, 52, 140, 220].map((at) => <On key={at} at={at}><Spark x={0} y={0} r={8} /></On>)}
    </>
  ),
  'frame-supernova': (i) => (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((at) => <On key={at} at={at} r={53}><Spark x={0} y={0} r={at % 90 ? 8 : 14} c={at % 90 ? tint(i.b, 60) : color.white} /></On>)}
      <On at={0} r={54} k={0.9}><Star {...i} a={color.gold} b={color.white} /></On>
    </>
  ),
  'frame-arcade-gold': (i) => (
    <>
      <On at={0} r={52} k={1.35}><Pixels {...i} c={color.ink} b={i.a} a={color.gold} /></On>
      {[-60, 60, 130, 180, 230].map((at, n) => <On key={at} at={at}><Rect x="-4.5" y="-4.5" width="9" height="9" fill={[i.b, i.c][n % 2]} {...rim} /></On>)}
    </>
  ),
  'frame-directors-cut': (i) => (
    <>
      {[60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map((at) => <On key={at} at={at}><Rect x="-2.6" y="-2.6" width="5.2" height="5.2" rx="1.2" fill={color.white} opacity={0.9} /></On>)}
      <On at={0} r={53} k={1.1}><Clapper {...i} a={color.white} c={i.a} /></On>
    </>
  ),
  'frame-haunted': (i) => (
    <>
      <On at={0} r={53}><Pumpkin {...i} /></On>
      {[-56, 56].map((at) => <On key={at} at={at} r={52} k={0.85}><Bat {...i} /></On>)}
    </>
  ),
};

/** Sits over a face of `size` without taking room of its own. */
export const Frame = memo(function Frame({ art, size, turning }: { art: string | null | undefined; size: number; /** Lets the band turn slowly. One at a time, not in lists. */ turning?: boolean }) {
  const still = useStill();
  const t = useSharedValue(0);
  const move = Boolean(turning && !still && art);
  useEffect(() => {
    t.set(!move ? 0 : withRepeat(withTiming(360, { duration: 14_000, easing: Easing.linear }), -1));
  }, [move, t]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${t.get()}deg` }] }));
  if (!art || !DRESS[art]) return null;
  const across = size * 1.36;
  const stops = stopsOf(art);
  const ink = { a: stops[0], b: stops[1] ?? stops[0], c: stops[2] ?? stops[0] };
  return (
    <View accessible={false} style={[styles.over, { width: across, height: across, left: (size - across) / 2, top: (size - across) / 2 }]}>
      <Svg style={styles.over} viewBox="0 0 120 120" width={across} height={across}>
        <Circle cx="60" cy="62" r={R} fill="none" stroke={mix(stops[0], 46, color.ink)} strokeWidth={10} />
      </Svg>
      <Animated.View style={[styles.over, spin]}>
        <Svg viewBox="0 0 120 120" width={across} height={across}>
          <Band stops={stops} />
        </Svg>
      </Animated.View>
      {/* Wider than the band, so flames and ears that stick out aren't cut. */}
      <Svg style={[styles.over, { left: -across * 0.1, top: -across * 0.1 }]} viewBox="-12 -12 144 144" width={across * 1.2} height={across * 1.2}>
        <Path d={arc(-62, -24)} stroke={color.white} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.75} />
        {DRESS[art](ink)}
      </Svg>
    </View>
  );
});

const styles = StyleSheet.create({ over: { position: 'absolute', pointerEvents: 'none' } });
