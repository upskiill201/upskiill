/** Pictures of the effects, for cards that can't play them: what bursts on big moments, and what your XP does. */
import type { ReactNode } from 'react';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { FlameShape } from '~/components/prize/Everyday';
import { BLUE, Dot, FIRE, GOLD, Gloss, GREEN, NIGHT, Paint, PURPLE, RED, Shadow, Solid, Spark, VIOLET, face, starPath, type Stuff } from '~/components/prize/kit';
import { color, tint } from '~/theme/tokens';

const BOLT = 'M71 14L29 64H54L45 102L92 47H66L80 14Z';
const Bolt = ({ x, y, k }: { x: number; y: number; k: number }) => (
  <G transform={`translate(${x - 60 * k} ${y - 58 * k}) scale(${k})`}>
    <Path d={BOLT} transform="translate(0 9)" fill={GOLD.dd} stroke={GOLD.dd} strokeWidth={14} strokeLinejoin="round" />
    <Path d={BOLT} fill={GOLD.m} stroke={GOLD.m} strokeWidth={14} strokeLinejoin="round" />
    <Path d="M70 20L42 55" stroke={GOLD.hi} strokeWidth={9} strokeLinecap="round" />
  </G>
);

const Paper = ({ x, y, r, c, w = 12 }: { x: number; y: number; r: number; c: string; w?: number }) => <Rect x={x - w / 2} y={y - w * 0.3} width={w} height={w * 0.6} rx="1.6" fill={c} transform={`rotate(${r} ${x} ${y})`} />;

const Popper = () => (
  <>
    <Shadow rx={26} y={112} />
    <Path d="M66 46C82 40 74 22 92 18M74 58C90 60 88 44 108 48M54 42C52 28 64 24 58 8" stroke={color.wrong} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Path d="M74 58C90 60 88 44 108 48" stroke={color.brand} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Solid d="M44 50L70 76L24 106C18 109 11 102 14 96Z" s={PURPLE} soft={6} depth={5} />
    <Path d="M37 62L58 83L46 91L30 75ZM25 82L38 95L27 102L18 94Z" fill={GOLD.m} />
    <Ellipse cx="57" cy="63" rx="19" ry="8" transform="rotate(45 57 63)" fill={PURPLE.dd} />
    <Gloss d="M39 58L22 90" w={4} o={0.5} />
    <Paper x={40} y={24} r={30} c={color.gold} />
    <Paper x={80} y={34} r={-20} c={color.correct} />
    <Paper x={100} y={30} r={50} c={color.gold} />
    <Paper x={98} y={72} r={12} c={color.purple} />
    <Paper x={76} y={14} r={70} c={color.brand} />
    <Paper x={30} y={40} r={-40} c={color.brand} />
    <Dot x={112} y={64} r={4} c={color.wrong} />
    <Dot x={46} y={10} r={3.6} c={color.correct} />
  </>
);

const Star = ({ x, y, r, s = GOLD }: { x: number; y: number; r: number; s?: Stuff }) => (
  <>
    <Path d={starPath(x, y + r * 0.22, r, 0.54)} fill={s.dd} stroke={s.dd} strokeWidth={r * 0.35} strokeLinejoin="round" />
    <Path d={starPath(x, y, r, 0.54)} fill={s.m} stroke={s.m} strokeWidth={r * 0.35} strokeLinejoin="round" />
    <Path d={`M${x - r * 0.5} ${y - r * 0.1}L${x - r * 0.2} ${y - r * 0.45}`} stroke={s.hi} strokeWidth={r * 0.2} strokeLinecap="round" />
  </>
);
const Tail = ({ id, c }: { id: string; c: string }) => (
  <LinearGradient id={id} x1="1" y1="0" x2="0" y2="1">
    <Stop offset="0" stopColor={c} stopOpacity={0} />
    <Stop offset="1" stopColor={c} stopOpacity={0.95} />
  </LinearGradient>
);
const Shower = () => (
  <>
    <Defs>
      <Tail id="fxTail" c={VIOLET.l} />
    </Defs>
    <Path d="M112 4L34 84L22 70Z" fill="url(#fxTail)" />
    <Path d="M120 44L78 102L66 92Z" fill="url(#fxTail)" />
    <Path d="M72 2L28 36L20 28Z" fill="url(#fxTail)" />
    <Star x={31} y={79} r={19} />
    <Star x={75} y={98} r={13} s={VIOLET} />
    <Star x={25} y={33} r={10} s={BLUE} />
    <Spark x={100} y={28} r={9} c={GOLD.m} />
    <Spark x={98} y={86} r={7} c={VIOLET.m} />
  </>
);

const CUBES: [number, number, number, string][] = [
  [51, 51, 18, color.white], [33, 51, 18, color.gold], [69, 51, 18, color.gold], [51, 33, 18, color.gold], [51, 69, 18, color.gold],
  [21, 21, 14, color.purple], [85, 21, 14, color.green], [21, 85, 14, color.green], [85, 85, 14, color.purple],
  [6, 53, 12, color.brand], [102, 53, 12, color.brand], [54, 3, 12, color.wrong], [54, 105, 12, color.wrong],
  [6, 6, 8, color.gold], [106, 6, 8, color.gold], [6, 106, 8, color.gold], [106, 106, 8, color.gold],
];
const Pixels = () => (
  <>
    {CUBES.map(([x, y, w, c]) => (
      <G key={`${x}-${y}`}>
        <Rect x={x} y={y + w * 0.22} width={w} height={w} fill={NIGHT.m} opacity={0.5} />
        <Rect x={x} y={y} width={w} height={w} fill={c} />
        <Rect x={x} y={y} width={w} height={w * 0.28} fill={color.white} opacity={0.4} />
      </G>
    ))}
  </>
);

const Camera = () => (
  <>
    <Shadow rx={42} />
    <Path d="M60 6L66 22L82 12L78 30L98 28L84 42H36L22 28L42 30L38 12L54 22Z" fill={GOLD.l} stroke={GOLD.l} strokeWidth={4} strokeLinejoin="round" />
    <Rect x="47" y="22" width="26" height="18" rx="5" fill={NIGHT.d} />
    <Rect x="51" y="25" width="18" height="10" rx="3" fill={color.white} />
    <Solid d="M22 44H98V96H22Z" s={NIGHT} soft={14} depth={7} />
    <Path d="M16 52H104V62H16Z" fill={GOLD.m} />
    <Circle cx="60" cy="74" r="25" fill={color.ink} />
    <Circle cx="60" cy="71" r="25" fill={NIGHT.l} />
    <Circle cx="60" cy="71" r="18" fill={color.ink} />
    <Circle cx="60" cy="71" r="12" fill={face(BLUE)} />
    <Dot x={55} y={66} r={4} c={color.white} o={0.9} />
    <Dot x={94} y={74} r={3.6} c={color.wrong} />
  </>
);

/** The bird the legendary effect sends up. Drawn on 120, wings apart so they can beat. */
const WING = 'M66 60C78 36 96 28 118 30C112 38 114 42 108 48C112 50 108 58 100 60C102 64 96 70 88 69C84 74 74 76 66 72Z';
export const PhoenixWing = () => (
  <>
    <Path d={WING} fill={FIRE.d} transform="translate(0 4)" />
    <Path d={WING} fill={FIRE.m} />
    <Path d="M67 62C78 46 90 38 106 36C98 44 90 56 67 70Z" fill={GOLD.m} />
  </>
);
export const PhoenixBody = () => (
  <>
    <Path d="M60 70C50 88 40 98 44 116C50 108 54 106 56 98C56 108 58 114 60 119C62 114 64 108 64 98C66 106 70 108 76 116C80 98 70 88 60 70Z" fill={FIRE.m} />
    <Path d="M60 76C56 90 54 96 60 110C66 96 64 90 60 76Z" fill={GOLD.m} />
    <Path d="M60 22C68 22 73 28 72 36C71 44 76 52 74 64C72 78 64 84 60 86C56 84 48 78 46 64C44 52 49 44 48 36C47 28 52 22 60 22Z" fill={FIRE.l} />
    <Path d="M60 48C66 52 68 60 66 68C64 76 62 80 60 82C58 80 56 76 54 68C52 60 54 52 60 48Z" fill={GOLD.hi} />
    <Path d="M60 22C56 14 60 10 58 3C64 8 64 12 63 16C66 12 69 12 72 10C71 16 68 20 64 23Z" fill={FIRE.m} />
    <Path d="M55.5 38L60 47L64.5 38Z" fill={GOLD.d} />
    <Circle cx="54.5" cy="33" r="3" fill={color.ink} />
    <Circle cx="65.5" cy="33" r="3" fill={color.ink} />
  </>
);
const Phoenix = () => (
  <>
    <PhoenixWing />
    <G transform="translate(120 0) scale(-1 1)">
      <PhoenixWing />
    </G>
    <PhoenixBody />
  </>
);

const Burst = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <G stroke={c} strokeWidth={r * 0.16} strokeLinecap="round">
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      const from = i % 2 ? 0.42 : 0.34;
      const to = i % 2 ? 0.74 : 1;
      return <Path key={i} d={`M${x + Math.cos(a) * r * from} ${y + Math.sin(a) * r * from}L${x + Math.cos(a) * r * to} ${y + Math.sin(a) * r * to}`} />;
    })}
  </G>
);
const Sparkler = () => (
  <>
    <Path d="M54 66L22 116" stroke={NIGHT.m} strokeWidth={6} strokeLinecap="round" />
    <Burst x={56} y={50} r={44} c={GOLD.m} />
    <Burst x={56} y={50} r={26} c={color.wrong} />
    <Circle cx="56" cy="50" r="8" fill={color.white} />
    <Burst x={100} y={92} r={18} c={VIOLET.m} />
    <Burst x={102} y={18} r={14} c={BLUE.m} />
  </>
);

const Sparks = () => (
  <>
    <Bolt x={60} y={56} k={0.72} />
    <Spark x={20} y={28} r={14} c={GOLD.m} />
    <Spark x={104} y={70} r={13} c={GOLD.m} />
    <Spark x={22} y={82} r={10} c={FIRE.l} />
    <Spark x={98} y={22} r={9} c={FIRE.l} />
    <Dot x={34} y={104} r={4} c={GOLD.m} />
    <Dot x={94} y={102} r={5} c={FIRE.l} />
    <Dot x={10} y={56} r={4} c={GOLD.m} />
  </>
);
const Comet = () => (
  <>
    <Defs>
      <LinearGradient id="fxComet" x1="0" y1="1" x2="1" y2="0">
        <Stop offset="0" stopColor={BLUE.m} stopOpacity={0} />
        <Stop offset="1" stopColor={BLUE.m} />
      </LinearGradient>
    </Defs>
    <Path d="M2 118C18 78 40 48 68 26L98 60C74 84 44 102 2 118Z" fill="url(#fxComet)" />
    <Path d="M30 94C42 72 56 56 74 42L86 58C70 74 52 86 30 94Z" fill={color.white} opacity={0.55} />
    <Circle cx="84" cy="43" r="27" fill={tint(color.brand, 30)} />
    <Bolt x={84} y={42} k={0.42} />
    <Spark x={24} y={44} r={10} c={BLUE.m} />
    <Spark x={96} y={96} r={8} c={BLUE.m} />
  </>
);
const Combo = () => (
  <>
    <Shadow rx={34} y={114} />
    {([[GREEN, 80], [PURPLE, 52], [RED, 24]] as [Stuff, number][]).map(([s, y], i) => (
      <G key={y}>
        <Solid d={`M${30 + i * 4} ${y}H${90 + i * 4}V${y + 20}H${30 + i * 4}Z`} s={s} soft={8} depth={6} />
        <G fill={color.white}>
          {Array.from({ length: i + 1 }, (_, k) => (
            <Rect key={k} x={62 + i * 4 - (i + 1) * 8 + k * 16 - 1} y={y + 5} width="10" height="10" rx="2.4" />
          ))}
        </G>
      </G>
    ))}
    <Spark x={18} y={26} r={10} c={GOLD.m} />
    <Spark x={108} y={14} r={8} c={GOLD.m} />
  </>
);

const PICTURES: Record<string, () => ReactNode> = {
  'fx-confetti': Popper,
  'fx-star-shower': Shower,
  'fx-pixel-burst': Pixels,
  'fx-film-flash': Camera,
  'fx-phoenix': Phoenix,
  'fx-anniversary': Sparkler,
  'xpfx-spark': Sparks,
  'xpfx-comet': Comet,
  'xpfx-combo': Combo,
};

export function FxArt({ art, size = 96 }: { art: string; size?: number }) {
  const Picture = PICTURES[art];
  if (!Picture) return null;
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[GOLD, BLUE, FIRE, GREEN, NIGHT, PURPLE, RED, VIOLET]} />
      <Picture />
    </Svg>
  );
}

/** A lick of flame on its own grid, for the phoenix's fire. */
export const Lick = ({ size }: { size: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <FlameShape />
  </Svg>
);
