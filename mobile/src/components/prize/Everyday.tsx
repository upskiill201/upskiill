/** The everyday set: XP, Coins, hearts, the streak flame and its freeze. */
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { color, mix, tint } from '~/theme/tokens';
import { Dot, FIRE, Facets, GOLD, Gloss, ICE, Paint, RED, Solid, Spark, type Stuff } from './kit';

const BOLT = 'M71 14L29 64H54L45 102L92 47H66L80 14Z';
export const Bolt = ({ s = GOLD }: { s?: Stuff }) => (
  <>
    <Solid d={BOLT} s={s} soft={11} depth={8} />
    <Path d="M92 47L45 102L56 62L66 47Z" fill={s.d} stroke={s.d} strokeWidth={4} strokeLinejoin="round" opacity={0.55} />
    <Gloss d="M69 18L38 56" w={6} />
    <Dot x={34} y={63} r={3} c={color.white} o={0.8} />
  </>
);

export const XpBolt = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[GOLD]} />
    <Bolt />
    <Spark x={24} y={28} r={9} c={GOLD.m} />
    <Spark x={98} y={88} r={7} c={GOLD.m} />
  </Svg>
);

/** Tey's face, struck in gold. */
export const Coin = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[GOLD]} />
    <Defs>
      <ClipPath id="coinFace">
        <Circle cx="60" cy="55" r="47" />
      </ClipPath>
    </Defs>
    <Solid d="M13 55a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z" s={GOLD} depth={10} />
    <Circle cx="60" cy="53.5" r="37" fill={GOLD.d} />
    <Circle cx="60" cy="56" r="36.5" fill={GOLD.m} />
    <G clipPath="url(#coinFace)">
      <Path d="M22 112L82 -6H100L40 112ZM50 116L108 2H114L58 116Z" fill={color.white} opacity={0.28} />
    </G>
    <Path d="M64 38Q65 30 70 27" fill="none" stroke={GOLD.dd} strokeWidth={4.5} strokeLinecap="round" />
    <Circle cx="72" cy="26" r="4.5" fill={GOLD.dd} />
    <Path d="M34 57C32 27 88 27 86 57" fill="none" stroke={GOLD.dd} strokeWidth={5} />
    <Path d="M60 39C81 39 87 47 87 60S80 82 60 82S33 73 33 60S39 39 60 39Z" fill={GOLD.dd} />
    <Path d="M60 36C81 36 87 44 87 57S80 79 60 79S33 70 33 57S39 36 60 36Z" fill={GOLD.l} />
    <Rect x="26" y="49" width="12" height="20" rx="6" fill={GOLD.dd} />
    <Rect x="82" y="49" width="12" height="20" rx="6" fill={GOLD.dd} />
    <Path d="M43 56h14v2a7 7 0 0 1 -14 0zM63 56h14v2a7 7 0 0 1 -14 0z" fill={GOLD.dd} />
    <Path d="M41 55h18M61 55h18M66 47q5 -3 10 0M54 70q7 4 13 -2" fill="none" stroke={GOLD.dd} strokeWidth={3.2} strokeLinecap="round" />
    <Gloss d="M19 46a42 42 0 0 1 22 -28" w={5} />
  </Svg>
);

export const Heart = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[RED]} />
    <Solid d="M60 102C24 79 12 61 12 42C12 25 25 14 39 14C49 14 56 19 60 27C64 19 71 14 81 14C95 14 108 25 108 42C108 61 96 79 60 102Z" s={RED} depth={9} />
    <Path d="M60 102C96 79 108 61 108 42C108 33 104 26 99 21C103 52 88 78 46 92Z" fill={RED.d} opacity={0.35} />
    <Path d="M24 45C22 33 29 25 39 24" fill="none" stroke={color.white} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
    <Dot x={26} y={59} r={4.5} c={color.white} o={0.85} />
  </Svg>
);

const FLAME = 'M63 7C65 27 97 41 97 73C97 94 81 106 60 106C39 106 23 94 23 73C23 58 30 49 36 37C40 46 45 50 50 48C58 43 54 23 63 7Z';
/** One flame for everywhere. */
export const FlameShape = ({ fire = FIRE, core = GOLD }: { fire?: Stuff; core?: Stuff }) => (
  <>
    <Solid d={FLAME} s={fire} soft={5} depth={7} />
    <Path d="M97 73C97 94 81 106 60 106C52 106 45 104 39 101C74 101 86 76 78 34C88 45 97 56 97 73Z" fill={fire.d} opacity={0.6} />
    <Path d="M62 49C65 62 81 68 81 85C81 97 72 104 60 104C48 104 39 97 39 85C39 74 46 70 49 61C54 66 59 62 62 49Z" fill={core.m} stroke={core.m} strokeWidth={3} strokeLinejoin="round" />
    <Path d="M61 73C64 80 70 83 70 91C70 98 66 102 60 102C54 102 50 98 50 91C50 83 58 82 61 73Z" fill={core.hi} />
    <Gloss d="M32 72C31 63 34 57 37 51" w={6} o={0.65} />
  </>
);
export const Flame = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <FlameShape />
  </Svg>
);

/** The flame, safe inside a block of ice. */
export const Freeze = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD, ICE]} />
    <Path d="M18 36L60 56L102 36V84L60 108L18 84Z" fill={ICE.dd} stroke={ICE.dd} strokeWidth={10} strokeLinejoin="round" transform="translate(0 5)" />
    <Facets
      s={ICE}
      of={[
        ['M18 34L60 56V106L18 82Z', 'm'],
        ['M102 34L60 56V106L102 82Z', 'd'],
      ]}
    />
    <Path d="M18 34L60 56L102 34V82L60 106L18 82Z" fill="none" stroke={ICE.m} strokeWidth={10} strokeLinejoin="round" />
    <Path d="M102 34V82L60 106" fill="none" stroke={ICE.d} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <Path d="M60 12L102 34L60 56L18 34Z" fill={ICE.l} stroke={ICE.l} strokeWidth={10} strokeLinejoin="round" />
    <G transform="translate(32 50) scale(0.46)">
      <FlameShape />
    </G>
    <Path d="M18 36L60 58V106L18 82Z" fill={color.white} opacity={0.16} />
    <Path d="M60 9L106 32C108 40 101 45 96 41C94 53 84 54 82 46C77 56 70 58 66 56C62 64 55 62 53 55C47 56 43 52 41 47C38 55 30 52 29 43C22 48 12 42 14 32Z" fill={mix(color.white, 70, ICE.l)} transform="translate(0 2.5)" />
    <Path d="M60 9L106 31C108 38 101 42 96 39C94 50 84 51 82 43C77 53 70 55 66 53C62 60 55 58 53 52C47 53 43 49 41 44C38 51 30 48 29 40C22 45 12 39 14 31Z" fill={color.white} />
    <Path d="M60 15L90 30L60 43L32 30Z" fill={tint(color.brand, 8)} />
    <Gloss d="M23 56V78" w={6} />
    <Dot x={23} y={47} r={3} c={color.white} o={0.8} />
    <Gloss d="M97 60V72" w={4.5} o={0.6} />
    <Spark x={106} y={14} r={10} c={ICE.d} />
    <Spark x={11} y={101} r={7} c={ICE.d} />
  </Svg>
);
