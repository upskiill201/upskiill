/** Prizes by name, so `<Art name="xp" />` finds them like any other drawing. */
import type { ReactNode } from 'react';
import Svg, { G } from 'react-native-svg';
import { Coin, Flame, FlameShape, Freeze, Heart, XpBolt } from './Everyday';
import { PerfectStar } from './Honors';
import { FIRE, GOLD, Paint, Shadow } from './kit';
import { Crossed, Fire, Popper, Tent } from './Social';
import { Trophy } from './Trophy';

/** The flame as big as the streak deserves. */
const Grown = ({ k, size }: { k: number; size: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <Shadow rx={42 * k} />
    <G transform={`translate(${60 - 60 * k} ${108 - 113 * k}) scale(${k})`}>
      <FlameShape />
    </G>
  </Svg>
);
const Bonfire = ({ size }: { size: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <Shadow rx={48} />
    <G transform="translate(-2 45) scale(0.55)">
      <FlameShape />
    </G>
    <G transform="translate(56 45) scale(0.55)">
      <FlameShape />
    </G>
    <G transform="translate(10 12) scale(0.84)">
      <FlameShape />
    </G>
  </Svg>
);

export const PRIZES = {
  xp: (size) => <XpBolt size={size} />,
  coin: (size) => <Coin size={size} />,
  heart: (size) => <Heart size={size} />,
  flame: (size) => <Flame size={size} />,
  ice: (size) => <Freeze size={size} />,
  perfect: (size) => <PerfectStar size={size} />,
  trophy: (size) => <Trophy tier="GOLD" size={size} />,
  duel: (size) => <Crossed size={size} />,
  tent: (size) => <Tent size={size} />,
  campfire: (size) => <Fire size={size} />,
  cheer: (size) => <Popper on size={size} />,
  pace5: (size) => <Grown k={0.56} size={size} />,
  pace10: (size) => <Grown k={0.74} size={size} />,
  pace20: (size) => <Grown k={0.95} size={size} />,
  pace30: (size) => <Bonfire size={size} />,
} satisfies Record<string, (size: number) => ReactNode>;

export type PrizeName = keyof typeof PRIZES;
