/** Twelve little worlds, one for each month's badge, set in a thick coloured frame. */
import type { ReactNode } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { color, mix, MONTH, shade, tint } from '~/theme/tokens';
import { Dot, Emblem, FIRE, GOLD, GREEN, GREY, Gloss, NIGHT, Paint, RED, Solid, Spark, ball, face, stuff } from './kit';
import { FlameShape } from './Everyday';

const W = color.white;
const leaf = mix(color.green, 82, color.ink);
const grass = mix(color.correct, 55, color.green);
const bark = mix(GOLD.dd, 70, color.ink);

/** Sky from top to bottom. */
const Sky = ({ id, a, b }: { id: string; a: string; b: string }) => (
  <>
    <Defs>
      <LinearGradient id={id} x1="0" y1="14" x2="0" y2="96" gradientUnits="userSpaceOnUse">
        <Stop offset="0" stopColor={a} />
        <Stop offset="1" stopColor={b} />
      </LinearGradient>
    </Defs>
    <Rect x="-40" y="-50" width="200" height="220" fill={`url(#${id})`} />
  </>
);
const Cloud = ({ x, y, k = 1, o = 1 }: { x: number; y: number; k?: number; o?: number }) => (
  <G transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
    <Path d="M-14 8a7 7 0 0 1 1-14a10 10 0 0 1 18-3a8.5 8.5 0 0 1 9 17Z" fill={tint(color.brand, 24)} transform="translate(0 3)" />
    <Path d="M-14 8a7 7 0 0 1 1-14a10 10 0 0 1 18-3a8.5 8.5 0 0 1 9 17Z" fill={W} />
  </G>
);
const Burst = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <G key={a} transform={`rotate(${a} ${x} ${y})`}>
        <Path d={`M${x} ${y - r * 0.36}V${y - r * 0.78}`} stroke={c} strokeWidth={3.2} strokeLinecap="round" />
        <Circle cx={x} cy={y - r} r={1.9} fill={c} />
      </G>
    ))}
    <Circle cx={x} cy={y} r={2.6} fill={W} />
  </>
);
const Sun = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    {Array.from({ length: 10 }, (_, i) => (
      <Path key={i} d={`M${x - r * 0.2} ${y - r * 1.2}L${x} ${y - r * 1.65}L${x + r * 0.2} ${y - r * 1.2}Z`} transform={`rotate(${i * 36} ${x} ${y})`} fill={GOLD.m} stroke={GOLD.m} strokeWidth={2} strokeLinejoin="round" />
    ))}
    <Circle cx={x} cy={y + 1.6} r={r} fill={GOLD.d} />
    <Circle cx={x} cy={y} r={r} fill={ball(GOLD)} />
  </>
);

const heart = 'M60 74C40 61 34 52 34 42C34 33 41 27 48 27C54 27 58 30 60 35C62 30 66 27 72 27C79 27 86 33 86 42C86 52 80 61 60 74Z';
const pinkHeart = stuff(mix(color.wrong, 78, color.purple));
const tulip = (x: number, y: number, k: number, c: string) => {
  const t = stuff(c);
  return (
    <G key={x} transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d="M0 6V40" stroke={leaf} strokeWidth={4.5} strokeLinecap="round" />
      <Path d="M0 38C-14 34 -17 22 -15 14C-5 17 0 26 0 38Z" fill={grass} />
      <Path d="M0 38C13 35 16 25 15 17C6 20 0 28 0 38Z" fill={leaf} />
      <Path d="M-13 -14L-5 -7L0 -18L5 -7L13 -14C17 2 11 12 0 12C-11 12 -17 2 -13 -14Z" fill={t.d} stroke={t.d} strokeWidth={3} strokeLinejoin="round" transform="translate(0 2)" />
      <Path d="M-13 -14L-5 -7L0 -18L5 -7L13 -14C17 2 11 12 0 12C-11 12 -17 2 -13 -14Z" fill={t.m} stroke={t.m} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M0 -18C6 -8 6 4 0 12C-6 4 -6 -8 0 -18Z" fill={t.l} />
    </G>
  );
};
const book = (y: number, x: number, w: number, c: string) => {
  const b = stuff(c);
  return (
    <G key={y}>
      <Rect x={x} y={y + 2} width={w} height={12} rx={4} fill={b.dd} />
      <Rect x={x + 4} y={y + 2} width={w - 4} height={8} rx={1.5} fill={W} />
      <Path d={`M${x + 8} ${y + 5}H${x + w - 2}M${x + 8} ${y + 8}H${x + w - 2}`} stroke={color.borderStrong} strokeWidth={0.9} />
      <Path d={`M${x + w} ${y + 2}H${x + 5}a4 4 0 0 0 0 8.5H${x + w}v2.5H${x + 4}a6.5 6.5 0 0 1 0 -13.5H${x + w}Z`} fill={b.m} />
    </G>
  );
};

const SCENES: ReactNode[] = [
  // January: fireworks over fresh snow.
  <G key="0">
    <Sky id="m0" a={mix(color.brandDeep, 60, color.ink)} b={color.brand} />
    <Burst x={46} y={40} r={15} c={GOLD.m} />
    <Burst x={75} y={34} r={11} c={tint(color.wrong, 75)} />
    <Burst x={72} y={60} r={8} c={tint(color.green, 75)} />
    <Path d="M20 78C34 66 48 68 60 76C72 66 90 68 100 76V104H20Z" fill={tint(color.brand, 28)} />
    <Path d="M20 84C40 74 62 86 100 78V104H20Z" fill={W} />
    <Dot x={34} y={26} r={1.4} c={W} />
    <Dot x={60} y={24} r={1.4} c={W} />
    <Dot x={88} y={50} r={1.4} c={W} />
  </G>,
  // February: a heart that beats.
  <G key="1">
    <Sky id="m1" a={tint(MONTH[1], 34)} b={tint(MONTH[1], 78)} />
    <G opacity={0.55}>
      <Path d="M36 70c-4-3-6-5-6-7.5a3.2 3.2 0 0 1 6-1a3.2 3.2 0 0 1 6 1c0 2.5-2 4.5-6 7.5ZM86 32c-3-2.5-5-4.4-5-6.4a2.7 2.7 0 0 1 5-.8a2.7 2.7 0 0 1 5 .8c0 2-2 3.9-5 6.4Z" fill={W} />
    </G>
    <Solid d={heart} s={pinkHeart} depth={5} soft={3} />
    <Gloss d="M41 43C41 36 45 33 49 33" w={5} o={0.9} />
    <Dot x={43} y={52} r={2.4} c={W} o={0.9} />
    <Path d="M50 49q3-5 6 0M64 49q3-5 6 0" fill="none" stroke={pinkHeart.dd} strokeWidth={3.2} strokeLinecap="round" />
    <Path d="M56 55q4 5 8 0" fill="none" stroke={pinkHeart.dd} strokeWidth={3.2} strokeLinecap="round" />
  </G>,
  // March: the first shoot.
  <G key="2">
    <Sky id="m2" a={tint(color.brand, 45)} b={tint(color.green, 22)} />
    <Sun x={80} y={36} r={9} />
    <Path d="M20 70C40 60 80 60 100 72V104H20Z" fill={tint(grass, 70)} />
    <Path d="M30 84C36 70 84 70 90 84V104H30Z" fill={bark} />
    <Path d="M36 79C44 71 76 71 84 79" fill="none" stroke={mix(bark, 60, GOLD.d)} strokeWidth={4} strokeLinecap="round" />
    <Path d="M60 75C60 64 59 58 60 50" stroke={leaf} strokeWidth={5.5} strokeLinecap="round" fill="none" />
    <Path d="M60 55C56 36 40 32 32 35C34 50 46 58 60 55Z" fill={GREEN.d} transform="translate(0 2.5)" />
    <Path d="M60 55C56 36 40 32 32 35C34 50 46 58 60 55Z" fill={face(GREEN)} />
    <Path d="M60 50C62 34 74 28 84 32C83 46 72 54 60 50Z" fill={GREEN.d} transform="translate(0 2.5)" />
    <Path d="M60 50C62 34 74 28 84 32C83 46 72 54 60 50Z" fill={GREEN.l} />
    <Path d="M38 39C46 42 52 47 57 53M79 35C72 38 66 43 62 48" stroke={W} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.6} />
  </G>,
  // April: an umbrella, a shower, a rainbow.
  <G key="3">
    <Sky id="m3" a={tint(color.brand, 62)} b={tint(color.brand, 20)} />
    {[color.wrong, color.gold, color.correct, color.indigo].map((c, i) => (
      <Path key={c} d={`M${22 + i * 5} 92A${42 - i * 5} ${42 - i * 5} 0 0 1 ${106 - i * 5} 92`} fill="none" stroke={tint(c, 72)} strokeWidth={5} />
    ))}
    <Cloud x={44} y={31} k={0.95} />
    <Cloud x={79} y={34} k={0.7} />
    {[[36, 47], [48, 44], [84, 48], [74, 45]].map(([x, y]) => (
      <Path key={x} d={`M${x} ${y}c3 4 3 7 0 7s-3-3 0-7Z`} fill={color.brand} />
    ))}
    <Path d="M60 62V82a5 5 0 0 0 10 0" fill="none" stroke={bark} strokeWidth={3.6} strokeLinecap="round" />
    <Path d="M32 68C33 50 46 44 60 44C74 44 87 50 88 68C83 63 76 63 73 68C69 62 51 62 47 68C44 63 37 63 32 68Z" fill={RED.dd} transform="translate(0 2.6)" />
    <Path d="M32 68C33 50 46 44 60 44C74 44 87 50 88 68C83 63 76 63 73 68C69 62 51 62 47 68C44 63 37 63 32 68Z" fill={RED.m} />
    <Path d="M60 44C52 48 47 58 47 68C51 62 69 62 73 68C73 58 68 48 60 44Z" fill={GOLD.m} />
    <Path d="M60 40v4" stroke={bark} strokeWidth={3.6} strokeLinecap="round" />
  </G>,
  // May: tulips wide open.
  <G key="4">
    <Sky id="m4" a={tint(MONTH[4], 52)} b={tint(MONTH[4], 14)} />
    <Cloud x={80} y={30} k={0.6} o={0.9} />
    <Path d="M20 78C44 68 76 70 100 78V104H20Z" fill={tint(grass, 78)} />
    {tulip(42, 53, 0.8, color.gold)}
    {tulip(79, 55, 0.8, MONTH[1])}
    {tulip(60, 46, 1.06, color.wrong)}
    <Path d="M36 33c-3-4-8-3-7 1s5 4 7 1c2 3 6 3 7-1s-4-5-7-1Z" fill={color.indigo} />
    <Path d="M36 32v6" stroke={color.ink} strokeWidth={1.6} strokeLinecap="round" />
  </G>,
  // June: the sun has its shades on.
  <G key="5">
    <Sky id="m5" a={tint(color.brand, 70)} b={tint(color.brand, 18)} />
    <Sun x={60} y={48} r={19} />
    <Path d="M42 44H78" stroke={color.ink} strokeWidth={3.6} strokeLinecap="round" />
    <Path d="M43 43H58V48a7 7 0 0 1 -15 0ZM62 43H77V48a7 7 0 0 1 -15 0Z" fill={color.ink} stroke={color.ink} strokeWidth={2} strokeLinejoin="round" />
    <Path d="M46 46l5 0M65 46l5 0" stroke={W} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
    <Path d="M52 58q8 7 16 0" fill="none" stroke={GOLD.dd} strokeWidth={3.4} strokeLinecap="round" />
    <Path d="M20 78q7-6 14 0t14 0t14 0t14 0t14 0t14 0V104H20Z" fill={color.brand} />
    <Path d="M20 84q7-5 14 0t14 0t14 0t14 0t14 0t14 0V104H20Z" fill={color.brandDeep} />
  </G>,
  // July: a campfire under the stars.
  <G key="6">
    <Sky id="m6" a={mix(color.indigo, 45, color.ink)} b={mix(MONTH[6], 60, color.purple)} />
    {[[38, 34], [52, 27], [80, 32], [86, 48], [34, 52]].map(([x, y]) => (
      <Spark key={x} x={x} y={y} r={3} c={GOLD.hi} />
    ))}
    <Path d="M28 60L38 40L48 60L52 78H24ZM72 64L82 42L94 64L96 78H70Z" fill={mix(color.green, 34, color.ink)} stroke={mix(color.green, 34, color.ink)} strokeWidth={3} strokeLinejoin="round" />
    <Path d="M20 78C44 72 76 72 100 78V104H20Z" fill={mix(color.green, 48, color.ink)} />
    <Ellipse cx="60" cy="80" rx="24" ry="6" fill={GOLD.m} opacity={0.45} />
    <G transform="translate(30.5 27) scale(0.49)">
      <FlameShape />
    </G>
    <Path d="M43 82L77 73M43 73L77 82" stroke={mix(bark, 60, color.ink)} strokeWidth={8} strokeLinecap="round" transform="translate(0 2)" />
    <Path d="M43 82L77 73M43 73L77 82" stroke={GOLD.dd} strokeWidth={7} strokeLinecap="round" />
    <Circle cx="43" cy="82" r="2.2" fill={GOLD.l} />
    <Circle cx="43" cy="73" r="2.2" fill={GOLD.l} />
  </G>,
  // August: under the sea.
  <G key="7">
    <Sky id="m7" a={tint(MONTH[7], 62)} b={mix(MONTH[7], 55, color.brandDeep)} />
    <Path d="M42 8L30 80H44L54 8ZM74 8L82 80H94L84 8Z" fill={W} opacity={0.16} />
    <Path d="M34 92C28 80 40 74 34 62M42 94C38 84 46 78 42 70" fill="none" stroke={GREEN.m} strokeWidth={5} strokeLinecap="round" />
    <Path d="M82 94V74M82 84L74 76M82 80L90 70" fill="none" stroke={tint(color.wrong, 85)} strokeWidth={5.5} strokeLinecap="round" />
    <Path d="M20 88C44 80 76 82 100 88V104H20Z" fill={GOLD.l} />
    <Path d="M38 50L26 40C24 48 24 54 27 62Z" fill={FIRE.d} stroke={FIRE.d} strokeWidth={4} strokeLinejoin="round" />
    <Path d="M36 51C42 36 58 32 70 38C78 42 82 47 83 51C82 57 76 63 68 66C56 69 42 64 36 51Z" fill={FIRE.dd} transform="translate(0 3)" />
    <Path d="M36 51C42 36 58 32 70 38C78 42 82 47 83 51C82 57 76 63 68 66C56 69 42 64 36 51Z" fill={FIRE.m} />
    <Path d="M52 36C56 34 61 34 64 35C59 46 59 57 63 67C59 67 55 67 51 65C47 56 47 45 52 36Z" fill={W} />
    <Path d="M50 37L56 27C62 28 66 31 68 36Z" fill={FIRE.d} stroke={FIRE.d} strokeWidth={2} strokeLinejoin="round" />
    <Circle cx="73" cy="47" r="5" fill={W} />
    <Circle cx="74.2" cy="47.4" r="2.8" fill={color.ink} />
    <Circle cx="75.2" cy="46.2" r="0.9" fill={W} />
    <Path d="M74 57q4 1 6-2" fill="none" stroke={FIRE.dd} strokeWidth={2.2} strokeLinecap="round" />
    {[[88, 40, 3.2], [91, 31, 2.2], [85, 25, 2.8]].map(([x, y, r]) => (
      <Circle key={y} cx={x} cy={y} r={r} fill={W} opacity={0.75} />
    ))}
  </G>,
  // September: back to the books.
  <G key="8">
    <Sky id="m8" a={tint(MONTH[8], 66)} b={tint(MONTH[8], 20)} />
    <Path d="M20 78H100V104H20Z" fill={GOLD.d} />
    <Path d="M20 78H100V82H20Z" fill={GOLD.l} />
    {book(66, 33, 54, color.brand)}
    {book(53, 38, 44, GOLD.d)}
    {book(40, 35, 48, mix(color.green, 90, color.ink))}
    <Path d="M60 26C54 20 45 24 46 32C47 39 53 42 56 41C58 40.4 62 40.4 64 41C67 42 73 39 74 32C75 24 66 20 60 26Z" fill={RED.dd} transform="translate(0 1.5)" />
    <Path d="M60 26C54 20 45 24 46 32C47 39 53 42 56 41C58 40.4 62 40.4 64 41C67 42 73 39 74 32C75 24 66 20 60 26Z" fill={ball(RED)} />
    <Path d="M60 26C60 22 61 19 63 17" stroke={bark} strokeWidth={2.6} strokeLinecap="round" fill="none" />
    <Path d="M62 22C66 16 72 17 74 19C71 24 66 25 62 22Z" fill={GREEN.m} />
  </G>,
  // October: leaves come down.
  <G key="9">
    <Sky id="m9" a={tint(GOLD.d, 56)} b={tint(GOLD.m, 22)} />
    <Path d="M20 78C44 70 76 72 100 80V104H20Z" fill={mix(GOLD.d, 74, GOLD.dd)} />
    <Path d="M56 84C58 72 56 66 55 58L65 58C64 66 63 72 66 84Z" fill={bark} />
    <Path d="M60 66L48 56M61 63L72 54" stroke={bark} strokeWidth={4.5} strokeLinecap="round" />
    {(
      [
        [43, 49, 13, FIRE.d],
        [77, 48, 13, FIRE.dd],
        [60, 51, 13, FIRE.m],
        [50, 36, 13, FIRE.m],
        [70, 36, 13, GOLD.d],
        [60, 30, 10, GOLD.m],
      ] as const
    ).map(([x, y, r, c]) => (
      <Circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={c} />
    ))}
    <Path d="M42 34C45 29 49 27 53 27M36 47C37 43 40 41 43 40" stroke={W} strokeWidth={3.4} strokeLinecap="round" fill="none" opacity={0.55} />
    {(
      [
        [38, 72, 20, FIRE.m],
        [82, 70, -30, GOLD.d],
        [47, 84, 60, FIRE.d],
        [78, 85, 100, GOLD.m],
      ] as const
    ).map(([x, y, r, c]) => (
      <Path key={x} d="M0 -6C5 -3 5 3 0 6C-5 3 -5 -3 0 -6Z" fill={c} transform={`translate(${x} ${y}) rotate(${r})`} />
    ))}
  </G>,
  // November: the flag on the summit.
  <G key="10">
    <Sky id="m10" a={color.indigo} b={tint(GOLD.d, 60)} />
    <Circle cx="82" cy="58" r="11" fill={GOLD.l} />
    <Path d="M14 92L40 50L62 92Z" fill={tint(color.indigo, 62)} />
    <Path d="M28 94L62 36L98 94Z" fill={NIGHT.m} />
    <Path d="M62 36L98 94H66L58 70L66 56Z" fill={NIGHT.dd} />
    <Path d="M62 36L77 60L70 57L65 64L59 57L52 62L47 61Z" fill={W} />
    <Path d="M62 36L77 60L70 57L66 62L66 52Z" fill={tint(color.brand, 24)} />
    <Path d="M62 38V20" stroke={W} strokeWidth={3} strokeLinecap="round" />
    <Path d="M63 20L77 25.5L63 32Z" fill={color.wrong} stroke={color.wrong} strokeWidth={2.6} strokeLinejoin="round" />
    <Cloud x={42} y={68} k={0.62} />
    <Cloud x={84} y={76} k={0.7} />
  </G>,
  // December: a snowman who finished first.
  <G key="11">
    <Sky id="m11" a={mix(color.brand, 60, color.brandDeep)} b={tint(color.brand, 38)} />
    <Path d="M20 80C44 70 76 74 100 80V104H20Z" fill={W} />
    <Circle cx="60" cy="74" r="20" fill={tint(color.brand, 24)} />
    <Circle cx="58.5" cy="72.5" r="18.8" fill={W} />
    <Circle cx="60" cy="46" r="14.5" fill={tint(color.brand, 24)} />
    <Circle cx="59" cy="45" r="13.6" fill={W} />
    <Rect x="45" y="30" width="30" height="5" rx="2.5" fill={color.ink} />
    <Path d="M50 31L49 17H71L70 31Z" fill={color.ink} stroke={color.ink} strokeWidth={3} strokeLinejoin="round" />
    <Path d="M50 27H70" stroke={color.wrong} strokeWidth={4} />
    <Circle cx="54" cy="43" r="2" fill={color.ink} />
    <Circle cx="66" cy="43" r="2" fill={color.ink} />
    <Path d="M60 46L72 49L60 50.5Z" fill={FIRE.m} stroke={FIRE.m} strokeWidth={1.6} strokeLinejoin="round" />
    <Path d="M54 52q5 4 10 0" fill="none" stroke={color.ink} strokeWidth={2} strokeLinecap="round" />
    <Path d="M47 58Q60 65 73 58" fill="none" stroke={color.wrong} strokeWidth={6.5} strokeLinecap="round" />
    <Circle cx="60" cy="73" r="8.5" fill={GOLD.dd} />
    <Circle cx="60" cy="71.8" r="8.4" fill={ball(GOLD)} />
    <Emblem y={71.6} r={3.6} s={GOLD} />
    {[[34, 30], [40, 48], [86, 34], [80, 54], [32, 64], [90, 62], [78, 24]].map(([x, y]) => (
      <Circle key={y} cx={x} cy={y} r={1.9} fill={W} />
    ))}
  </G>,
];

/** How far each scene steps back, and down, to sit whole in its window. */
const FIT: [number, number][] = [[0.92, 2], [0.7, 4], [0.84, 3], [0.84, 4], [0.82, 7], [0.76, 1], [0.84, 3], [0.8, 1], [0.8, 5], [0.84, 3], [0.82, 6], [0.8, 7]];

const FRAME = 'M60 12L98 34V78L60 100L22 78V34Z';
const WINDOW = 'M60 21L90 38.5V73.5L60 91L30 73.5V38.5Z';

export function MonthScene({ month, earned = true, size = 96 }: { month: number; earned?: boolean; size?: number }) {
  const s = earned ? stuff(MONTH[month]) : GREY;
  return (
    <Svg viewBox="0 0 120 124" width={size} height={(size * 124) / 120}>
      <Paint of={[s, GOLD, FIRE, GREEN, RED, pinkHeart]} />
      <Defs>
        <ClipPath id="monthWindow">
          <Path d={WINDOW} />
        </ClipPath>
      </Defs>
      <Solid d={FRAME} s={s} soft={12} depth={9} />
      <Path d={FRAME} fill="none" stroke={s.hi} strokeWidth={2} strokeLinejoin="round" opacity={0.55} />
      <Path d={WINDOW} fill={s.dd} stroke={s.dd} strokeWidth={5} strokeLinejoin="round" />
      <G clipPath="url(#monthWindow)" opacity={earned ? 1 : 0.35}>
        <G transform={`translate(${60 - 60 * FIT[month][0]} ${60 - 60 * FIT[month][0] + FIT[month][1]}) scale(${FIT[month][0]})`}>{SCENES[month]}</G>
      </G>
      <Path d="M22 45V34L35 26.5" fill="none" stroke={W} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      <Path d="M10 92H30V112H10L17 102ZM110 92H90V112H110L103 102Z" fill={s.dd} stroke={s.dd} strokeWidth={3} strokeLinejoin="round" />
      <Rect x="20" y="88" width="80" height="22" rx="6" fill={shade(s.dd, 84)} />
      <Rect x="20" y="85" width="80" height="22" rx="6" fill={s.m} />
      <Rect x="20" y="85" width="80" height="9" rx="4.5" fill={W} opacity={0.22} />
    </Svg>
  );
}
