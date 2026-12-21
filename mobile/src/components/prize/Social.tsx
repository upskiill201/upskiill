/** The friends set: the campfire, the squad's tent, crossed pencils for a duel, and the popper you cheer with. */
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { color, mix, tint } from '~/theme/tokens';
import { FlameShape } from './Everyday';
import { BLUE, BRONZE, face, FIRE, Gloss, GOLD, GREEN, GREY, Paint, PURPLE, RED, round, Shadow, SILVER, Solid, type Stuff } from './kit';

/** One log lying down, its cut end facing us. */
const Log = ({ flip }: { flip?: boolean }) => (
  <G transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
    <Path d="M14 86L88 106" stroke={BRONZE.dd} strokeWidth={17} strokeLinecap="round" transform="translate(0 4)" />
    <Path d="M14 86L88 106" stroke={BRONZE.d} strokeWidth={17} strokeLinecap="round" />
    <Path d="M18 83L84 101" stroke={BRONZE.m} strokeWidth={6} strokeLinecap="round" />
    <Circle cx="15" cy="87" r="8.4" fill={BRONZE.l} stroke={BRONZE.dd} strokeWidth={2} />
    <Circle cx="15" cy="87" r="3.6" fill="none" stroke={BRONZE.m} strokeWidth={2} />
  </G>
);

/** Only the wood, for a fire whose flame moves by itself. */
export const Logs = ({ size }: { size: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    {[8, 30, 90, 112].map((x, i) => (
      <Ellipse key={x} cx={x} cy={i % 3 ? 110 : 104} rx={10} ry={7} fill={mix(color.textMuted, 70, color.ink)} />
    ))}
    <Log />
    <Log flip />
  </Svg>
);

export const Fire = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[FIRE, GOLD]} />
    <Shadow rx={50} />
    <G transform="translate(12 -6) scale(0.8)">
      <FlameShape />
    </G>
    <Log />
    <Log flip />
  </Svg>
);

export const Tent = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[GREEN, GOLD, RED]} />
    <Shadow rx={52} y={108} />
    <Path d="M60 20V8" stroke={BRONZE.d} strokeWidth={5} strokeLinecap="round" />
    <Path d="M61 6L84 12L61 20Z" fill={face(RED)} stroke={RED.m} strokeWidth={3} strokeLinejoin="round" />
    <Solid d="M60 24L110 98H10Z" s={GREEN} soft={9} depth={7} />
    <Path d="M60 24L110 98H76Z" fill={GREEN.d} stroke={GREEN.d} strokeWidth={4} strokeLinejoin="round" opacity={0.7} />
    <Path d="M60 44L84 99H36Z" fill={GREEN.dd} stroke={GREEN.dd} strokeWidth={4} strokeLinejoin="round" />
    <Path d="M60 44L70 99H50Z" fill={face(GOLD)} />
    <Path d="M60 42C60 70 50 88 34 100H24L58 36Z" fill={GREEN.l} />
    <Gloss d="M50 38L24 78" w={5} o={0.5} />
  </Svg>
);

const Pencil = ({ s }: { s: Stuff }) => (
  <G>
    <Path d="M52 18h16v66l-8 18l-8 -18Z" fill={s.dd} stroke={s.dd} strokeWidth={7} strokeLinejoin="round" transform="translate(0 5)" />
    <Rect x="51" y="14" width="18" height="14" rx="6" fill={face(RED)} />
    <Rect x="50" y="25" width="20" height="10" fill={round(SILVER)} />
    <Path d="M50 35h20v50H50Z" fill={face(s)} />
    <Path d="M63.500 35H70v50h-6.500Z" fill={s.d} />
    <Path d="M50 85h20L60 107Z" fill={tint(color.amber, 30)} stroke={tint(color.amber, 30)} strokeWidth={2} strokeLinejoin="round" />
    <Path d="M56 98h8L60 107Z" fill={color.ink} stroke={color.ink} strokeWidth={2} strokeLinejoin="round" />
    <Gloss d="M54.500 40V78" w={3.500} />
  </G>
);

/** Two pencils crossed like swords. */
export const Crossed = ({ size = 96 }: { size?: number }) => (
  <Svg viewBox="0 0 120 120" width={size} height={size}>
    <Paint of={[BLUE, PURPLE, RED, SILVER]} />
    <G transform="rotate(40 60 60)">
      <Pencil s={PURPLE} />
    </G>
    <G transform="rotate(-40 60 60)">
      <Pencil s={BLUE} />
    </G>
  </Svg>
);

/** Grey until you cheer, then in full colour. */
export const Popper = ({ on, size = 28 }: { on: boolean; size?: number }) => {
  const c = on ? GOLD : GREY;
  const bits = on ? [color.brand, color.correct, color.wrong, color.purple] : [color.borderStrong, color.border, color.borderStrong, color.border];
  return (
    <Svg viewBox="0 0 96 96" width={size} height={size}>
      <Path d="M12 91L34 43L60 69Z" fill={c.dd} stroke={c.dd} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M12 86L34 38L60 64Z" fill={on ? color.amber : c.m} stroke={on ? color.amber : c.m} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M27 52.500L45.500 71M20.500 67L31 77.500" stroke={on ? c.m : c.l} strokeWidth={6} strokeLinecap="round" />
      <Ellipse cx="47" cy="51" rx="18.400" ry="5.500" transform="rotate(45 47 51)" fill={c.d} />
      <Path d="M58 34C64 26 71 30 77 22" stroke={bits[3]} strokeWidth={6} strokeLinecap="round" fill="none" />
      <Circle cx="63" cy="17" r="5.500" fill={bits[0]} />
      <Circle cx="46" cy="19" r="4.500" fill={bits[1]} />
      <Rect x="72" y="38" width="11" height="7" rx="2.500" transform="rotate(30 77 41)" fill={bits[2]} />
      <Circle cx="84" cy="57" r="4.500" fill={on ? c.m : bits[0]} />
      <Circle cx="82" cy="10" r="3.500" fill={bits[2]} />
    </Svg>
  );
};
