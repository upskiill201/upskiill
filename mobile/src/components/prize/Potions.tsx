/** What the shop's power-ups look like: potions you can drink, and things that mend and keep. */
import type { ReactNode } from 'react';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { color, mix, tint } from '~/theme/tokens';
import { FlameShape } from './Everyday';
import { BLUE, BRONZE, Dot, FIRE, GOLD, Gloss, GREEN, ICE, NIGHT, Paint, PURPLE, Shadow, Solid, Spark, VIOLET, face, type Stuff } from './kit';

type Drawn = { size?: number };
const BOLT = 'M71 14L29 64H54L45 102L92 47H66L80 14Z';
const Bolt = ({ x, y, k, s = GOLD }: { x: number; y: number; k: number; s?: Stuff }) => (
  <G transform={`translate(${x - 60 * k} ${y - 58 * k}) scale(${k})`}>
    <Path d={BOLT} transform="translate(0 9)" fill={s.dd} stroke={s.dd} strokeWidth={14} strokeLinejoin="round" />
    <Path d={BOLT} fill={s.m} stroke={s.m} strokeWidth={14} strokeLinejoin="round" />
    <Path d="M70 20L42 55" stroke={s.hi} strokeWidth={9} strokeLinecap="round" />
  </G>
);

/** A fat round bottle: cork, gold collar, bright liquid and bubbles. */
function Flask({ s, size = 96, children }: { s: Stuff; size?: number; children: ReactNode }) {
  const glass: Stuff = { hi: color.white, l: tint(s.m, 8), m: tint(s.m, 20), d: tint(s.m, 42), dd: mix(s.m, 74, color.ink) };
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[s, glass, GOLD, BRONZE]} />
      <Shadow rx={36} />
      <Rect x="46" y="10" width="28" height="22" rx="6" fill={BRONZE.dd} />
      <Rect x="46" y="7" width="28" height="19" rx="6" fill={face(BRONZE)} />
      <Solid d="M48 32V42C31 47 21 59 21 73A39 37 0 0 0 99 73C99 59 89 47 72 42V32Z" s={glass} soft={3} depth={6} />
      <Path d="M27 67Q43 58 60 66T93 66C96 92 80 104 60 104S24 92 27 67Z" fill={face(s)} />
      <Path d="M27 67Q43 58 60 66T93 66Q77 75 60 69T27 67Z" fill={s.l} opacity={0.9} />
      <Rect x="41" y="29" width="38" height="11" rx="5.5" fill={GOLD.dd} />
      <Rect x="41" y="26" width="38" height="11" rx="5.5" fill={face(GOLD)} />
      {children}
      <Dot x={37} y={94} r={3} c={s.hi} o={0.8} />
      <Dot x={85} y={88} r={3.6} c={s.hi} o={0.8} />
      <Dot x={79} y={98} r={2.2} c={s.hi} o={0.8} />
      <Gloss d="M32 64C35 56 41 52 47 49" w={6} o={0.9} />
      <Dot x={30} y={74} r={3} c={color.white} o={0.9} />
    </Svg>
  );
}

const XpPotion = ({ size }: Drawn) => (
  <Flask s={PURPLE} size={size}>
    <Bolt x={60} y={81} k={0.38} />
  </Flask>
);
const DoubleXp = ({ size }: Drawn) => (
  <Flask s={VIOLET} size={size}>
    <Bolt x={48} y={81} k={0.36} />
    <Bolt x={72} y={81} k={0.36} />
    <Spark x={102} y={34} r={10} c={GOLD.m} />
    <Spark x={18} y={40} r={8} c={GOLD.m} />
  </Flask>
);
const CoinPotion = ({ size }: Drawn) => (
  <Flask s={GREEN} size={size}>
    <Circle cx="60" cy="84" r="16.5" fill={GOLD.dd} />
    <Circle cx="60" cy="80.5" r="16.5" fill={GOLD.m} />
    <Circle cx="60" cy="80.5" r="11" fill="none" stroke={GOLD.d} strokeWidth={3} />
    <Path d="M51 76a11 11 0 0 1 6 -6" stroke={color.white} strokeWidth={3.4} strokeLinecap="round" fill="none" />
  </Flask>
);

const PLASTER = tint(GOLD.d, 42);
const Repair = ({ size = 96 }: Drawn) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <FlameShape />
    <G transform="rotate(-28 60 70)">
      <Rect x="14" y="60" width="92" height="28" rx="14" fill={mix(PLASTER, 70, BRONZE.dd)} />
      <Rect x="14" y="56" width="92" height="28" rx="14" fill={PLASTER} />
      <Rect x="44" y="56" width="32" height="28" fill={tint(GOLD.d, 14)} />
      {[52, 60, 68].map((x) => [64, 76].map((y) => <Dot key={`${x}${y}`} x={x} y={y} r={2} c={mix(PLASTER, 60, BRONZE.m)} />))}
      {[25, 35, 85, 95].map((x) => [66, 74].map((y) => <Dot key={`${x}${y}`} x={x} y={y} r={1.6} c={mix(PLASTER, 72, BRONZE.m)} />))}
      <Path d="M24 61H38" stroke={color.white} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    </G>
  </Svg>
);

/** A cold safe with room for one more freeze. */
const Vault = ({ size = 96 }: Drawn) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[BLUE, ICE, GOLD, NIGHT]} />
    <Shadow rx={44} />
    {[24, 80].map((x) => (
      <Rect key={x} x={x} y="94" width="16" height="17" rx="5" fill={NIGHT.dd} />
    ))}
    <Solid d="M24 18H96V92H24Z" s={BLUE} soft={16} depth={8} />
    <Rect x="26" y="20" width="68" height="70" rx="10" fill={BLUE.dd} />
    <Rect x="30" y="23" width="62" height="64" rx="9" fill={face(ICE)} />
    <Circle cx="61" cy="58" r="23" fill={ICE.dd} />
    <Circle cx="61" cy="55" r="23" fill={face(GOLD)} />
    <Circle cx="61" cy="55" r="16.5" fill={color.white} />
    {[0, 60, 120].map((a) => (
      <G key={a} transform={`rotate(${a} 61 55)`}>
        <Line x1="61" y1="43" x2="61" y2="67" stroke={BLUE.m} strokeWidth={3.6} strokeLinecap="round" />
        <Path d="M57 45.5L61 49L65 45.5M57 64.5L61 61L65 64.5" stroke={BLUE.m} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </G>
    ))}
    {[34, 68].map((y) => (
      <G key={y}>
        <Rect x="12" y={y + 2} width="14" height="13" rx="4" fill={GOLD.dd} />
        <Rect x="12" y={y} width="14" height="12" rx="4" fill={GOLD.m} />
      </G>
    ))}
    <Gloss d="M28 16H62" w={5} o={0.6} />
    <Spark x={102} y={18} r={10} c={ICE.m} />
  </Svg>
);

const Retry = ({ size = 96 }: Drawn) => {
  const ring = 'M96 58A36 36 0 1 1 80 28';
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[VIOLET]} />
      <Shadow rx={34} />
      <G transform="translate(0 7)">
        <Path d={ring} stroke={VIOLET.dd} strokeWidth={17} strokeLinecap="round" fill="none" />
        <Path d="M76 8L102 24L78 46Z" fill={VIOLET.dd} stroke={VIOLET.dd} strokeWidth={9} strokeLinejoin="round" />
      </G>
      <Path d={ring} stroke={VIOLET.m} strokeWidth={17} strokeLinecap="round" fill="none" />
      <Path d="M76 8L102 24L78 46Z" fill={VIOLET.m} stroke={VIOLET.m} strokeWidth={9} strokeLinejoin="round" />
      <Path d="M28 46A34 34 0 0 1 52 27" stroke={color.white} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} />
    </Svg>
  );
};

const Shield = ({ size = 96 }: Drawn) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[GREEN, GOLD]} />
    <Shadow rx={30} />
    <Solid d="M60 10C74 20 88 23 102 23C104 62 92 88 60 103C28 88 16 62 18 23C32 23 46 20 60 10Z" s={GOLD} soft={5} depth={7} />
    <Path d="M60 21C71 29 82 32 93 32.5C93 62 83 81 60 93C37 81 27 62 27 32.5C38 32 49 29 60 21Z" fill={face(GREEN)} />
    <Path d="M60 21C71 29 82 32 93 32.5C93 62 83 81 60 93Z" fill={GREEN.d} opacity={0.45} />
    <Path d="M42 57L55 70L79 43" fill="none" stroke={GREEN.dd} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 4)" />
    <Path d="M42 57L55 70L79 43" fill="none" stroke={color.white} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <Gloss d="M26 30C34 30 42 27 48 24" w={4.5} />
  </Svg>
);

/** The shop's art names for things you use rather than wear. */
export const POTIONS: Record<string, (p: Drawn) => ReactNode> = {
  'boost-xp': XpPotion,
  'boost-xp2': DoubleXp,
  'boost-coin': CoinPotion,
  repair: Repair,
  vault: Vault,
  retry: Retry,
  shield: Shield,
};
