/** Things you earn: the top three medals, the Streak Society crest, the perfect-lesson star, and a chest. */
import { createContext, useContext } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { color, mix } from '~/theme/tokens';
import { FlameShape } from './Everyday';
import { BLUE, BRONZE, Dot, FIRE, GOLD, GREY, Gloss, Laurel, NIGHT, PURPLE, Paint, RED, SILVER, Shadow, Solid, Spark, ball, face, round, starPath, stuff, VIOLET, type Stuff } from './kit';

const DIGIT = { 1: 'M51 43L61 35V67', 2: 'M49 43C50 32 71 32 71 44C71 52 56 57 49 66H72', 3: 'M49 38C56 31 70 34 69 42C68 49 60 50 57 50C62 50 71 51 71 58C71 68 55 70 48 62' } as const;
const METAL: Record<1 | 2 | 3, [Stuff, Stuff]> = { 1: [GOLD, RED], 2: [SILVER, BLUE], 3: [BRONZE, stuff(color.green)] };

export function RankMedal({ rank, size = 96 }: { rank: 1 | 2 | 3; size?: number }) {
  const [m, r] = METAL[rank];
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[m, r]} />
      <Path d="M38 74L24 108L41 104L51 116L62 82ZM82 74L96 108L79 104L69 116L58 82Z" fill={r.dd} stroke={r.dd} strokeWidth={4} strokeLinejoin="round" transform="translate(0 2)" />
      <Path d="M38 74L24 108L41 104L51 116L62 82Z" fill={r.m} stroke={r.m} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M82 74L96 108L79 104L69 116L58 82Z" fill={r.d} stroke={r.d} strokeWidth={4} strokeLinejoin="round" />
      <Solid d={starPath(60, 50, 45, 0.9, 12)} s={m} soft={5} depth={7} />
      <Circle cx="60" cy="49" r="32" fill={m.dd} opacity={0.65} />
      <Circle cx="60" cy="51.5" r="31" fill={ball(m)} />
      <Path d={DIGIT[rank]} fill="none" stroke={m.dd} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2.5)" />
      <Path d={DIGIT[rank]} fill="none" stroke={color.white} strokeWidth={9.5} strokeLinecap="round" strokeLinejoin="round" />
      <Gloss d="M24 41C27 30 34 22 43 18" w={4.5} />
    </Svg>
  );
}

const SHIELD = 'M60 28L94 37V66C94 87 78 99 60 107C42 99 26 87 26 66V37Z';
const INNER = 'M60 37L86 44V66C86 81 74 90 60 97C46 90 34 81 34 66V44Z';

export function SocietyCrest({ on = true, size = 96 }: { on?: boolean; size?: number }) {
  const rim = on ? GOLD : GREY;
  const field = on ? PURPLE : { ...GREY, m: GREY.d, l: GREY.m, d: GREY.dd };
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[rim, field, FIRE, GOLD]} />
      <Laurel s={rim} y={6} />
      <Solid d={SHIELD} s={rim} soft={6} depth={6} />
      <Path d={INNER} fill={rim.dd} />
      <Path d={INNER} fill={face(field)} transform="translate(0 2)" />
      <Path d="M60 39L86 46V66C86 81 74 90 60 99Z" fill={field.d} opacity={0.5} />
      {on ? (
        <G transform="translate(33 40) scale(0.45)">
          <FlameShape />
        </G>
      ) : (
        <>
          <Path d="M52 66V58a8 8 0 0 1 16 0V66" fill="none" stroke={color.white} strokeWidth={5} />
          <Rect x="46" y="64" width="28" height="22" rx="7" fill={color.white} />
          <Circle cx="60" cy="74" r="3.5" fill={GREY.dd} />
        </>
      )}
      <Path d="M39 31L34 9L48 18L60 4L72 18L86 9L81 31a21 5 0 0 1 -42 0Z" fill={rim.dd} stroke={rim.dd} strokeWidth={4} strokeLinejoin="round" transform="translate(0 3)" />
      <Path d="M39 31L34 9L48 18L60 4L72 18L86 9L81 31a21 5 0 0 1 -42 0Z" fill={round(rim)} stroke={rim.m} strokeWidth={4} strokeLinejoin="round" />
      <Dot x={60} y={27} r={4} c={on ? RED.m : color.white} />
      <Dot x={47} y={26} r={2.6} c={on ? BLUE.l : color.white} />
      <Dot x={73} y={26} r={2.6} c={on ? BLUE.l : color.white} />
    </Svg>
  );
}

/** 100%: every answer right. */
export const PerfectStar = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[GOLD, PURPLE]} />
    <Solid d={starPath(60, 56, 46, 0.56)} s={GOLD} soft={15} depth={8} />
    <Path d={`M60 10L60 56L${(60 + 46 * 0.951).toFixed(1)} ${(56 - 46 * 0.309).toFixed(1)}L75 35Z`} fill={color.white} opacity={0.25} />
    <Gloss d="M55 20L46 37L31 40" w={5.5} />
    <Path d="M6 66L20 62V88H6L12 77ZM114 66L100 62V88H114L108 77Z" fill={PURPLE.dd} stroke={PURPLE.dd} strokeWidth={4} strokeLinejoin="round" />
    <Rect x="14" y="57" width="92" height="33" rx="10" fill={PURPLE.dd} />
    <Rect x="14" y="52" width="92" height="33" rx="10" fill={face(PURPLE)} />
    <Path d="M24 63L29 59V77" fill="none" stroke={color.white} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
    <Ellipse cx="43.5" cy="68" rx="6" ry="9" fill="none" stroke={color.white} strokeWidth={5.5} />
    <Ellipse cx="63" cy="68" rx="6" ry="9" fill="none" stroke={color.white} strokeWidth={5.5} />
    <Path d="M93 60L80 77" stroke={color.white} strokeWidth={4.5} strokeLinecap="round" />
    <Circle cx="80" cy="62.5" r="3.4" fill="none" stroke={color.white} strokeWidth={3.4} />
    <Circle cx="93.5" cy="74.5" r="3.4" fill="none" stroke={color.white} strokeWidth={3.4} />
    <Spark x={101} y={20} r={9} c={GOLD.m} />
    <Spark x={16} y={24} r={7} c={GOLD.m} />
  </Svg>
);

/** What a chest is made of. The free ones are blue and gold; the shop sells three more. */
export const ChestSkin = createContext({ body: BLUE, trim: GOLD });
export type ChestTier = 'BRONZE' | 'SILVER' | 'GOLD';
export const CHEST_SKIN: Record<ChestTier, { body: Stuff; trim: Stuff }> = {
  BRONZE: { body: stuff(mix(color.green, 52, color.ink)), trim: BRONZE },
  SILVER: { body: VIOLET, trim: SILVER },
  GOLD: { body: RED, trim: GOLD },
};

const LID = 'M15 56V46C15 27 28 17 46 17H74C92 17 105 27 105 46V56Z';
export function Lock({ y = 48 }: { y?: number }) {
  const { trim } = useContext(ChestSkin);
  return (
  <G transform={`translate(0 ${y - 48})`}>
    <Rect x="45" y="48" width="30" height="33" rx="9" fill={trim.dd} />
    <Rect x="45" y="44" width="30" height="33" rx="9" fill={face(trim)} />
    <Path d="M63 50L52 62H59L56 72L68 58H61Z" fill={trim.dd} stroke={trim.dd} strokeWidth={2.4} strokeLinejoin="round" />
    <Gloss d="M49 60V53a4 4 0 0 1 4-4" w={2.8} />
  </G>
  );
}
export function Box() {
  const { body, trim } = useContext(ChestSkin);
  return (
  <>
    <Rect x="17" y="60" width="86" height="46" rx="10" fill={body.dd} />
    <Rect x="17" y="54" width="86" height="46" rx="10" fill={face(body)} />
    <Path d="M17 62H103V70H17Z" fill={body.dd} opacity={0.4} />
    {[26, 82].map((x) => (
      <G key={x}>
        <Rect x={x} y="58" width="12" height="48" rx="3" fill={trim.dd} />
        <Rect x={x} y="56" width="12" height="44" rx="3" fill={trim.m} />
        <Rect x={x + 1.5} y="58" width="3" height="40" rx="1.5" fill={trim.hi} />
        <Dot x={x + 6.5} y={92} r={2.2} c={trim.dd} />
      </G>
    ))}
    <Rect x="12" y="55" width="96" height="11" rx="5.5" fill={trim.dd} />
    <Rect x="12" y="52" width="96" height="11" rx="5.5" fill={face(trim)} />
  </>
  );
}
export function Lid({ lit }: { lit?: boolean }) {
  const { body, trim } = useContext(ChestSkin);
  return (
  <>
    <Defs>
      <ClipPath id="chestLid">
        <Path d={LID} />
      </ClipPath>
    </Defs>
          <Path d={LID} fill={face(body)} />
          <G clipPath="url(#chestLid)">
            <Path d="M15 46C15 27 28 17 46 17H74C92 17 105 27 105 46C98 34 88 30 74 30H46C32 30 22 34 15 46Z" fill={body.l} opacity={0.7} />
            {[26, 82].map((x) => (
              <G key={x}>
                <Rect x={x} y="10" width="12" height="50" fill={trim.m} />
                <Rect x={x + 1.5} y="10" width="3" height="50" fill={trim.hi} />
                <Rect x={x + 10} y="10" width="2" height="50" fill={trim.d} />
              </G>
            ))}
          </G>
          {lit && <Rect x="18" y="51" width="84" height="5" rx="2.5" fill={trim.hi} />}
          <Rect x="12" y="49" width="96" height="10" rx="5" fill={face(trim)} />
          <Path d="M14 59H106" stroke={lit ? color.white : trim.dd} strokeWidth={lit ? 3.6 : 2.4} strokeLinecap="round" />
          <Gloss d="M46 23H72" w={5} o={0.7} />
  </>
  );
}
/** The inside of the lid, standing up behind the coins. */
export function LidBack() {
  const { body, trim } = useContext(ChestSkin);
  return (
  <>
          <Path d="M18 50L24 14C26 8 32 6 38 6H82C88 6 94 8 96 14L102 50Z" fill={body.dd} stroke={trim.m} strokeWidth={6} strokeLinejoin="round" />
          <Path d="M25 48L30 18C31 14 34 13 38 13H82C86 13 89 14 90 18L95 48Z" fill={NIGHT.dd} />
          <Path d="M60 60L26 12H44ZM60 60L52 6H68ZM60 60L94 12H76Z" fill={body.m} opacity={0.55} />
  </>
  );
}
export const CoinHeap = () => (
  <>
    {/* Fills the chest below the rim when the heap jumps. */}
    <Rect x="25" y="48" width="70" height="24" fill={GOLD.dd} />
          {(
            [
              [34, 48, 10],
              [86, 48, 10],
              [47, 41, 11],
              [73, 41, 11],
              [60, 35, 12],
              [60, 50, 12],
            ] as const
          ).map(([x, y, r]) => (
            <G key={`${x}${y}`}>
              <Circle cx={x} cy={y + 2.5} r={r} fill={GOLD.dd} />
              <Circle cx={x} cy={y} r={r} fill={ball(GOLD)} />
              <Circle cx={x} cy={y} r={r * 0.62} fill="none" stroke={GOLD.d} strokeWidth={2} />
            </G>
          ))}
  </>
);

export function ChestArt({ state, size = 96 }: { state: 'locked' | 'ready' | 'open'; size?: number }) {
  const { body, trim } = useContext(ChestSkin);
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[GOLD, body, trim, NIGHT]} />
      <Defs>
        <RadialGradient id="chestGlow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0.55" stopColor={GOLD.m} stopOpacity="0.75" />
          <Stop offset="1" stopColor={GOLD.m} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      {state === 'ready' && <Circle cx="60" cy="60" r="60" fill="url(#chestGlow)" />}
      <Shadow rx={46} y={110} />
      {state === 'open' ? (
        <>
          <LidBack />
          <CoinHeap />
          <Box />
          <Lock y={54} />
          <Spark x={60} y={14} r={10} />
          <Spark x={34} y={26} r={7} />
          <Spark x={88} y={26} r={7} />
        </>
      ) : (
        <>
          <Box />
          <Lid lit={state === 'ready'} />
          <Lock />
          {state === 'ready' && (
            <>
              <Spark x={14} y={24} r={10} c={GOLD.m} />
              <Spark x={107} y={18} r={12} c={GOLD.m} />
              <Spark x={110} y={78} r={7} c={GOLD.m} />
            </>
          )}
        </>
      )}
    </Svg>
  );
}
