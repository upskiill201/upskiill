/**
 * The skills circling Tey, in depth: they pass behind him, grow as they come
 * round the front, and the one in front is the one the headline is about.
 */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, type SharedValue } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';

const TILE = 74;

function Planet({ art, i, n, turn, show, rx, ry, half }: { half: 'back' | 'front'; art: ArtName; i: number; n: number; turn: SharedValue<number>; show: SharedValue<number>; rx: number; ry: number }) {
  const place = useAnimatedStyle(() => {
    const a = ((i - turn.get()) / n) * Math.PI * 2 + Math.PI / 2;
    const depth = (Math.sin(a) + 1) / 2;
    // Each one flies out from Tey a beat after the last.
    const out = Math.min(1.15, Math.max(0, show.get() * (1 + n * 0.12) - i * 0.12));
    return {
      zIndex: Math.round(depth * 10),
      opacity: depth > 0.5 !== (half === 'front') ? 0 : Math.min(1, out * 2) * (0.8 + depth * 0.2),
      transform: [{ translateX: Math.cos(a) * rx * out }, { translateY: Math.sin(a) * ry * out - (1 - depth) * 96 * out }, { scale: (0.6 + depth * depth * 0.5) * Math.min(1, out) }],
    };
  });
  const lit = useAnimatedStyle(() => {
    const a = ((i - turn.get()) / n) * Math.PI * 2;
    return { opacity: Math.max(0, Math.cos(a) * 6 - 5) };
  });
  return (
    <Animated.View style={[styles.planet, place]}>
      <View style={styles.tile}>
        <Art name={art} size={48} />
      </View>
      <Animated.View style={[styles.ring, lit]} />
    </Animated.View>
  );
}

/** Drawn twice, once behind Tey and once in front; each half shows its own side of the ring. */
export function SkillOrbit({ arts, front, shown, width, half }: { half: 'back' | 'front'; arts: ArtName[]; /** Keeps counting up, so the ring always turns the same way. */ front: number; shown: boolean; width: number }) {
  const reduce = useReducedMotion();
  const turn = useSharedValue(front);
  const show = useSharedValue(reduce && shown ? 1 : 0);
  useEffect(() => {
    turn.set(reduce ? front : withSpring(front, { damping: 15, stiffness: 70, mass: 1 }));
  }, [front, reduce, turn]);
  useEffect(() => {
    show.set(shown ? withDelay(reduce ? 0 : 620, withSpring(1, { damping: 13, stiffness: 60, mass: 1 })) : withSpring(0, { damping: 20, stiffness: 160, overshootClamping: true, mass: 1 }));
  }, [shown, reduce, show]);
  return (
    <>
      {arts.map((art, i) => (
        <Planet key={art} half={half} art={art} i={i} n={arts.length} turn={turn} show={show} rx={width * 0.39} ry={46} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  planet: { position: 'absolute', width: TILE, height: TILE },
  tile: { flex: 1, borderRadius: 24, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center', ...shadow(color.ink, 0.22, 12, 6) },
  ring: { position: 'absolute', top: -4, left: -4, right: -4, bottom: -4, borderRadius: 28, borderWidth: 4, borderColor: color.gold },
});
