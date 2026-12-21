/** Ten league trophies. Each has its own silhouette, and they get grander as you climb. */
import type { ReactNode } from 'react';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import type { LeagueTier } from '@/lib/leagues';
import { color } from '~/theme/tokens';
import { BLUE, BRONZE, Dot, Drum, Emblem, Facets, GOLD, GREEN, Gloss, ICE, Laurel, NIGHT, PEARL, PURPLE, Paint, RED, SILVER, Shadow, Spark, VIOLET, ball, round, type Stuff } from './kit';

/** Stem and foot, on a plinth. */
const Stand = ({ s, plinth = NIGHT, w = 25, top = 78 }: { s: Stuff; plinth?: Stuff; w?: number; top?: number }) => (
  <>
    <Shadow rx={w + 9} />
    <Drum y={99} rx={w} ry={5} h={9} s={plinth} top={plinth.m} />
    <Path d={`M55 ${top}C55 ${top + 11} 52 92 43 97a17 3.6 0 0 0 34 0C68 92 65 ${top + 11} 65 ${top}Z`} fill={round(s)} />
    <Ellipse cx="60" cy={top + 4} rx="9.5" ry="4.6" fill={round(s)} />
  </>
);

/** A bowl with an open mouth: r wide at the rim, from t down to b. */
const Bowl = ({ s, rim = s, r, t, b, belly = 0.5 }: { s: Stuff; rim?: Stuff; r: number; t: number; b: number; belly?: number }) => {
  const h = b - t;
  return (
    <>
      <Path d={`M${60 - r} ${t}C${60 - r} ${t + h * 0.62} ${60 - r * belly} ${b} 60 ${b}C${60 + r * belly} ${b} ${60 + r} ${t + h * 0.62} ${60 + r} ${t}Z`} fill={round(s)} />
      <Path d={`M${60 - r - 3} ${t - 3}v5a${r + 3} 6.5 0 0 0 ${2 * r + 6} 0v-5Z`} fill={round(rim)} />
      <Ellipse cx="60" cy={t - 3} rx={r + 3} ry="6.5" fill={rim.l} />
      <Ellipse cx="60" cy={t - 2.4} rx={r - 1.5} ry="4.3" fill={s.dd} />
    </>
  );
};

/** A pair of handles, drawn thick with light along the top. */
const Handles = ({ d, s, w = 8 }: { d: string; s: Stuff; w?: number }) => {
  const one = (
    <>
      <Path d={d} fill="none" stroke={s.dd} strokeWidth={w} strokeLinecap="round" transform="translate(0 2.6)" />
      <Path d={d} fill="none" stroke={s.m} strokeWidth={w} strokeLinecap="round" />
      <Path d={d} fill="none" stroke={s.l} strokeWidth={w * 0.34} strokeLinecap="round" transform="translate(-0.6 -1.4)" />
    </>
  );
  return (
    <>
      {one}
      <G transform="translate(120 0) scale(-1 1)">{one}</G>
    </>
  );
};

/** A brilliant-cut diamond, w across, its girdle at y. */
const Diamond = ({ s, y, w, x = 60 }: { s: Stuff; y: number; w: number; x?: number }) => {
  const k = w / 60;
  const q = (pts: number[][]) => `M${pts.map(([a, b]) => `${(x + a * k).toFixed(1)} ${(y + b * k).toFixed(1)}`).join('L')}Z`;
  return (
    <>
      <Path d={q([[-18, -17], [18, -17], [31, 0], [0, 38], [-31, 0]])} fill={s.dd} stroke={s.dd} strokeWidth={5 * k} strokeLinejoin="round" transform={`translate(0 ${3 * k})`} />
      <Path d={q([[-18, -17], [18, -17], [31, 0], [0, 38], [-31, 0]])} fill={s.m} stroke={s.m} strokeWidth={5 * k} strokeLinejoin="round" />
      <Facets
        s={s}
        of={[
          [q([[-18, -17], [-31, 0], [-13, 0]]), 'l'],
          [q([[-18, -17], [0, -17], [-13, 0]]), 'hi'],
          [q([[0, -17], [13, 0], [-13, 0]]), 'l'],
          [q([[0, -17], [18, -17], [13, 0]]), 'm'],
          [q([[18, -17], [31, 0], [13, 0]]), 'd'],
          [q([[-31, 0], [-13, 0], [0, 38]]), 'm'],
          [q([[-13, 0], [13, 0], [0, 38]]), 'l'],
          [q([[13, 0], [31, 0], [0, 38]]), 'd'],
        ]}
      />
      <Path d={q([[-13, 0], [-3, 0], [0, 38]])} fill={color.white} opacity={0.55} />
    </>
  );
};

const bronze = (
  <>
    <Paint of={[BRONZE, NIGHT]} />
    <Stand s={BRONZE} w={22} />
    <Handles s={BRONZE} w={7} d="M37 48C22 46 22 66 41 66" />
    <Bowl s={BRONZE} r={24} t={40} b={82} belly={0.62} />
    <Emblem y={59} r={8.5} s={BRONZE} />
  </>
);

const silver = (
  <>
    <Paint of={[SILVER, NIGHT, BLUE]} />
    <Stand s={SILVER} w={23} top={80} />
    <Handles s={SILVER} w={6.5} d="M36 42C18 36 14 60 30 62C36 63 40 60 42 66" />
    <Path d="M36 38C36 52 33 60 42 72C48 80 54 83 60 83C66 83 72 80 78 72C87 60 84 52 84 38Z" fill={round(SILVER)} />
    <Path d="M33 34v5a27 6 0 0 0 54 0v-5Z" fill={round(SILVER)} />
    <Path d="M33 34C34 20 48 17 60 17C72 17 86 20 87 34a27 6 0 0 1 -54 0Z" fill={round(SILVER)} />
    <Path d="M33 34a27 6 0 0 0 54 0" fill="none" stroke={SILVER.dd} strokeWidth={1.6} opacity={0.5} />
    <Ellipse cx="60" cy="17" rx="7" ry="3" fill={SILVER.d} />
    <Dot x={60} y={11} r={6.5} c={ball(SILVER)} />
    <Path d="M48 50H72V60C72 68 66 72 60 75C54 72 48 68 48 60Z" fill={SILVER.dd} transform="translate(0 2)" />
    <Path d="M48 50H72V60C72 68 66 72 60 75C54 72 48 68 48 60Z" fill={BLUE.m} stroke={SILVER.hi} strokeWidth={2.6} />
    <Emblem y={60} r={5} s={SILVER} />
  </>
);

const gold = (
  <>
    <Paint of={[GOLD, NIGHT]} />
    <Stand s={GOLD} w={27} top={76} />
    <Handles s={GOLD} w={8.5} d="M32 30C8 20 2 54 24 58C33 60 35 50 28 49C40 54 38 66 46 66" />
    <Bowl s={GOLD} r={32} t={27} b={80} belly={0.66} />
    <Emblem y={50} r={13} s={GOLD} />
    <Path d="M36 39C37 50 39 56 43 62" fill="none" stroke={color.white} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <Spark x={100} y={14} r={8} c={GOLD.m} />
  </>
);

const sapphire = (
  <>
    <Paint of={[GOLD, BLUE, NIGHT]} />
    <Stand s={GOLD} w={27} top={78} />
    <Handles s={GOLD} w={7} d="M34 34C10 30 14 70 44 70" />
    <Bowl s={BLUE} rim={GOLD} r={29} t={27} b={81} belly={0.7} />
    <Path d="M60 33C72 33 79 42 79 52C79 63 70 71 60 71C50 71 41 63 41 52C41 42 48 33 60 33Z" fill={GOLD.dd} transform="translate(0 2.6)" />
    <Path d="M60 33C72 33 79 42 79 52C79 63 70 71 60 71C50 71 41 63 41 52C41 42 48 33 60 33Z" fill={GOLD.m} />
    <Facets
      s={BLUE}
      of={[
        ['M50 41L60 37L70 41L74 52L70 63L60 67L50 63L46 52Z', 'm'],
        ['M50 41L60 37L60 44L54 47Z', 'hi'],
        ['M60 37L70 41L66 47L60 44Z', 'l'],
        ['M50 41L54 47L52 52L46 52Z', 'l'],
        ['M70 41L74 52L68 52L66 47Z', 'm'],
        ['M74 52L70 63L66 58L68 52Z', 'd'],
        ['M70 63L60 67L60 60L66 58Z', 'dd'],
        ['M60 67L50 63L54 58L60 60Z', 'd'],
        ['M50 63L46 52L52 52L54 58Z', 'm'],
        ['M54 47L60 44L66 47L68 52L66 58L60 60L54 58L52 52Z', 'l'],
      ]}
    />
    <Path d="M54 47L60 44L61 59L54 58L52 52Z" fill={color.white} opacity={0.5} />
    <Spark x={18} y={16} r={8} c={BLUE.l} />
  </>
);

const ruby = (
  <>
    <Paint of={[GOLD, RED, NIGHT]} />
    <Stand s={GOLD} w={27} top={80} />
    <Handles s={GOLD} w={8} d="M60 84C30 84 16 64 18 42C18 34 26 32 28 39" />
    <Path d="M60 78C36 62 29 50 29 37C29 25 38 18 47 18C53 18 58 21 60 26C62 21 67 18 73 18C82 18 91 25 91 37C91 50 84 62 60 78Z" fill={RED.dd} stroke={RED.dd} strokeWidth={4} strokeLinejoin="round" transform="translate(0 4)" />
    <Path d="M60 78C36 62 29 50 29 37C29 25 38 18 47 18C53 18 58 21 60 26C62 21 67 18 73 18C82 18 91 25 91 37C91 50 84 62 60 78Z" fill={RED.m} stroke={RED.m} strokeWidth={4} strokeLinejoin="round" />
    <Facets
      s={RED}
      of={[
        ['M47 18L29 37L43 36Z', 'l'],
        ['M47 18L60 26L43 36Z', 'hi'],
        ['M60 26L43 36L60 45L77 36Z', 'l'],
        ['M60 26L73 18L77 36Z', 'm'],
        ['M73 18L91 37L77 36Z', 'd'],
        ['M29 37L43 36L60 45L60 78L38 60Z', 'm'],
        ['M77 36L91 37L82 60L60 78L60 45Z', 'd'],
        ['M91 37L82 60L60 78L77 36Z', 'dd'],
      ]}
    />
    <Path d="M43 36L60 45V78L50 70Z" fill={RED.l} opacity={0.7} />
    <Gloss d="M36 36C36 29 40 25 45 24" w={4} />
    <Spark x={100} y={20} r={9} c={RED.l} />
  </>
);

const emerald = (
  <>
    <Paint of={[GOLD, GREEN, NIGHT]} />
    <Laurel s={GOLD} />
    <Stand s={GOLD} w={26} top={80} />
    <Path d="M46 10H74L88 24V66L74 80H46L32 66V24Z" fill={GOLD.dd} stroke={GOLD.dd} strokeWidth={6} strokeLinejoin="round" transform="translate(0 4)" />
    <Path d="M46 10H74L88 24V66L74 80H46L32 66V24Z" fill={GOLD.m} stroke={GOLD.m} strokeWidth={6} strokeLinejoin="round" />
    <Facets
      s={GREEN}
      of={[
        ['M47 13H73L67 25H53Z', 'hi'],
        ['M47 13L35 25L45 32L53 25Z', 'l'],
        ['M35 25V65L45 58V32Z', 'm'],
        ['M73 13L85 25L75 32L67 25Z', 'm'],
        ['M85 25V65L75 58V32Z', 'd'],
        ['M35 65L47 77L53 65L45 58Z', 'd'],
        ['M47 77H73L67 65H53Z', 'dd'],
        ['M73 77L85 65L75 58L67 65Z', 'dd'],
        ['M53 25H67L75 32V58L67 65H53L45 58V32Z', 'm'],
      ]}
    />
    <Path d="M53 25H62L47 60L45 58V32Z" fill={GREEN.hi} opacity={0.75} />
    <Path d="M67 25H70L52 64L50 62Z" fill={GREEN.hi} opacity={0.5} />
    <Spark x={48} y={22} r={8} />
    <Spark x={104} y={22} r={7} c={GREEN.l} />
  </>
);

const Crystal = ({ x, y, w, h, turn }: { x: number; y: number; w: number; h: number; turn: number }) => (
  <G transform={`translate(${x} ${y}) rotate(${turn})`}>
    <Facets
      s={PURPLE}
      of={[
        [`M0 ${-h}L${-w} ${-h + w * 1.3}V0H${-w * 0.2}V${-h + w * 1.5}Z`, 'l'],
        [`M0 ${-h}L${-w * 0.2} ${-h + w * 1.5}V0H${w * 0.5}V${-h + w * 1.5}Z`, 'm'],
        [`M0 ${-h}L${w * 0.5} ${-h + w * 1.5}V0H${w}V${-h + w * 1.3}Z`, 'dd'],
      ]}
    />
    <Path d={`M0 ${-h}L${-w} ${-h + w * 1.3}L${-w * 0.2} ${-h + w * 1.5}Z`} fill={PURPLE.hi} />
  </G>
);

const amethyst = (
  <>
    <Paint of={[GOLD, PURPLE, NIGHT]} />
    <Stand s={GOLD} w={28} top={84} />
    <Crystal x={44} y={62} w={9} h={40} turn={-24} />
    <Crystal x={76} y={62} w={9} h={38} turn={25} />
    <Crystal x={60} y={64} w={13} h={60} turn={0} />
    <Crystal x={36} y={64} w={7} h={22} turn={-44} />
    <Crystal x={84} y={64} w={7} h={22} turn={44} />
    <Crystal x={50} y={66} w={7} h={26} turn={-9} />
    <Crystal x={72} y={66} w={7} h={24} turn={10} />
    <Path d="M26 60C26 78 42 88 60 88C78 88 94 78 94 60a34 7 0 0 1 -68 0Z" fill={round(GOLD)} />
    <Path d="M26 60a34 7 0 0 0 68 0" fill="none" stroke={GOLD.hi} strokeWidth={3} strokeLinecap="round" />
    <Dot x={60} y={77} r={5.4} c={GOLD.dd} />
    <Dot x={60} y={76} r={4.6} c={ball(PURPLE)} />
    <Dot x={42} y={74} r={3.4} c={ball(PURPLE)} />
    <Dot x={78} y={74} r={3.4} c={ball(PURPLE)} />
    <Spark x={96} y={12} r={9} c={PURPLE.l} />
    <Spark x={22} y={24} r={7} c={PURPLE.l} />
  </>
);

const pearl = (
  <>
    <Paint of={[GOLD, PEARL, NIGHT]} />
    <Stand s={GOLD} w={28} top={84} />
    <Path d="M60 62C36 62 18 48 16 30C20 22 27 24 30 20C34 12 42 14 45 12C50 5 56 8 60 7C64 8 70 5 75 12C78 14 86 12 90 20C93 24 100 22 104 30C102 48 84 62 60 62Z" fill={PEARL.dd} transform="translate(0 3)" />
    <Path d="M60 62C36 62 18 48 16 30C20 22 27 24 30 20C34 12 42 14 45 12C50 5 56 8 60 7C64 8 70 5 75 12C78 14 86 12 90 20C93 24 100 22 104 30C102 48 84 62 60 62Z" fill={ball(PEARL)} />
    {['M60 60L30 20', 'M60 60L45 12', 'M60 60V8', 'M60 60L75 12', 'M60 60L90 20', 'M60 60L18 34', 'M60 60L102 34'].map((d) => (
      <Path key={d} d={d} stroke={PEARL.d} strokeWidth={2.6} strokeLinecap="round" opacity={0.75} />
    ))}
    <Path d="M18 62C20 80 40 90 60 90C80 90 100 80 102 62C94 70 80 73 60 73C40 73 26 70 18 62Z" fill={PEARL.dd} transform="translate(0 3)" />
    <Ellipse cx="60" cy="63" rx="42" ry="10" fill={PEARL.d} />
    <Dot x={60} y={50} r={19} c={PEARL.d} />
    <Dot x={60} y={48} r={18.5} c={ball({ ...PEARL, d: PEARL.m })} />
    <Path d="M18 62C20 80 40 90 60 90C80 90 100 80 102 62C94 70 80 72 60 72C40 72 26 70 18 62Z" fill={round(PEARL)} />
    {['M60 73V88', 'M44 72L48 86', 'M76 72L72 86', 'M30 69L38 81', 'M90 69L82 81'].map((d) => (
      <Path key={d} d={d} stroke={PEARL.d} strokeWidth={2.6} strokeLinecap="round" opacity={0.8} />
    ))}
    <Ellipse cx="53" cy="41" rx="5.5" ry="4" fill={color.white} transform="rotate(-30 53 41)" />
    <Dot x={47} y={50} r={2} c={color.white} />
    <Spark x={74} y={32} r={8} />
    <Spark x={106} y={14} r={7} c={PEARL.d} />
  </>
);

const Rays = ({ c, y }: { c: string; y: number }) => (
  <>
    {[-72, -40, 0, 40, 72].map((a) => (
      <Path key={a} d={`M60 ${y - 46}L57 ${y - 57}a3 3 0 0 1 6 0Z`} fill={c} transform={`rotate(${a} 60 ${y})`} />
    ))}
  </>
);

const diamond = (
  <>
    <Paint of={[GOLD, ICE, NIGHT, BLUE]} />
    <Rays c={GOLD.m} y={56} />
    <Stand s={GOLD} w={29} plinth={BLUE} top={82} />
    <Diamond s={ICE} y={41} w={72} />
    <Handles s={GOLD} w={7.5} d="M60 88C42 88 34 74 25 60" />
    <Handles s={GOLD} w={6} d="M60 88C52 84 49 76 47 68" />
    <Dot x={60} y={88} r={7.5} c={GOLD.dd} />
    <Dot x={60} y={86.5} r={7} c={ball(GOLD)} />
    <Spark x={40} y={27} r={11} />
    <Spark x={84} y={44} r={7} />
  </>
);

const Wing = () => (
  <>
    {(
      [
        ['M44 70C20 70 4 54 2 30C14 44 30 46 44 50Z', 0],
        ['M44 76C26 78 12 68 8 52C20 62 32 60 44 60Z', 1],
        ['M44 81C32 84 22 78 18 68C28 73 36 71 44 70Z', 2],
      ] as const
    ).map(([d, i]) => (
      <G key={d}>
        <Path d={d} fill={GOLD.dd} stroke={GOLD.dd} strokeWidth={3} strokeLinejoin="round" transform="translate(0 2.6)" />
        <Path d={d} fill={i === 1 ? GOLD.m : GOLD.l} stroke={i === 1 ? GOLD.m : GOLD.l} strokeWidth={3} strokeLinejoin="round" />
      </G>
    ))}
  </>
);

const tournament = (
  <>
    <Paint of={[GOLD, VIOLET, NIGHT, RED]} />
    <Shadow rx={42} y={114} />
    <Wing />
    <G transform="translate(120 0) scale(-1 1)">
      <Wing />
    </G>
    <Drum y={103} rx={34} ry={5.5} h={8} s={NIGHT} top={NIGHT.m} />
    <Drum y={93} rx={25} ry={4.6} h={9} s={GOLD} />
    <Emblem y={100} r={4} s={GOLD} />
    <Path d="M52 80C52 87 48 90 43 92a17 3.6 0 0 0 34 0C72 90 68 87 68 80Z" fill={round(GOLD)} />
    <Diamond s={VIOLET} y={48} w={60} />
    <Handles s={GOLD} w={6.5} d="M60 88C44 88 38 76 32 64" />
    <Path d="M38 26L33 5L47 14L60 1L73 14L87 5L82 26a22 5 0 0 1 -44 0Z" fill={GOLD.dd} stroke={GOLD.dd} strokeWidth={4} strokeLinejoin="round" transform="translate(0 3)" />
    <Path d="M38 26L33 5L47 14L60 1L73 14L87 5L82 26a22 5 0 0 1 -44 0Z" fill={round(GOLD)} stroke={GOLD.m} strokeWidth={4} strokeLinejoin="round" />
    <Dot x={60} y={22} r={4.2} c={ball(RED)} />
    <Dot x={47} y={21} r={2.8} c={ball(VIOLET)} />
    <Dot x={73} y={21} r={2.8} c={ball(VIOLET)} />
    <Spark x={47} y={42} r={9} />
    <Spark x={14} y={16} r={7} c={GOLD.m} />
    <Spark x={106} y={16} r={7} c={GOLD.m} />
  </>
);

const TROPHIES: Record<LeagueTier, ReactNode> = { BRONZE: bronze, SILVER: silver, GOLD: gold, SAPPHIRE: sapphire, RUBY: ruby, EMERALD: emerald, AMETHYST: amethyst, PEARL: pearl, DIAMOND: diamond, DIAMOND_TOURNAMENT: tournament };

export const Trophy = ({ tier, size = 96 }: { tier: LeagueTier; size?: number }) => (
  <Svg viewBox="0 -4 120 124" width={size} height={size}>
    {TROPHIES[tier]}
  </Svg>
);
