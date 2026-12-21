/**
 * The workshop behind Teyro's 3D prizes: one light from the top left, thick
 * undersides, metal that bends the light, gems cut in facets. Everything is
 * drawn on a 120 grid and coloured from the tokens.
 */
import type { ReactNode } from 'react';
import { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { color, mix, tint } from '~/theme/tokens';

/** One material, from the glint to the deepest side. */
export interface Stuff {
  hi: string;
  l: string;
  m: string;
  d: string;
  dd: string;
}

export const stuff = (c: string): Stuff => ({ hi: tint(c, 22), l: tint(c, 62), m: c, d: mix(c, 80, color.ink), dd: mix(c, 56, color.ink) });

const ember = mix(color.amber, 62, color.red);
export const GOLD: Stuff = { hi: tint(color.gold, 22), l: tint(color.gold, 66), m: color.gold, d: color.amber, dd: mix(ember, 82, color.black) };
export const BRONZE: Stuff = { hi: tint(ember, 24), l: tint(ember, 58), m: mix(ember, 84, color.ink), d: mix(ember, 66, color.ink), dd: mix(ember, 44, color.ink) };
const steel = mix(color.textMuted, 80, color.brand);
export const SILVER: Stuff = { hi: color.white, l: tint(steel, 26), m: tint(steel, 62), d: mix(steel, 92, color.ink), dd: mix(steel, 60, color.ink) };
export const FIRE: Stuff = { hi: tint(color.amber, 30), l: mix(color.amber, 80, color.gold), m: mix(color.amber, 45, color.wrong), d: mix(color.wrong, 78, color.amber), dd: mix(color.red, 78, color.ink) };
export const BLUE = stuff(color.brand);
export const RED: Stuff = { ...stuff(color.wrong), d: color.wrongDark, dd: mix(color.wrongDark, 68, color.black) };
export const GREEN = stuff(mix(color.green, 86, color.brand));
export const PURPLE = stuff(color.purple);
export const VIOLET = stuff(mix(color.indigo, 70, color.purple));
export const NIGHT = stuff(mix(color.brandDeep, 50, color.ink));
export const ICE: Stuff = { hi: tint(color.brand, 5), l: tint(color.brand, 18), m: mix(tint(color.brand, 40), 80, tint(color.green, 40)), d: mix(tint(color.brand, 70), 80, tint(color.green, 60)), dd: color.brandDark };
export const PEARL: Stuff = { hi: color.white, l: mix(color.white, 88, color.violet), m: mix(color.white, 66, tint(color.wrong, 45)), d: mix(tint(color.violet, 70), 70, tint(color.wrong, 60)), dd: mix(color.violet, 70, color.ink) };
export const GREY: Stuff = { hi: color.white, l: color.section, m: color.border, d: color.borderStrong, dd: color.textMuted };

const key = (s: Stuff) => `${s.m}${s.dd}`.replace(/#/g, '');
/** A face lit from the top left. */
export const face = (s: Stuff) => `url(#f${key(s)})`;
/** Something round and polished, lit from the left. */
export const round = (s: Stuff) => `url(#r${key(s)})`;
/** A ball. */
export const ball = (s: Stuff) => `url(#b${key(s)})`;

/** Declares the materials a drawing uses. */
export function Paint({ of }: { of: Stuff[] }) {
  return (
    <Defs>
      {[...new Set(of)].map((s) => [
        <LinearGradient key={`f${key(s)}`} id={`f${key(s)}`} x1="30" y1="8" x2="84" y2="112" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={s.l} />
          <Stop offset="0.48" stopColor={s.m} />
          <Stop offset="1" stopColor={s.d} />
        </LinearGradient>,
        <LinearGradient key={`r${key(s)}`} id={`r${key(s)}`} x1="0" y1="0" x2="1" y2="0.12">
          <Stop offset="0" stopColor={s.d} />
          <Stop offset="0.2" stopColor={s.l} />
          <Stop offset="0.32" stopColor={s.hi} />
          <Stop offset="0.5" stopColor={s.m} />
          <Stop offset="0.82" stopColor={s.d} />
          <Stop offset="1" stopColor={s.dd} />
        </LinearGradient>,
        <RadialGradient key={`b${key(s)}`} id={`b${key(s)}`} cx="0.36" cy="0.3" r="0.75" fx="0.36" fy="0.3">
          <Stop offset="0" stopColor={s.hi} />
          <Stop offset="0.35" stopColor={s.l} />
          <Stop offset="0.7" stopColor={s.m} />
          <Stop offset="1" stopColor={s.d} />
        </RadialGradient>,
      ])}
    </Defs>
  );
}

/** A shape with a thick underside. `soft` rounds its corners. */
export function Solid({ d, s, depth = 7, soft = 0, fill }: { d: string; s: Stuff; depth?: number; soft?: number; fill?: string }) {
  const edge = { stroke: s.dd, strokeWidth: soft, strokeLinejoin: 'round' as const, fill: s.dd };
  return (
    <>
      {[1, 0.66, 0.33].map((k) => (
        <Path key={k} d={d} transform={`translate(0 ${depth * k})`} {...edge} />
      ))}
      <Path d={d} fill={fill ?? face(s)} stroke={fill ?? face(s)} strokeWidth={soft} strokeLinejoin="round" />
    </>
  );
}

/** A round column standing up: side and top. */
export function Drum({ x = 60, y, rx, ry = rx * 0.2, h, s, top }: { x?: number; y: number; rx: number; ry?: number; h: number; s: Stuff; top?: string }) {
  return (
    <>
      <Path d={`M${x - rx} ${y}v${h}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-h}Z`} fill={round(s)} />
      <Ellipse cx={x} cy={y} rx={rx} ry={ry} fill={top ?? s.l} />
    </>
  );
}

export const Shadow = ({ rx = 34, y = 113 }: { rx?: number; y?: number }) => <Ellipse cx="60" cy={y} rx={rx} ry={rx * 0.13} fill={color.ink} opacity={0.14} />;

const starPath = (cx: number, cy: number, r: number, inner = 0.5, n = 5) =>
  `${Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const q = i % 2 ? r * inner : r;
    return `${i ? 'L' : 'M'}${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`;
  }).join('')}Z`;
export { starPath };

/** A star raised out of the metal. */
export const Emblem = ({ x = 60, y, r, s }: { x?: number; y: number; r: number; s: Stuff }) => (
  <>
    <Path d={starPath(x, y + r * 0.16, r, 0.52)} fill={s.dd} stroke={s.dd} strokeWidth={r * 0.3} strokeLinejoin="round" opacity={0.75} />
    <Path d={starPath(x, y, r, 0.52)} fill={s.hi} stroke={s.hi} strokeWidth={r * 0.3} strokeLinejoin="round" />
  </>
);

export const Spark = ({ x, y, r, c = color.white }: { x: number; y: number; r: number; c?: string }) => (
  <Path d={`M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`} fill={c} />
);

/** A streak of light on something shiny. */
export const Gloss = ({ d, w = 5, o = 0.75 }: { d: string; w?: number; o?: number }) => <Path d={d} fill="none" stroke={color.white} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/** Facets, each a polygon and the shade it catches. */
export const Facets = ({ s, of }: { s: Stuff; of: [string, keyof Stuff][] }) => (
  <>
    {of.map(([d, k]) => (
      <Path key={d} d={d} fill={s[k]} stroke={s[k]} strokeWidth={0.6} strokeLinejoin="round" />
    ))}
  </>
);

/** A laurel branch curving up one side; mirrored for the other. */
export function Laurel({ s, y = 0, children }: { s: Stuff; y?: number; children?: ReactNode }) {
  const branch = (
    <>
      <Path d="M44 98C22 92 12 72 16 48" fill="none" stroke={s.d} strokeWidth={3.4} strokeLinecap="round" />
      {(
        [
          [33, 93, -62],
          [23, 83, -40],
          [16, 70, -20],
          [13, 56, 0],
          [17, 42, 22],
        ] as const
      ).map(([x, yy, r]) => (
        <G key={yy} transform={`translate(${x} ${yy}) rotate(${r})`}>
          <Path d="M0 3C-9 -1 -9 -11 -3 -17C4 -12 6 -4 0 3Z" fill={s.dd} transform="translate(0 2)" />
          <Path d="M0 3C-9 -1 -9 -11 -3 -17C4 -12 6 -4 0 3Z" fill={s.m} />
          <Path d="M0 3C-9 -1 -9 -11 -3 -17Z" fill={s.l} />
        </G>
      ))}
    </>
  );
  return (
    <G transform={`translate(0 ${y})`}>
      {branch}
      <G transform="translate(120 0) scale(-1 1)">{branch}</G>
      {children}
    </G>
  );
}

export const Dot = ({ x, y, r, c, o }: { x: number; y: number; r: number; c: string; o?: number }) => <Circle cx={x} cy={y} r={r} fill={c} opacity={o} />;
