/**
 * Tey's world: one scene that stays on screen from the first second to the
 * last question. The camera moves between "big Tey on his hill" and "Tey
 * beside the sheet", and every answer plants something in it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { Tey, TEY_RATIO, type Act } from '~/components/Tey';
import { LIVELY } from '~/theme/motion';
import { isDark, type SkyTime } from '~/theme/sky';
import { color, tint } from '~/theme/tokens';
import { Hills, LAND_H, LAND_W, PEAK } from './Hills';
import { Landmark } from './Landmark';
import { Sky } from './Sky';

export interface Planted {
  topic?: ArtName;
  goal?: ArtName;
  level?: ArtName;
  pace?: ArtName;
}

const TEY = 210;
const AHEAD = { x: 0, y: 0 };
/** Down at the answers. */
const DOWN = { x: 0.7, y: 0.8 };
const CAMERA = { damping: 19, stiffness: 110, mass: 0.9 } as const;
const PLANT_SIZE: Partial<Record<ArtName, number>> = { seed: 46, sprout: 58, tree: 84 };
const PACE_SIZE: Partial<Record<ArtName, number>> = { pace5: 44, pace10: 52, pace20: 60, pace30: 68 };

/** Tey: drops in, breathes, hops when something good happens. */
function Hero({ act, says, aside, stage, hop, bottom, scale, intro, near, front }: { front: number; /** Grows when there's more sky to fill. */ near: SharedValue<number>; act: Act; says?: string; aside: boolean; stage: SharedValue<number>; hop: string | number; bottom: SharedValue<number>; scale: number; intro: boolean }) {
  const reduce = useReducedMotion();
  const { width } = useWindowDimensions();
  const drop = useSharedValue(intro && !reduce ? -1 : 0);
  const squash = useSharedValue(1);
  const breathe = useSharedValue(0);
  const jump = useSharedValue(0);

  useEffect(() => {
    if (reduce) return;
    if (intro) {
      drop.set(withDelay(260, withTiming(0, { duration: 380, easing: Easing.in(Easing.quad) })));
      squash.set(withDelay(630, withSequence(withTiming(0.8, { duration: 80 }), withSpring(1, LIVELY))));
    }
    breathe.set(withDelay(1200, withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.sin) }), -1, true)));
  }, [reduce, intro, drop, squash, breathe]);

  // Every answer makes his day, for a moment.
  const [happy, setHappy] = useState(false);
  useEffect(() => {
    if (hop === 0) return;
    const on = setTimeout(() => setHappy(true), 0);
    const off = setTimeout(() => setHappy(false), 1300);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
    };
  }, [hop]);

  useEffect(() => {
    if (reduce || hop === 0) return;
    jump.set(withSequence(withTiming(1, { duration: 170, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 150, easing: Easing.in(Easing.quad) })));
    squash.set(withSequence(withTiming(0.9, { duration: 60 }), withTiming(1.06, { duration: 120 }), withDelay(120, withTiming(0.86, { duration: 70 })), withSpring(1, LIVELY)));
  }, [hop, reduce, jump, squash]);

  const place = useAnimatedStyle(() => {
    const s = stage.get();
    const size = interpolate(s, [0, 1], [front, 0.62 * near.get()]);
    const x = interpolate(s, [0, 1], [width / 2, (86 + 24 * (near.get() - 0.5)) * scale]);
    const feet = bottom.get() - interpolate(s, [0, 1], [66, 36]) * scale;
    return {
      transform: [
        { translateX: x - TEY / 2 },
        { translateY: feet - TEY * TEY_RATIO + drop.get() * 620 - jump.get() * 34 - breathe.get() * 4 },
        { scaleX: size * (2 - squash.get()) },
        { scaleY: size * squash.get() },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.tey, place]}>
      <Tey size={TEY} act={happy ? 'yes' : act} says={says} look={aside ? DOWN : AHEAD} cue={hop} />
    </Animated.View>
  );
}

export interface WorldProps {
  time: SkyTime;
  act: Act;
  /** What his bubble says: he says it. */
  says?: string;
  /** Screen y where the land ends (the top of the sheet). */
  bottom: number;
  /** Kept clear at the top for the headline. */
  headroom: number;
  /** Tey steps aside for the questions. */
  aside: boolean;
  /** Changes make Tey hop. */
  hop: string | number;
  planted?: Planted;
  intro?: boolean;
  /** The welcome screen has its own Tey. */
  alone?: boolean;
}

export function World({ time, act, says, bottom, headroom, aside, hop, planted = {}, intro = false, alone = false }: WorldProps) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const scale = width / LAND_W;
  // As big as the room between the headline and his hill allows.
  const front = Math.min(1.34 * Math.max(1, scale), Math.max(0.7, (bottom - 66 * scale - headroom) / (TEY * TEY_RATIO)));
  const edge = useSharedValue(bottom);
  const stage = useSharedValue(aside ? 1 : 0);
  const near = useSharedValue(1);

  useEffect(() => {
    edge.set(reduce ? bottom : withSpring(bottom, CAMERA));
    const size = Math.min(1.4, Math.max(0.94, (bottom / height) * 2.3));
    near.set(reduce ? size : withSpring(size, CAMERA));
  }, [bottom, height, reduce, edge, near]);
  useEffect(() => {
    stage.set(reduce ? (aside ? 1 : 0) : withSpring(aside ? 1 : 0, CAMERA));
  }, [aside, reduce, stage]);

  const landH = LAND_H * scale;
  const land = useAnimatedStyle(() => ({ transform: [{ translateY: edge.get() - landH }] }));

  return (
    <View style={[StyleSheet.absoluteFill, styles.clip]} accessible={false} importantForAccessibility="no-hide-descendants">
      <Sky time={time} rise={intro} halo={aside ? undefined : (bottom - 250 * scale) / height} />
      <Animated.View style={[styles.land, { left: (width - LAND_W * scale) / 2 }, land]}>
        <Hills dark={isDark(time)} pan={stage} scale={scale} />
        {planted.goal && (
          <Landmark key={planted.goal} x={PEAK.x * scale} y={(PEAK.y + 4) * scale} width={58} height={72} sway={2.5}>
            <View style={styles.pole} />
            <View style={styles.flag}>
              <Art name={planted.goal} size={38} />
            </View>
          </Landmark>
        )}
        {planted.topic && (
          <Landmark key={planted.topic} x={330 * scale} y={268 * scale} width={92} height={112}>
            <View style={styles.board}>
              <Art name={planted.topic} size={54} />
            </View>
            <View style={styles.post} />
          </Landmark>
        )}
        {planted.level && (
          <Landmark key={planted.level} x={182 * scale} y={280 * scale} width={90} height={90}>
            <Art name={planted.level} size={PLANT_SIZE[planted.level] ?? 60} />
          </Landmark>
        )}
        {planted.pace && (
          <Landmark key={planted.pace} x={258 * scale} y={284 * scale} width={80} height={80} sway={3}>
            <Art name={planted.pace} size={PACE_SIZE[planted.pace] ?? 52} />
          </Landmark>
        )}
      </Animated.View>
      {!alone && <Hero act={act} says={says} aside={aside} stage={stage} hop={hop} bottom={edge} scale={scale} intro={intro} near={near} front={front} />}
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  land: { position: 'absolute', top: 0 },
  tey: { position: 'absolute', top: 0, left: 0, width: TEY, height: TEY * TEY_RATIO, alignItems: 'center', zIndex: 2, transformOrigin: 'center bottom' },
  pole: { position: 'absolute', bottom: 0, width: 4, height: 34, borderRadius: 2, backgroundColor: color.ink },
  flag: { position: 'absolute', top: 0, width: 54, height: 54, borderRadius: 27, backgroundColor: color.white, borderWidth: 3, borderColor: color.gold, alignItems: 'center', justifyContent: 'center' },
  board: { width: 88, height: 78, borderRadius: 18, backgroundColor: color.white, borderWidth: 5, borderColor: tint(color.amber, 78), alignItems: 'center', justifyContent: 'center' },
  post: { width: 10, height: 34, backgroundColor: tint(color.amber, 78), borderBottomLeftRadius: 3, borderBottomRightRadius: 3 },
});
