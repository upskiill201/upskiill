/**
 * Award medals. Each family has its own shape and its own object standing out
 * of it, and every level is a richer medal: bronze, silver, gold, laurels,
 * then a crown. The plaque says what it took.
 */
import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Txt } from '~/components/Txt';
import { color, mix } from '~/theme/tokens';
import { Bolt, FlameShape } from './Everyday';
import { BLUE, BRONZE, Dot, FIRE, GOLD, GREEN, GREY, Gloss, Laurel, NIGHT, Paint, PURPLE, RED, SILVER, Solid, Spark, ball, face, round, starPath, stuff, type Stuff } from './kit';

export type AwardId = 'novice' | 'wildfire' | 'sage' | 'champion' | 'sharpshooter' | 'explorer' | 'marathon' | 'helper';
export type Grade = 1 | 2 | 3 | 4 | 5;

const PINK = stuff(mix(color.wrong, 55, color.purple));
const CORAL = stuff(mix(color.amber, 55, color.wrong));
const TEAL = stuff(mix(color.green, 52, color.brand));
const PAPER: Stuff = { hi: color.white, l: color.white, m: mix(color.white, 82, color.brand), d: mix(color.white, 60, color.brand), dd: mix(color.brandDeep, 70, color.ink) };
/** Locked: everything turns to pale stone. */
const STONE: Stuff = { ...GREY, m: GREY.d, l: GREY.m, d: GREY.dd };

const poly = (n: number, r: number, turn = 0) =>
  `${Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2 + turn;
    return `${i ? 'L' : 'M'}${(60 + r * Math.cos(a)).toFixed(2)} ${(58 + r * Math.sin(a)).toFixed(2)}`;
  }).join('')}Z`;
const circle = (r: number) => `M${60 - r} 58a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

type Look = { rim: string; soft: number; field: Stuff; tone: string };
export const AWARD_LOOK: Record<AwardId, Look> = {
  novice: { rim: starPath(60, 58, 42, 0.88, 10), soft: 7, field: BLUE, tone: color.brand },
  wildfire: { rim: poly(6, 41), soft: 10, field: NIGHT, tone: color.wrong },
  sage: { rim: poly(8, 43, Math.PI / 8), soft: 7, field: PURPLE, tone: color.purple },
  champion: { rim: 'M60 18L96 28V60C96 80 80 93 60 101C40 93 24 80 24 60V28Z', soft: 8, field: GREEN, tone: color.green },
  sharpshooter: { rim: circle(43), soft: 4, field: BLUE, tone: color.brand },
  explorer: { rim: poly(4, 45), soft: 17, field: TEAL, tone: TEAL.m },
  marathon: { rim: poly(5, 43), soft: 12, field: CORAL, tone: CORAL.m },
  helper: { rim: starPath(60, 58, 41, 0.84, 7), soft: 14, field: PINK, tone: PINK.m },
};

type On = (s: Stuff) => Stuff;

/** Two leaves pushing out of the earth. */
const Sprout = ({ on }: { on: On }) => {
  const leaf = on(stuff(color.correct));
  const pot = on(CORAL);
  return (
    <>
      <Path d="M60 84C60 70 60 62 60 52" stroke={leaf.dd} strokeWidth={8} strokeLinecap="round" />
      <Path d="M58.5 82C58.5 70 59 62 59 52" stroke={leaf.d} strokeWidth={5} strokeLinecap="round" />
      <Solid d="M60 58C36 60 28 46 28 30C46 28 60 36 60 58Z" s={leaf} soft={4} depth={5} />
      <Solid d="M61 50C62 30 74 20 92 22C94 40 82 52 61 50Z" s={leaf} soft={4} depth={5} />
      <Gloss d="M34 36C42 37 48 42 52 48M68 43C72 35 78 31 85 29" w={3.4} />
      <Path d="M36 78H84L80 96C79 100 76 102 72 102H48C44 102 41 100 40 96Z" fill={round(pot)} />
      <Rect x="32" y="74" width="56" height="13" rx="6.5" fill={pot.dd} />
      <Rect x="32" y="70" width="56" height="13" rx="6.5" fill={face(pot)} />
    </>
  );
};

const Book = ({ on }: { on: On }) => {
  const cover = on(BLUE);
  const page = on(PAPER);
  const mark = on(GOLD);
  return (
    <>
      <Solid d="M60 44C50 36 36 34 24 37V80C36 77 50 79 60 87C70 79 84 77 96 80V37C84 34 70 36 60 44Z" s={cover} soft={7} depth={7} />
      <Path d="M60 43C51 35 40 33 28 35V75C40 73 51 75 60 82Z" fill={page.l} />
      <Path d="M60 43C69 35 80 33 92 35V75C80 73 69 75 60 82Z" fill={page.m} />
      <Path d="M60 43C57 40 54 38 51 37V76C54 77 57 79 60 82ZM60 43C63 40 66 38 69 37V76C66 77 63 79 60 82Z" fill={page.d} opacity={0.55} />
      <Path d="M34 45C39 45 43 46 47 48M34 54C39 54 43 55 47 57M34 63C39 63 43 64 47 66" fill="none" stroke={page.d} strokeWidth={3.6} strokeLinecap="round" />
      <Path d={starPath(80, 55, 10, 0.52)} transform="translate(0 2.4)" fill={mark.dd} stroke={mark.dd} strokeWidth={4} strokeLinejoin="round" />
      <Path d={starPath(80, 55, 10, 0.52)} fill={mark.m} stroke={mark.m} strokeWidth={4} strokeLinejoin="round" />
    </>
  );
};

const Target = ({ on }: { on: On }) => {
  const red = on(RED);
  const white = on(PAPER);
  const shaft = on(GOLD);
  const wing = on(BLUE);
  return (
    <>
      <Circle cx="57" cy="66" r="31" fill={red.dd} />
      <Circle cx="57" cy="61" r="31" fill={face(red)} />
      <Circle cx="57" cy="61" r="22.5" fill={white.l} />
      <Circle cx="57" cy="61" r="14.5" fill={red.m} />
      <Circle cx="57" cy="61" r="6.5" fill={white.l} />
      <Gloss d="M31.5 55A27 27 0 0 1 44 38" w={4} />
      <Path d="M58 63L92 30" stroke={shaft.dd} strokeWidth={9} strokeLinecap="round" />
      <Path d="M57 61L92 27" stroke={shaft.m} strokeWidth={6} strokeLinecap="round" />
      <Path d="M84 35L86 18L98 7L99 21L113 22L102 34Z" transform="translate(0 4)" fill={wing.dd} stroke={wing.dd} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M84 35L86 18L98 7L99 21Z" fill={wing.l} stroke={wing.l} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M84 35L102 34L113 22L99 21Z" fill={wing.m} stroke={wing.m} strokeWidth={4} strokeLinejoin="round" />
    </>
  );
};

const Compass = ({ on }: { on: On }) => {
  const brass = on(GOLD);
  const dial = on(PAPER);
  const north = on(RED);
  const south = on(BLUE);
  return (
    <>
      <Rect x="53" y="15" width="14" height="14" rx="5" fill={brass.dd} />
      <Circle cx="60" cy="65" r="34" fill={brass.dd} />
      <Circle cx="60" cy="59" r="34" fill={round(brass)} />
      <Circle cx="60" cy="59" r="26" fill={brass.dd} opacity={0.7} />
      <Circle cx="60" cy="61" r="25" fill={ball(dial)} />
      {[0, 90, 180, 270].map((a) => (
        <Path key={a} d="M60 39.5V44" transform={`rotate(${a} 60 61)`} stroke={dial.dd} strokeWidth={3.6} strokeLinecap="round" />
      ))}
      <G transform="rotate(38 60 61)">
        <Path d="M60 41L68 61H52Z" fill={north.m} stroke={north.m} strokeWidth={2.4} strokeLinejoin="round" />
        <Path d="M60 41L68 61H60Z" fill={north.d} />
        <Path d="M60 81L68 61H52Z" fill={south.m} stroke={south.m} strokeWidth={2.4} strokeLinejoin="round" />
        <Path d="M60 81L68 61H60Z" fill={south.d} />
      </G>
      <Circle cx="60" cy="61" r="4.6" fill={brass.hi} />
      <Gloss d="M31 52A30 30 0 0 1 44 34" w={4} />
    </>
  );
};

/** A running shoe at full speed. */
const Shoe = ({ on }: { on: On }) => {
  const body = on(BLUE);
  const sole = on(PAPER);
  const flash = on(GOLD);
  return (
    <G transform="rotate(-12 60 62)">
      <Path d="M8 44H24M4 57H20M10 70H22" stroke={sole.l} strokeWidth={5.5} strokeLinecap="round" opacity={0.9} />
      <Path d="M30 72H102C108 72 109 80 105 84C103 87 99 88 94 88H38C31 88 28 82 30 72Z" fill={sole.dd} transform="translate(0 4)" />
      <Solid d="M33 36C39 41 49 41 55 34C62 46 72 54 88 57C99 59 103 64 103 74H31C29 60 30 47 33 36Z" s={body} soft={5} depth={4} />
      <Path d="M28 70H104C107 76 104 84 95 84H38C31 84 27 78 28 70Z" fill={sole.l} />
      <Path d="M28 76H105C104 81 101 84 95 84H38C32 84 28 81 28 76Z" fill={sole.d} opacity={0.6} />
      <Path d="M44 66C52 66 62 62 66 54L74 60C68 68 56 72 44 71Z" fill={flash.m} stroke={flash.m} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M62 43L54 50M70 49L62 56" stroke={sole.l} strokeWidth={4.4} strokeLinecap="round" />
      <Gloss d="M36 44C35 50 35 55 35 60" w={4} />
    </G>
  );
};

/** Someone's answer, sent with love. */
const Bubble = ({ on }: { on: On }) => {
  const back = on(GOLD);
  const front = on(PAPER);
  const heart = on(RED);
  return (
    <>
      <Solid d="M66 28H92C98 28 101 31 101 37V53C101 59 98 62 92 62V71L82 62H66Z" s={back} soft={5} depth={5} />
      <Solid d="M31 36H74C81 36 85 40 85 47V70C85 77 81 81 74 81H54L40 93V81H31C24 81 20 77 20 70V47C20 40 24 36 31 36Z" s={front} soft={5} depth={6} />
      <Path d="M53 76C40 68 36 62 36 55C36 49 40 45 45 45C49 45 52 47 53 50C54 47 57 45 61 45C66 45 70 49 70 55C70 62 66 68 53 76Z" fill={heart.dd} transform="translate(0 3)" />
      <Path d="M53 76C40 68 36 62 36 55C36 49 40 45 45 45C49 45 52 47 53 50C54 47 57 45 61 45C66 45 70 49 70 55C70 62 66 68 53 76Z" fill={face(heart)} />
      <Gloss d="M41 56C41 52 43 50.5 45.5 50" w={3.6} />
    </>
  );
};

const FLAME_SIZE: Record<Grade, number> = { 1: 0.56, 2: 0.64, 3: 0.72, 4: 0.8, 5: 0.86 };

const EMBLEM: Record<AwardId, (on: On, g: Grade) => ReactNode> = {
  novice: (on) => <Sprout on={on} />,
  wildfire: (on, g) => {
    const k = FLAME_SIZE[g];
    return (
      <G transform={`translate(${60 - 60 * k} ${94 - 108 * k}) scale(${k})`}>
        <FlameShape fire={on(FIRE)} core={on(GOLD)} />
      </G>
    );
  },
  sage: (on) => (
    <G transform="translate(8 5) scale(0.86)">
      <Bolt s={on(GOLD)} />
    </G>
  ),
  champion: (on) => (
    <G transform="translate(8 8) scale(0.87)">
      <Book on={on} />
    </G>
  ),
  sharpshooter: (on) => <Target on={on} />,
  explorer: (on) => <Compass on={on} />,
  marathon: (on) => (
    <G transform="translate(7 8) scale(0.9)">
      <Shoe on={on} />
    </G>
  ),
  helper: (on) => (
    <G transform="translate(9 9) scale(0.85)">
      <Bubble on={on} />
    </G>
  ),
};

const METAL: Record<Grade, Stuff> = { 1: BRONZE, 2: SILVER, 3: GOLD, 4: GOLD, 5: GOLD };
const CROWN = 'M42 20L37 1L50 9L60 -4L70 9L83 1L78 20Z';

interface AwardProps {
  id: AwardId;
  grade: Grade;
  size: number;
  /** Not won yet: the same medal, in stone. */
  locked?: boolean;
  /** What it took, on the plaque. */
  mark?: string;
}

export const Award = memo(function Award({ id, grade, size, locked = false, mark }: AwardProps) {
  const look = AWARD_LOOK[id];
  const on: On = (s) => (!locked ? s : s === RED || s === PAPER ? STONE : GREY);
  const metal = locked ? GREY : METAL[grade];
  const field = locked ? STONE : look.field;
  const gem = locked ? STONE : RED;
  const plaque = locked ? STONE : id === 'wildfire' ? RED : look.field;
  return (
    <View style={{ width: size, height: size * 1.1 }} accessible={false}>
      <Svg viewBox="-4 -8 128 140.8" width={size} height={size * 1.1}>
        <Paint of={locked ? [GREY, STONE] : [metal, field, FIRE, GOLD, RED, BLUE, PAPER, CORAL, stuff(color.correct), SILVER]} />
        {grade >= 4 && (
          <G transform="translate(60 62) scale(1.14) translate(-60 -62)">
            <Laurel s={metal} y={4} />
          </G>
        )}
        <G transform={grade >= 4 ? 'translate(60 60) scale(0.92) translate(-60 -60)' : undefined}>
          <Solid d={look.rim} s={metal} soft={look.soft} depth={8} />
          {/* The sunk field: an inner edge in shadow, then the colour. */}
          <G transform="translate(60 58) scale(0.8) translate(-60 -58)">
            <Path d={look.rim} fill={metal.dd} stroke={metal.dd} strokeWidth={look.soft} strokeLinejoin="round" opacity={0.75} />
            <Path d={look.rim} fill={face(field)} stroke={face(field)} strokeWidth={look.soft} strokeLinejoin="round" transform="translate(60 60) scale(0.97) translate(-60 -57)" />
          </G>
          {EMBLEM[id](on, grade)}
        </G>
        {grade === 5 && (
          <G transform="translate(0 4)">
            <Path d={CROWN} fill={metal.dd} stroke={metal.dd} strokeWidth={5} strokeLinejoin="round" transform="translate(0 4)" />
            <Path d={CROWN} fill={face(metal)} stroke={metal.m} strokeWidth={5} strokeLinejoin="round" />
            <Dot x={60} y={12} r={4} c={gem.m} />
            <Dot x={48} y={14} r={2.8} c={locked ? color.white : BLUE.l} />
            <Dot x={72} y={14} r={2.8} c={locked ? color.white : BLUE.l} />
          </G>
        )}
        <Path d="M22 104L8 108L14 117L8 126L26 123ZM98 104L112 108L106 117L112 126L94 123Z" fill={plaque.dd} stroke={plaque.dd} strokeWidth={3} strokeLinejoin="round" />
        <Rect x="20" y="102" width="80" height="26" rx="9" fill={plaque.dd} />
        <Rect x="20" y="98" width="80" height="26" rx="9" fill={face(plaque)} stroke={metal.m} strokeWidth={3} />
        {!mark && <Path d={starPath(60, 111, 8, 0.52)} fill={color.white} stroke={color.white} strokeWidth={3} strokeLinejoin="round" />}
        {!locked && grade >= 3 && (
          <>
            <Spark x={12} y={22} r={8} c={GOLD.m} />
            <Spark x={111} y={78} r={6} c={GOLD.m} />
          </>
        )}
      </Svg>
      {mark && (
        <View style={[styles.mark, { top: size * 0.828, height: size * 0.203 }]}>
          <Txt size={size * 0.155} weight="display" center leading={1.2} color={color.white} maxFontSizeMultiplier={1}>
            {mark}
          </Txt>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({ mark: { position: 'absolute', left: 0, right: 0, alignItems: 'center', justifyContent: 'center' } });
