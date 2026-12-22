/**
 * Tey, drawn in parts and moved by one clock on the UI thread (acts.ts says
 * where). Everything is placed on a 300 × 290 drawing; `k` scales it.
 */
import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { ClipPath, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';
import { FlameShape } from '~/components/prize/Everyday';
import { FIRE, GOLD, Paint } from '~/components/prize/kit';
import type { Body, Mouth, Pose } from './acts';
import { COAT, TEY, type Coat } from './palette';

export const HEAD = 'M150 56C218 56 240 84 240 126S218 194 150 194S60 168 60 126S82 56 150 56Z';
const TORSO = 'M150 168C200 168 208 200 208 226S184 262 150 262S92 252 92 226S100 168 150 168Z';
export const cup = (x: number) => `M${x} 98q18 0 18 17v24q0 17 -18 17t-18 -17v-24q0 -17 18 -17z`;
/** All of him in one outline: stars and shadows. */
export const SHAPE = [HEAD, TORSO, cup(54), cup(246)].join('');
/** Half his reach, and how thick a sleeve is. */
const BONE = 36;
const SLEEVE = 26;
const HAND = 14.5;
const SHOULDER = { x: 108, y: 210 };

type Clock = SharedValue<Body>;
const RAD = Math.PI / 180;

/** A piece of the drawing, cropped to its own box. */
export const Piece = memo(function Piece({ k, x, y, w, h, children }: { k: number; x: number; y: number; w: number; h: number; children: ReactNode }) {
  return (
    <Svg width={w * k} height={h * k} viewBox={`${x} ${y} ${w} ${h}`} style={{ position: 'absolute', left: x * k, top: y * k }}>
      {children}
    </Svg>
  );
});

export const Shaded = ({ id, d, fill, rim, dx = -7, dy = -9 }: { id: string; d: string; fill: string; rim: string; dx?: number; dy?: number }) => (
  <G>
    <Defs>
      <ClipPath id={id}>
        <Path d={d} />
      </ClipPath>
    </Defs>
    <Path d={d} fill={rim} />
    <G clipPath={`url(#${id})`}>
      <Path d={d} fill={fill} transform={`translate(${dx} ${dy})`} />
    </G>
  </G>
);

/** Shoulder, bend and hand, as a curve with no corner in it. */
function curve(a: number, b: number, r: number, right: boolean) {
  'worklet';
  const n = BONE * r;
  const m = right ? -1 : 1;
  const from = right ? 300 - SHOULDER.x : SHOULDER.x;
  const ex = Math.sin(a * RAD) * n;
  const ey = Math.cos(a * RAD) * n;
  const far = n + 3;
  return { from, cx: from - m * ex * 1.12, cy: SHOULDER.y + ey * 1.12, x: from - m * (ex + Math.sin((a + b) * RAD) * far), y: SHOULDER.y + ey + Math.cos((a + b) * RAD) * far };
}

const Line = Animated.createAnimatedComponent(Path);
const ARMS = { x: 0, y: 130, w: 300, h: 160 };
function Arms({ clock, k, coat }: { clock: Clock; k: number; coat: Coat }) {
  const both = useAnimatedProps(() => {
    const { p } = clock.get();
    const l = curve(p.aL, p.bL, p.rL, false);
    const r = curve(p.aR, p.bR, p.rR, true);
    const f = (n: number) => n.toFixed(1);
    return { strokeWidth: SLEEVE * (1 + Math.max(0, p.buff) * 0.62), d: `M${f(l.from)} ${SHOULDER.y}Q${f(l.cx)} ${f(l.cy)} ${f(l.x)} ${f(l.y)}M${f(r.from)} ${SHOULDER.y}Q${f(r.cx)} ${f(r.cy)} ${f(r.x)} ${f(r.y)}` };
  });
  // The muscle he hasn't got, until he has.
  const muscle = useAnimatedProps(() => {
    const { p } = clock.get();
    const on = Math.max(0, Math.min(1.3, (p.buff - 0.5) * 2));
    const n = BONE * p.rR;
    const dx = Math.sin(p.aR * RAD) * n * 0.66;
    const y = SHOULDER.y + Math.cos(p.aR * RAD) * n * 0.66 - 13 * on;
    return { strokeWidth: 47 * on, opacity: on > 0.05 ? 1 : 0, d: `M${(SHOULDER.x - dx - 5).toFixed(1)} ${y.toFixed(1)}h10M${(300 - SHOULDER.x + dx - 5).toFixed(1)} ${y.toFixed(1)}h10` };
  });
  const shine = useAnimatedProps(() => {
    const { p } = clock.get();
    const on = Math.max(0, Math.min(1.3, (p.buff - 0.5) * 2));
    const n = BONE * p.rR;
    const dx = Math.sin(p.aR * RAD) * n * 0.66;
    const y = SHOULDER.y + Math.cos(p.aR * RAD) * n * 0.66 - 24 * on;
    return { opacity: on > 0.6 ? 0.55 : 0, d: `M${(SHOULDER.x - dx - 9).toFixed(1)} ${y.toFixed(1)}q5 -6 13 -4M${(300 - SHOULDER.x + dx - 4).toFixed(1)} ${(y - 4).toFixed(1)}q8 -2 13 4` };
  });
  return (
    <Piece k={k} {...ARMS}>
      <Line animatedProps={both} stroke={COAT[coat].deep} strokeLinecap="round" fill="none" />
      <Line animatedProps={muscle} stroke={COAT[coat].hoodie} strokeLinecap="round" fill="none" />
      <Line animatedProps={shine} stroke={COAT[coat].feet} strokeWidth={5} strokeLinecap="round" fill="none" />
    </Piece>
  );
}

function Hand({ clock, k, right, lit }: { clock: Clock; k: number; right?: boolean; lit?: boolean }) {
  const move = useAnimatedStyle(() => {
    const { p } = clock.get();
    const { x, y } = right ? curve(p.aR, p.bR, p.rR, true) : curve(p.aL, p.bL, p.rL, false);
    return { transform: [{ translateX: (x - HAND) * k }, { translateY: (y - HAND) * k }, { scale: 1 + Math.max(0, p.buff) * 0.5 }] };
  });
  const burn = useAnimatedStyle(() => {
    const t = clock.get().t * 19 + (right ? 1.4 : 0);
    return { transform: [{ scaleY: 1 + Math.sin(t) * 0.13 }, { rotate: `${Math.sin(t * 0.7) * 8}deg` }] };
  });
  return (
    <Animated.View style={[styles.free, { width: HAND * 2 * k, height: HAND * 2 * k }, move]}>
      {lit && (
        <Animated.View style={[styles.free, { left: -HAND * 1.3 * k, top: -HAND * 3.1 * k, transformOrigin: 'center bottom' }, burn]}>
          <Svg viewBox="0 0 120 120" width={HAND * 4.6 * k} height={HAND * 4.6 * k}>
            <Paint of={[FIRE, GOLD]} />
            <FlameShape fire={FIRE} core={GOLD} />
          </Svg>
        </Animated.View>
      )}
      <View style={{ width: HAND * 2 * k, height: HAND * 2 * k, borderRadius: HAND * k, backgroundColor: TEY.skin }} />
    </Animated.View>
  );
}

function Foot({ clock, k, right, coat }: { clock: Clock; k: number; right?: boolean; coat: Coat }) {
  const turn = useAnimatedStyle(() => ({ transform: [{ rotate: `${(right ? 1 : -1) * clock.get().p.feet}deg` }] }));
  return <Animated.View style={[styles.free, { left: (right ? 155 : 107) * k, top: 254 * k, width: 38 * k, height: 17 * k, borderRadius: 8.5 * k, backgroundColor: COAT[coat].feet, transformOrigin: [19 * k, 2 * k, 0] }, turn]} />;
}

/** An eye 46 × 52 with its corner at 23 left of x, 98 down. */
export function Eye({ clock, k, right }: { clock: Clock; k: number; right?: boolean }) {
  const x = right ? 182 : 118;
  const open = (b: Body) => {
    'worklet';
    return Math.max(0, (right ? b.p.lidR : b.p.lidL) * b.blink);
  };
  const ball = useAnimatedStyle(() => ({ opacity: 1 - Math.min(1, Math.max(0, clock.get().p.joy * 2 - 0.5)) }));
  const pupil = useAnimatedStyle(() => {
    const { p } = clock.get();
    return { transform: [{ translateX: (15.6 + p.x * 8) * k }, { translateY: (13.5 + p.y * 8) * k }, { scale: p.pupil }] };
  });
  const lid = useAnimatedStyle(() => {
    const b = clock.get();
    return { transform: [{ translateY: (1 - Math.min(1.04, open(b))) * 52 * k }, { rotate: `${b.p.slope * (right ? -1 : 1)}deg` }] };
  });
  const shut = useAnimatedStyle(() => {
    const b = clock.get();
    return { opacity: b.p.joy < 0.5 && open(b) < 0.1 ? 1 : 0 };
  });
  const joy = useAnimatedStyle(() => ({ opacity: clock.get().p.joy > 0.5 ? 1 : 0 }));
  const line = (d: string, w: number) => (
    <Piece k={k} x={x - 32} y={90} w={64} h={64}>
      <Path d={d} stroke={TEY.ink} strokeWidth={w} strokeLinecap="round" fill="none" />
    </Piece>
  );
  return (
    <>
      <Animated.View style={[styles.free, styles.clip, { left: (x - 23) * k, top: 98 * k, width: 46 * k, height: 52 * k, borderRadius: 23 * k, backgroundColor: TEY.white }, ball]}>
        <Animated.View style={[styles.free, { width: 26.8 * k, height: 33 * k, borderRadius: 13.4 * k, backgroundColor: TEY.ink }, pupil]}>
          <View style={[styles.free, { left: 3.8 * k, top: 4.5 * k, width: 10 * k, height: 10 * k, borderRadius: 5 * k, backgroundColor: TEY.white }]} />
        </Animated.View>
        <Animated.View style={[styles.free, { left: -27 * k, top: -80 * k, width: 100 * k, height: 80 * k, backgroundColor: TEY.skinDeep, transformOrigin: 'center bottom' }, lid]} />
      </Animated.View>
      <Animated.View style={[styles.free, shut]}>{line(`M${x - 21} 134q21 15 42 0`, 7)}</Animated.View>
      <Animated.View style={[styles.free, joy]}>{line(`M${x - 21} 134q21 -32 42 0`, 9)}</Animated.View>
    </>
  );
}

export function Brow({ clock, k, right }: { clock: Clock; k: number; right?: boolean }) {
  const x = right ? 182 : 118;
  const move = useAnimatedStyle(() => {
    const { p } = clock.get();
    return { opacity: right ? 1 : Math.min(1, Math.max(0, p.browShow)), transform: [{ translateY: -(right ? p.browR : p.browL) * 9 * k }, { rotate: `${p.browTilt * (right ? -1 : 1)}deg` }] };
  });
  return (
    <Animated.View style={[styles.free, { transformOrigin: [x * k, 84 * k, 0] }, move]}>
      <Piece k={k} x={x - 20} y={72} w={40} h={20}>
        <Path d={`M${x - 14} 86q14 -8 28 0`} stroke={TEY.ink} strokeWidth={7} strokeLinecap="round" fill="none" />
      </Piece>
    </Animated.View>
  );
}

const LINE: Partial<Record<Mouth, string>> = {
  cool: 'M136 162q16 8 30 -6',
  sad: 'M137 169q14 -12 28 0',
  flat: 'M138 164q13 1 25 -4',
  sly: 'M130 161q19 13 36 -8',
  oops: 'M135 164q7 -8 14 0t14 0',
};
const OPEN: Partial<Record<Mouth, [number, number, number]>> = { grin: [21, 20, -7], happy: [23, 26, 0], open: [17, 22, -4] };

export function Lips({ clock, k, kind, id }: { clock: Clock; k: number; kind: Mouth; id: string }) {
  // Only a talking mouth opens and shuts.
  const move = useAnimatedStyle(() => ({ transform: [{ scaleY: kind === 'open' ? clock.get().p.mouth : 1 }] }));
  const line = LINE[kind];
  const open = OPEN[kind];
  return (
    <Animated.View style={[styles.free, { transformOrigin: [150 * k, 159 * k, 0] }, move]}>
      <Piece k={k} x={118} y={146} w={64} h={48}>
        {line && <Path d={line} stroke={TEY.ink} strokeWidth={6.5} strokeLinecap="round" fill="none" />}
        {kind === 'wow' && <Ellipse cx={151} cy={167} rx={9} ry={12} fill={TEY.mouth} />}
        {kind === 'grit' && (
          <>
            <Rect x={129} y={154} width={42} height={18} rx={8} fill={TEY.white} stroke={TEY.ink} strokeWidth={6} />
            <Path d="M140 155V171M150 155V171M160 155V171M130 163H170" stroke={TEY.ink} strokeWidth={3} />
          </>
        )}
        {kind === 'sleep' && <Ellipse cx={152} cy={165} rx={7} ry={6} fill={TEY.mouth} />}
        {open && (
          <G transform={`rotate(${open[2]} 150 161)`}>
            <Defs>
              <ClipPath id={id}>
                <Path d={`M${150 - open[0]} 157q${open[0]} 6 ${open[0] * 2} 0q1 ${open[1]} ${-open[0]} ${open[1]}t${-open[0]} ${-open[1]}z`} />
              </ClipPath>
            </Defs>
            <G clipPath={`url(#${id})`}>
              <Rect x={100} y={140} width={100} height={70} fill={TEY.mouth} />
              <Ellipse cx={149} cy={158 + open[1]} rx={open[0] * 0.62} ry={open[1] * 0.45} fill={TEY.tongue} />
            </G>
          </G>
        )}
      </Piece>
    </Animated.View>
  );
}

/** An open book, held up in both hands. */
const Book = ({ k }: { k: number }) => (
  <Piece k={k} x={96} y={208} w={108} h={56}>
    <Path d="M150 220C136 211 118 211 102 216V256C118 251 136 252 150 260C164 252 182 251 198 256V216C182 211 164 211 150 220Z" fill={TEY.cups} />
    <Path d="M150 224C137 216 122 215 108 219V250C122 247 137 248 150 255C163 248 178 247 192 250V219C178 215 163 216 150 224Z" fill={TEY.white} />
    <Path d="M150 224V255M118 228q11 -1 21 3M118 237q11 -1 21 3M182 228q-11 -1 -21 3M182 237q-11 -1 -21 3" stroke={TEY.skinDeep} strokeWidth={2.6} strokeLinecap="round" fill="none" />
  </Piece>
);

/** Sunglasses. They fall from nowhere and land exactly right. */
function Shades({ clock, k }: { clock: Clock; k: number }) {
  const drop = useAnimatedStyle(() => {
    const p = Math.min(1, clock.get().s / 0.34);
    const after = Math.min(1, Math.max(0, (clock.get().s - 0.34) / 0.3));
    return { opacity: p > 0 ? 1 : 0, transform: [{ translateY: (-(1 - p * p) * 150 - Math.sin(after * Math.PI) * 7) * k }, { rotate: `${(1 - p) * -40}deg` }] };
  });
  return (
    <Animated.View style={[styles.free, drop]}>
      <Piece k={k} x={78} y={92} w={144} h={62}>
        <Path d="M84 100H216L212 126C210 146 170 148 162 126L158 114H142L138 126C130 148 90 146 88 126Z" fill={TEY.ink} stroke={TEY.ink} strokeWidth={7} strokeLinejoin="round" />
        <Path d="M98 108L112 108L102 128L95 124ZM172 108L186 108L176 128L169 124Z" fill={TEY.white} opacity={0.85} />
      </Piece>
    </Animated.View>
  );
}

export interface RigProps {
  clock: Clock;
  k: number;
  id: string;
  coat: Coat;
  mouth: Mouth;
  /** Arms over his hoodie, not behind it. */
  front?: boolean;
  book?: boolean;
  /** Fists on fire. */
  lit?: boolean;
  /** Sunglasses on. */
  shades?: boolean;
  /** The ground under him. */
  ground?: boolean;
}

export function Rig({ clock, k, id, coat, mouth, front, book, lit, shades, ground }: RigProps) {
  const c = COAT[coat];
  const all = { width: 300 * k, height: 290 * k };
  const pivot = (x: number, y: number) => ({ transformOrigin: [x * k, y * k, 0] });
  const whole = useAnimatedStyle(() => {
    const { p, pop } = clock.get();
    const flat = p.squash * 0.1 + pop * 0.12;
    return { transform: [{ translateY: -Math.max(0, p.jump) * 52 * k }, { scaleX: 1 + flat }, { scaleY: 1 - flat }] };
  });
  const lower = useAnimatedStyle(() => ({ transform: [{ rotate: `${clock.get().p.tilt * 0.25}deg` }] }));
  const head = useAnimatedStyle(() => {
    const { p, t } = clock.get();
    return { transform: [{ translateX: p.x * 3 * k }, { translateY: (Math.sin(t * 2.2) * -1.3 + p.dip * 7) * k }, { rotate: `${p.tilt + p.x * 2.5}deg` }] };
  });
  const face = useAnimatedStyle(() => ({ transform: [{ translateX: clock.get().p.x * 5 * k }, { translateY: clock.get().p.y * 3 * k }] }));
  const antenna = useAnimatedStyle(() => ({ transform: [{ rotate: `${-clock.get().wob * 1.3}deg` }] }));
  const under = useAnimatedStyle(() => ({ transform: [{ scaleX: 1 - Math.max(0, clock.get().p.jump) * 0.32 }] }));
  const arms = <Arms clock={clock} k={k} coat={coat} />;
  const torso = (
    <Piece k={k} x={88} y={164} w={124} h={102}>
      <Shaded id={`${id}b`} d={TORSO} fill={c.hoodie} rim={c.deep} />
      <Path d="M138 198V218M162 198V214" stroke={c.cord} strokeWidth={5.5} strokeLinecap="round" />
    </Piece>
  );
  return (
    <View style={all}>
      {ground && <Animated.View style={[styles.free, { left: 100 * k, top: 268 * k, width: 100 * k, height: 11 * k, borderRadius: 5.5 * k, backgroundColor: TEY.ink, opacity: 0.14 }, under]} />}
      <Animated.View style={[styles.free, all, pivot(150, 268), whole]}>
        <Foot clock={clock} k={k} coat={coat} />
        <Foot clock={clock} k={k} coat={coat} right />
        <Animated.View style={[styles.free, all, pivot(150, 262), lower]}>
          {front ? torso : arms}
          {front ? arms : torso}
          {book && <Book k={k} />}
        </Animated.View>
        <Animated.View style={[styles.free, all, pivot(150, 194), head]}>
          <Animated.View style={[styles.free, all, pivot(170, 62), antenna]}>
            <Piece k={k} x={160} y={10} w={52} h={56}>
              <Path d="M170 62Q174 38 192 27" stroke={TEY.skinDeep} strokeWidth={8} strokeLinecap="round" fill="none" />
              <Ellipse cx={197} cy={24} rx={10} ry={10} fill={TEY.cups} />
            </Piece>
          </Animated.View>
          <Piece k={k} x={32} y={44} w={236} h={154}>
            <Path d="M58 118C54 36 246 36 242 118" stroke={TEY.ink} strokeWidth={13} strokeLinecap="round" fill="none" />
            <Shaded id={`${id}h`} d={HEAD} fill={TEY.skin} rim={TEY.skinDeep} />
            <Shaded id={`${id}l`} d={cup(54)} fill={TEY.cups} rim={TEY.cupsDeep} dx={0} dy={-7} />
            <Shaded id={`${id}r`} d={cup(246)} fill={TEY.cups} rim={TEY.cupsDeep} dx={0} dy={-7} />
          </Piece>
          <Animated.View style={[styles.free, all, face]}>
            <Eye clock={clock} k={k} />
            <Eye clock={clock} k={k} right />
            <Lips clock={clock} k={k} kind={mouth} id={`${id}m`} />
            <Brow clock={clock} k={k} />
            <Brow clock={clock} k={k} right />
            {shades && <Shades clock={clock} k={k} />}
          </Animated.View>
        </Animated.View>
        <Animated.View style={[styles.free, all, pivot(150, 262), lower]}>
          <Hand clock={clock} k={k} lit={lit} />
          <Hand clock={clock} k={k} right lit={lit} />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  free: { position: 'absolute' },
  clip: { overflow: 'hidden' },
});
export type { Pose };
