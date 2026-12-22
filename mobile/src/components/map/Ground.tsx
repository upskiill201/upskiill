/**
 * The ground under the map: every chapter has its own soft colour, and it
 * melts into the next one as you scroll. A few of that land's own trees,
 * rocks and snowmen stand at the edges, never behind a lesson.
 */
import { memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { hashSeed, landFor, seeded, type LandId, type PropKind } from '@/lib/path/journey';
import { PropAt } from '~/components/Scenery';
import { LAND } from '~/theme/lands';
import { tint } from '~/theme/tokens';

const STRENGTH: Record<LandId, number> = { meadow: 34, forest: 34, canyon: 38, snow: 62, summit: 20 };
export const groundOf = (unitNumber: number, units: number) => {
  const land = landFor(unitNumber - 1, units);
  return tint(LAND[land].ground, STRENGTH[land]);
};

/** `tops`: where each chapter's header is, in the list. The colour turns over the last screenful before it. */
export function Ground({ scroll, tops, colors }: { scroll: SharedValue<number>; tops: number[]; colors: string[] }) {
  const stops = tops.flatMap((y, i) => (i === 0 ? [0] : [y - 260, y - 20]));
  const tones = colors.flatMap((c, i) => (i === 0 ? [c] : [colors[i - 1], c]));
  const look = useAnimatedStyle(() => ({ backgroundColor: stops.length < 2 ? tones[0] : interpolateColor(scroll.get(), stops, tones) }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, look]} />;
}

/** What grows in each land, commonest first. */
const GROWS: Record<LandId, PropKind[]> = {
  meadow: ['tree', 'flowers', 'bush', 'flowers', 'tree'],
  forest: ['pine', 'pine', 'mushroom', 'tree', 'stump'],
  canyon: ['cactus', 'boulder', 'dryBush', 'spire', 'cactus'],
  snow: ['snowPine', 'snowRock', 'snowman', 'snowPine', 'crystal'],
  summit: ['lavaRock', 'crystal', 'vent', 'lavaRock', 'crystal'],
};
const W = 84;
const H = 104;

/** One or two things growing beside a lesson, on the side with room. */
export const Beside = memo(function Beside({ id, unitNumber, units, x, y }: { id: string; unitNumber: number; units: number; /** The lesson's own place: which side is free. */ x: number; y: number }) {
  const land = landFor(unitNumber - 1, units);
  const roll = seeded(hashSeed(id));
  if (roll() < 0.22) return null;
  const right = x === 0 ? roll() < 0.5 : x < 0;
  const kind = GROWS[land][Math.floor(roll() * GROWS[land].length)];
  const low = GROWS[land][1 + Math.floor(roll() * 3)];
  const scale = 0.72 + roll() * 0.22;
  const two = roll() < 0.45;
  return (
    <Svg pointerEvents="none" width={W} height={H} style={[styles.beside, { top: y - 34 }, right ? styles.right : styles.left]}>
      <PropAt c={LAND[land]} prop={{ kind, x: right ? 46 : 38, y: 88, scale, flip: right, delay: 0 }} />
      {two && <PropAt c={LAND[land]} prop={{ kind: low, x: right ? 18 : 66, y: 97, scale: 0.5, flip: !right, delay: 0 }} />}
    </Svg>
  );
});

const styles = StyleSheet.create({
  beside: { position: 'absolute' },
  left: { left: 0 },
  right: { right: 0 },
});
