/**
 * The land of Tey's world, drawn 390 wide and scaled to the screen. Day and
 * night versions sit on top of each other and cross-fade with the sky.
 */
import { memo, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import { WORLD } from '~/theme/sky';
import { PropAt } from '../Scenery';

export const LAND_W = 390;
export const LAND_H = 320;
/** The mountain top, where the learner's goal is planted. */
export const PEAK = { x: 64, y: 94 };

const MID = [
  { kind: 'pine', x: 22, y: 204, scale: 0.5 },
  { kind: 'pine', x: 48, y: 196, scale: 0.62 },
  { kind: 'pine', x: 186, y: 200, scale: 0.46 },
  { kind: 'tree', x: 352, y: 206, scale: 0.6 },
  { kind: 'pine', x: 380, y: 200, scale: 0.6 },
  { kind: 'pine', x: 304, y: 214, scale: 0.42 },
] as const;
const NEAR = [
  { kind: 'bush', x: 14, y: 268, scale: 0.9 },
  { kind: 'flowers', x: 168, y: 256, scale: 0.8 },
  { kind: 'grass', x: 212, y: 244, scale: 0.8 },
  { kind: 'flowers', x: 372, y: 276, scale: 0.9 },
  { kind: 'rock', x: 276, y: 262, scale: 0.7 },
  { kind: 'grass', x: 40, y: 290, scale: 0.9 },
] as const;

const at = <P extends { scale: number }>(p: P) => ({ ...p, flip: false, delay: 0 });

const Version = memo(function Version({ dark, part }: { dark: boolean; part: 'far' | 'mid' | 'near' }) {
  const { ground: g, props } = WORLD[dark ? 'dark' : 'light'];
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${LAND_W} ${LAND_H}`}>
      {part === 'far' && (
        <G transform="translate(0 58) scale(1 0.8)">
          <Path fill={g.far} d="M-40 360V196L-12 150 14 130 74 52 128 138 160 116 212 178 262 128 300 168 346 112 400 176 440 150V360Z" />
          <Path fill={g.farShade} d="M74 52L128 138 160 116 212 178V360H92L104 210 84 150 94 110Z" opacity={0.75} />
          <Path fill={g.farShade} d="M346 112L400 176 440 150V360H352L360 190Z" opacity={0.75} />
          <Path fill={g.snow} d="M74 52L98 90 88 98 78 88 68 100 58 88 46 88Z" />
          <Path fill={g.snow} d="M346 112L362 131 352 138 344 131 334 137 331 129Z" />
        </G>
      )}
      {part === 'mid' && (
        <>
          <Path fill={g.midShade} d="M-40 320V206C30 166 120 168 204 194S340 214 430 172V320Z" />
          <Path fill={g.mid} d="M-40 320V218C40 180 124 180 206 206S344 226 430 186V320Z" />
          <Path fill={g.road} d="M236 262C226 240 272 234 268 211L277 212C286 238 252 244 254 262Z" />
          {MID.map((p, i) => (
            <PropAt key={i} c={props} prop={at(p)} />
          ))}
        </>
      )}
      {part === 'near' && (
        <>
          <Path fill={g.nearShade} d="M-40 320V258C60 220 180 222 262 246S372 260 430 240V320Z" />
          <Path fill={g.near} d="M-40 320V266C60 229 180 230 262 254S372 268 430 249V320Z" />
          <Path fill={g.roadEdge} d="M128 324C160 286 232 288 231 248L256 253C268 292 214 296 206 324Z" />
          <Path fill={g.road} d="M136 324C166 290 238 292 235 250L252 253C262 290 208 294 198 324Z" />
          <Ellipse cx={92} cy={284} rx={58} ry={9} fill={g.nearShade} opacity={0.5} />
          <G>
            {NEAR.map((p, i) => (
              <PropAt key={i} c={props} prop={at(p)} />
            ))}
          </G>
        </>
      )}
    </Svg>
  );
});

function Layer({ part, night, pan, drift }: { part: 'far' | 'mid' | 'near'; night: SharedValue<number>; pan: SharedValue<number>; drift: number }) {
  // Nearer land moves further, which is all depth is.
  const move = useAnimatedStyle(() => ({ transform: [{ translateX: -pan.get() * drift }, { scale: drift > 0 ? 1.08 : 1 }] }));
  const dark = useAnimatedStyle(() => ({ opacity: night.get() }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, move]}>
      {part === 'near' && <View style={[styles.below, { backgroundColor: WORLD.light.ground.near }]} />}
      <Version dark={false} part={part} />
      <Animated.View style={[StyleSheet.absoluteFill, dark]}>
        {part === 'near' && <View style={[styles.below, { backgroundColor: WORLD.dark.ground.near }]} />}
        <Version dark part={part} />
      </Animated.View>
    </Animated.View>
  );
}

export function Hills({ dark, pan, scale }: { dark: boolean; pan: SharedValue<number>; scale: number }) {
  const night = useSharedValue(dark ? 1 : 0);
  useEffect(() => {
    night.set(withTiming(dark ? 1 : 0, { duration: 900 }));
  }, [dark, night]);
  return (
    <View pointerEvents="none" style={{ width: LAND_W * scale, height: LAND_H * scale }}>
      <Layer part="far" night={night} pan={pan} drift={6} />
      <Layer part="mid" night={night} pan={pan} drift={14} />
      <Layer part="near" night={night} pan={pan} drift={0} />
    </View>
  );
}

const styles = StyleSheet.create({
  // The hill carries on under the buttons of the welcome screen.
  below: { position: 'absolute', left: 0, right: 0, top: '99%', height: 400 },
});
