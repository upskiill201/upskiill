/**
 * The bottom bar's own drawings: chunky, glossy, Teyro's (40 × 40). Each is in
 * two layers, so it can act when you land on it: the roof lifts, the arrow
 * flies in and hits, the star spins, the friends hop. `t` runs 0 to 1 once.
 * The You tab shows your face instead.
 */
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { ART } from '~/theme/art';

export type TabArtName = 'home' | 'quests' | 'leagues' | 'friends';

const shine = { fill: ART.w, opacity: 0.35 } as const;

const LAYERS: Record<TabArtName, { back: ReactNode; front: ReactNode }> = {
  home: {
    back: (
      <>
        <Rect x={8.5} y={17} width={23} height={18} rx={3.5} fill={ART.y} />
        <Rect x={8.5} y={30} width={23} height={5} rx={2.5} fill={ART.yd} opacity={0.35} />
        <Rect x={16} y={23.5} width={8} height={11.5} rx={3} fill={ART.o} />
        <Circle cx={22} cy={29.5} r={1} fill={ART.od} />
      </>
    ),
    front: (
      <>
        <Path d="M20 4.5L36 17.2c1.2 1 .5 2.8-1 2.8H5c-1.5 0-2.2-1.8-1-2.8z" fill={ART.r} stroke={ART.r} strokeWidth={2.4} strokeLinejoin="round" />
        <Path d="M20 4.5L36 17.2c1.2 1 .5 2.8-1 2.8H24z" fill={ART.rd} opacity={0.35} />
        <Ellipse cx={13} cy={11.5} rx={3.4} ry={1.4} transform="rotate(-38 13 11.5)" {...shine} />
      </>
    ),
  },
  quests: {
    back: (
      <>
        <Circle cx={20} cy={21} r={15} fill={ART.r} />
        <Circle cx={20} cy={21} r={10.5} fill={ART.w} />
        <Circle cx={20} cy={21} r={6.2} fill={ART.r} />
        <Circle cx={20} cy={21} r={2.4} fill={ART.w} />
        <Ellipse cx={12.5} cy={12.5} rx={3.6} ry={1.6} transform="rotate(-45 12.5 12.5)" {...shine} />
      </>
    ),
    front: (
      <>
        <Path d="M20 21L33 8" stroke={ART.yd} strokeWidth={2.6} strokeLinecap="round" />
        <Path d="M31.5 4.5l1 4 4 1-3.4 3.4-4.4-1.1-1.1-4.4z" fill={ART.y} stroke={ART.yd} strokeWidth={1.4} strokeLinejoin="round" />
      </>
    ),
  },
  leagues: {
    back: (
      <>
        <Path d="M20 3.5l13 4.6v10.4c0 8.6-5.6 14.2-13 18-7.4-3.8-13-9.4-13-18V8.1z" fill={ART.y} stroke={ART.yd} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M20 3.5l13 4.6v10.4c0 8.6-5.6 14.2-13 18z" fill={ART.yd} opacity={0.22} />
        <Ellipse cx={12.8} cy={11} rx={2.8} ry={1.3} transform="rotate(-30 12.8 11)" {...shine} />
      </>
    ),
    front: <Path d="M20 11.5l2.5 5.1 5.6.8-4 3.9 1 5.6L20 24.2l-5.1 2.7 1-5.6-4-3.9 5.6-.8z" fill={ART.w} stroke={ART.w} strokeWidth={1.4} strokeLinejoin="round" />,
  },
  friends: {
    back: (
      <>
        <Circle cx={27} cy={14.5} r={6} fill={ART.t} />
        <Path d="M17.5 33c0-6.4 4.3-10.6 9.5-10.6s9.5 4.2 9.5 10.6z" fill={ART.t} />
      </>
    ),
    front: (
      <>
        <Circle cx={15} cy={15.5} r={7} fill={ART.v} />
        <Path d="M3.5 35.5c0-7.4 5-12.2 11.5-12.2s11.5 4.8 11.5 12.2z" fill={ART.v} />
        <Ellipse cx={12} cy={12} rx={2.4} ry={1.2} transform="rotate(-35 12 12)" {...shine} />
      </>
    ),
  },
};

/** Where each layer is at `t`; at 1 it's exactly where it was drawn. */
function pose(name: TabArtName, front: boolean, t: number, k: number) {
  'worklet';
  const hop = (from: number, to: number, high: number) => (t <= from || t >= to ? 0 : -Math.sin(((t - from) / (to - from)) * Math.PI) * high * k);
  const flat = [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { scaleX: 1 }] as const;
  if (name === 'home') return front ? [{ translateX: 0 }, { translateY: hop(0, 0.45, 9) + hop(0.45, 0.7, 3) }, { rotate: `${Math.sin(t * Math.PI * 3) * (1 - t) * -9}deg` }, { scaleX: 1 }] : flat;
  if (name === 'quests') {
    if (front) {
      const out = interpolate(t, [0, 0.32, 1], [1, 0, 0]);
      return [{ translateX: out * 16 * k }, { translateY: -out * 16 * k }, { rotate: '0deg' }, { scaleX: 1 }];
    }
    const shake = t < 0.32 ? 0 : Math.sin((t - 0.32) * 34) * (1 - t) * 9;
    return [{ translateX: 0 }, { translateY: 0 }, { rotate: `${shake}deg` }, { scaleX: 1 }];
  }
  if (name === 'leagues') return front ? [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { scaleX: Math.cos(t * Math.PI * 4) }] : [{ translateX: 0 }, { translateY: hop(0, 0.5, 4) }, { rotate: `${Math.sin(t * Math.PI * 3) * (1 - t) * 8}deg` }, { scaleX: 1 }];
  return [{ translateX: 0 }, { translateY: front ? hop(0, 0.4, 7) + hop(0.62, 0.86, 3) : hop(0.24, 0.66, 9) }, { rotate: '0deg' }, { scaleX: 1 }];
}

export function TabArt({ name, size = 34, t }: { name: TabArtName; size?: number; t: SharedValue<number> }) {
  const k = size / 40;
  const back = useAnimatedStyle(() => ({ transform: [...pose(name, false, t.get(), k)] }));
  const front = useAnimatedStyle(() => ({ transform: [...pose(name, true, t.get(), k)] }));
  return (
    <View style={{ width: size, height: size }}>
      {(['back', 'front'] as const).map((layer) => (
        <Animated.View key={layer} style={[StyleSheet.absoluteFill, layer === 'back' ? back : front]}>
          <Svg width={size} height={size} viewBox="0 0 40 40">
            {LAYERS[name][layer]}
          </Svg>
        </Animated.View>
      ))}
    </View>
  );
}
