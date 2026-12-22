/** The seven places a learner's profile can be. Drawn 390×300, standing on the bottom edge, quiet in the middle where the face goes. */
import { memo, useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { SHAPE } from '~/components/mascot/Rig';
import { Spark } from '~/components/prize/kit';
import { stopsOf } from '~/lib/cosmetics';
import { useStill } from '~/lib/still';
import { color, mix, tint } from '~/theme/tokens';

const W = 390;
const H = 300;

const Fade = ({ id, stops, across }: { id: string; stops: [number, string, number?][]; across?: boolean }) => (
  <LinearGradient id={id} x1="0" y1="0" x2={across ? '1' : '0'} y2="1">
    {stops.map(([at, c, o]) => (
      <Stop key={at} offset={at} stopColor={c} stopOpacity={o ?? 1} />
    ))}
  </LinearGradient>
);
const Glow = ({ id, c, o = 0.9 }: { id: string; c: string; o?: number }) => (
  <RadialGradient id={id} cx="0.5" cy="0.5" r="0.5">
    <Stop offset="0" stopColor={c} stopOpacity={o} />
    <Stop offset="1" stopColor={c} stopOpacity={0} />
  </RadialGradient>
);
const Ground = ({ id }: { id: string }) => <Rect width={W} height={H} fill={`url(#${id})`} />;

const stars = (seed: number, n: number, down = H * 0.75) => {
  const r = seeded(seed);
  return Array.from({ length: n }, (_, i) => <Circle key={i} cx={r() * W} cy={r() * down} r={0.6 + r() * 1.5} fill={color.white} opacity={0.45 + r() * 0.55} />);
};

const Pine = ({ x, y, k, c, snow }: { x: number; y: number; k: number; c: string; snow?: string }) => (
  <G transform={`translate(${x} ${y}) scale(${k})`}>
    <Rect x="-3" y="-8" width="6" height="10" fill={mix(c, 60, color.ink)} />
    <Path d="M0 -74L15 -46H8L21 -25H12L27 -5H-27L-12 -25H-21L-8 -46H-15Z" fill={c} />
    {snow && <Path d="M0 -74L15 -46L6 -50L0 -45L-6 -50L-15 -46ZM-10 -42L-21 -25L-11 -30L-3 -24L4 -30L13 -25L21 -25L10 -42ZM-14 -22L-27 -5L-15 -10L-6 -4L4 -11L14 -5H27L14 -22Z" fill={snow} opacity={0.92} />}
  </G>
);

const night = mix(color.brandDeep, 34, color.ink);
const snowLand = (dark: boolean) => {
  const by = dark ? mix(color.indigo, 55, color.ink) : color.brand;
  return { far: mix(color.white, dark ? 46 : 70, by), mid: mix(color.white, dark ? 62 : 84, by), near: mix(color.white, dark ? 80 : 96, by) };
};

function Aurora() {
  const [a, b, c] = stopsOf('bg-aurora');
  const s = snowLand(true);
  return (
    <>
      <Defs>
        <Fade id="auSky" stops={[[0, color.ink], [0.6, night], [1, mix(b, 45, night)]]} />
        <Fade id="auA" stops={[[0, a, 0], [0.45, a, 0.35], [1, color.green, 0.9]]} />
        <Fade id="auB" stops={[[0, c, 0], [0.5, c, 0.4], [1, a, 0.85]]} />
        <Fade id="auC" stops={[[0, b, 0], [0.5, b, 0.45], [1, c, 0.8]]} />
      </Defs>
      <Ground id="auSky" />
      {stars(11, 46)}
      <Path d="M-10 92C50 60 92 134 160 112S270 60 400 108V-10H-10Z" fill="url(#auA)" opacity={0.75} />
      <Path d="M-10 150C60 108 120 172 196 142S316 120 400 156V36C310 4 262 66 180 46S60 10 -10 46Z" fill="url(#auB)" opacity={0.55} />
      <Path d="M120 196C188 152 260 190 400 168V72C320 60 250 104 180 92Z" fill="url(#auC)" opacity={0.5} />
      <Path d="M-10 92C50 60 92 134 160 112S270 60 400 108" stroke={tint(color.green, 40)} strokeWidth={2.4} fill="none" opacity={0.8} />
      <Path d="M-10 236L40 190L78 220L122 178L176 230L236 186L282 222L330 176L400 232V300H-10Z" fill={s.far} />
      <Path d="M-10 258C60 224 150 236 220 250S340 232 400 244V300H-10Z" fill={s.mid} />
      {(
        [
          [26, 262, 0.8],
          [58, 258, 0.6],
          [330, 256, 0.72],
          [366, 262, 0.95],
          [300, 254, 0.48],
        ] as const
      ).map(([x, y, k]) => (
        <Pine key={x} x={x} y={y} k={k} c={mix(color.green, 26, night)} snow={s.near} />
      ))}
      <Path d="M-10 276C80 248 200 270 260 268S360 258 400 264V300H-10Z" fill={s.near} />
    </>
  );
}

function Space() {
  const [a, b, c] = stopsOf('bg-deep-space');
  const [, dust] = stopsOf('frame-nebula');
  return (
    <>
      <Defs>
        <Fade id="spSky" stops={[[0, a], [0.5, b], [1, c]]} />
        <Glow id="spA" c={dust} o={0.6} />
        <Glow id="spB" c={color.brand} o={0.55} />
        <Fade id="spPlanet" across stops={[[0, tint(color.amber, 55)], [0.5, color.amber], [1, mix(color.wrong, 60, b)]]} />
        <Fade id="spMoon" across stops={[[0, tint(color.brand, 24)], [1, mix(color.brand, 70, b)]]} />
      </Defs>
      <Ground id="spSky" />
      <Ellipse cx="90" cy="180" rx="180" ry="110" fill="url(#spA)" />
      <Ellipse cx="320" cy="70" rx="170" ry="110" fill="url(#spB)" />
      <Ellipse cx="240" cy="230" rx="160" ry="80" fill="url(#spA)" />
      {stars(31, 90, H)}
      <G transform="translate(326 206)">
        <Ellipse rx="86" ry="20" fill="none" stroke={tint(color.gold, 60)} strokeWidth={9} opacity={0.75} transform="rotate(-18)" />
        <Circle r="50" fill="url(#spPlanet)" />
        <Path d="M-47 -16Q0 -2 48 -22M-50 4Q0 22 49 0M-42 26Q0 42 44 22" stroke={color.white} strokeWidth={6} opacity={0.22} fill="none" strokeLinecap="round" />
        <Path d="M-82 26A86 20 -18 0 0 82 -26" stroke={tint(color.gold, 60)} strokeWidth={9} fill="none" />
        <Path d="M-82 26A86 20 -18 0 0 82 -26" stroke={color.white} strokeWidth={2} fill="none" opacity={0.6} />
      </G>
      <Circle cx="58" cy="92" r="22" fill="url(#spMoon)" />
      <Circle cx="51" cy="86" r="5" fill={b} opacity={0.3} />
      <Circle cx="65" cy="99" r="6.5" fill={b} opacity={0.3} />
      <Circle cx="66" cy="82" r="3" fill={b} opacity={0.3} />
      <Spark x={110} y={48} r={9} />
      <Spark x={288} y={108} r={7} />
      <Spark x={32} y={214} r={8} />
    </>
  );
}

const Invader = ({ x, y, k, c }: { x: number; y: number; k: number; c: string }) => (
  <G transform={`translate(${x} ${y}) scale(${k})`}>
    <Path d="M2 0h2v1h3v-1h2v1h-1v1h1v1h1v1h1v3h-1v-2h-1v2h-2v1h-1v-1h-3v1h-1v-1h-2v-2h-1v2h-1v-3h1v-1h1v-1h1v-1h1v-1h-1Z" fill={c} />
    <Rect x="3" y="3" width="1" height="1.4" fill={color.ink} />
    <Rect x="7" y="3" width="1" height="1.4" fill={color.ink} />
  </G>
);

function Arcade() {
  const [a, b, c] = stopsOf('bg-arcade');
  return (
    <>
      <Defs>
        <Fade id="arSky" stops={[[0, color.ink], [0.45, mix(b, 38, a)], [0.72, b]]} />
        <Fade id="arSun" stops={[[0, color.gold], [0.55, color.wrong], [1, b]]} />
        <Fade id="arFloor" stops={[[0, mix(b, 60, color.ink)], [1, color.ink]]} />
        <Glow id="arGlow" c={color.wrong} o={0.7} />
      </Defs>
      <Ground id="arSky" />
      {stars(5, 40, 130)}
      <Circle cx="195" cy="150" r="170" fill="url(#arGlow)" />
      <Circle cx="195" cy="146" r="102" fill="url(#arSun)" />
      {[150, 168, 186, 203].map((y, i) => (
        <Rect key={y} x="88" y={y} width="214" height={3 + i * 2} fill={mix(b, 62, a)} />
      ))}
      <Path d="M-10 216L30 168L56 190L92 152L128 214V222H-10ZM400 216L360 172L334 194L300 158L262 214V222H400Z" fill={mix(color.indigo, 34, color.ink)} />
      <Path d="M-10 216L30 168L56 190L92 152L128 214M400 216L360 172L334 194L300 158L262 214" stroke={tint(color.indigo, 70)} strokeWidth={2} fill="none" strokeLinejoin="round" />
      <Rect y="216" width={W} height="90" fill="url(#arFloor)" />
      {[-9, -6, -4, -2.4, -1.1, 0, 1.1, 2.4, 4, 6, 9].map((k) => (
        <Line key={k} x1={195 + k * 22} y1="216" x2={195 + k * 92} y2="304" stroke={tint(b, 72)} strokeWidth={1.6} />
      ))}
      {[216, 224, 236, 252, 274].map((y) => (
        <Line key={y} x1="0" y1={y} x2={W} y2={y} stroke={tint(b, 72)} strokeWidth={1.8} />
      ))}
      <Invader x={22} y={74} k={4.4} c={c} />
      <Invader x={318} y={70} k={4.4} c={color.gold} />
      <Invader x={40} y={134} k={2.8} c={tint(color.brand, 60)} />
      <Invader x={322} y={132} k={2.8} c={color.wrong} />
    </>
  );
}

const Softbox = ({ flip, id }: { flip?: boolean; id: string }) => (
  <G transform={flip ? 'translate(390 0) scale(-1 1)' : undefined}>
    <Path d="M92 64L270 250H60L70 100Z" fill={`url(#${id})`} />
    <Line x1="44" y1="104" x2="44" y2="268" stroke={color.ink} strokeWidth={5} strokeLinecap="round" />
    <Path d="M44 232L18 270M44 232L70 270" stroke={color.ink} strokeWidth={5} strokeLinecap="round" />
    <G transform="rotate(24 44 84)">
      <Path d="M12 70L24 48H66L78 70Z" fill={mix(color.ink, 84, color.white)} />
      <Rect x="4" y="68" width="82" height="32" rx="6" fill={color.ink} />
      <Rect x="9" y="76" width="72" height="20" rx="4" fill={color.white} />
    </G>
  </G>
);

function Studio() {
  const [a, b, c] = stopsOf('bg-studio-set');
  return (
    <>
      <Defs>
        <Fade id="stWall" stops={[[0, tint(a, 70)], [0.7, a], [0.82, tint(a, 60)], [1, mix(a, 60, b)]]} />
        <Glow id="stGlow" c={color.white} o={0.95} />
        <LinearGradient id="stBeam" x1="0.1" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor={color.white} stopOpacity={0.75} />
          <Stop offset="1" stopColor={color.white} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect width={W} height={H} fill={b} />
      <Path d="M40 -4H350V196C350 236 384 254 400 262V304H-10V262C6 254 40 236 40 196Z" fill="url(#stWall)" />
      <Rect x="26" y="-6" width="338" height="16" rx="8" fill={c} />
      <Circle cx="195" cy="140" r="150" fill="url(#stGlow)" />
      <Softbox id="stBeam" />
      <Softbox id="stBeam" flip />
      <G transform="translate(96 224) rotate(-7)">
        <Rect width="52" height="34" rx="5" fill={color.ink} />
        <G transform="rotate(-14 0 0)">
          <Rect y="-13" width="52" height="12" rx="3" fill={color.ink} />
          <Path d="M8 -13H17L11 -1H2ZM26 -13H35L29 -1H20ZM44 -13H51V-9L47 -1H38Z" fill={color.white} />
        </G>
        <Path d="M21 10L34 17.5L21 25Z" fill={color.gold} />
      </G>
      <G transform="translate(262 206)">
        <Path d="M6 22L-4 56M26 22L36 56M16 22V52" stroke={color.ink} strokeWidth={4.4} strokeLinecap="round" />
        <Rect x="-6" y="-6" width="40" height="28" rx="6" fill={color.ink} />
        <Rect x="-18" y="0" width="14" height="16" rx="3" fill={mix(color.ink, 76, color.white)} />
        <Circle cx="4" cy="-14" r="10" fill={mix(color.ink, 84, color.white)} />
        <Circle cx="25" cy="-14" r="10" fill={mix(color.ink, 84, color.white)} />
        <Circle cx="26" cy="2" r="3" fill={color.wrong} />
      </G>
    </>
  );
}

function Golden() {
  const [a, b, c] = stopsOf('bg-golden-hour');
  const far = mix(b, 62, c);
  return (
    <>
      <Defs>
        <Fade id="goSky" stops={[[0, c], [0.4, mix(b, 66, c)], [0.7, b], [1, a]]} />
        <Glow id="goGlow" c={a} o={1} />
        <Fade id="goSea" stops={[[0, tint(b, 70)], [1, mix(c, 80, color.ink)]]} />
      </Defs>
      <Ground id="goSky" />
      <Circle cx="195" cy="178" r="210" fill="url(#goGlow)" />
      <Circle cx="195" cy="178" r="78" fill={tint(a, 40)} />
      {(
        [
          [34, 66, 74],
          [282, 48, 92],
          [300, 104, 60],
          [-20, 116, 84],
        ] as const
      ).map(([x, y, w]) => (
        <Path key={`${x}${y}`} d={`M${x} ${y}h${w}a7 7 0 0 1 0 14h-${w * 0.3}a6 6 0 0 1 0 12h-${w * 0.5}a6 6 0 0 1 -4 -12h-${w * 0.2}a7 7 0 0 1 0 -14Z`} fill={tint(a, 70)} opacity={0.5} />
      ))}
      <Path d="M-10 206L52 164L96 196L132 178L170 206ZM400 206L344 158L300 194L262 180L226 206Z" fill={far} opacity={0.85} />
      <Rect y="204" width={W} height="100" fill="url(#goSea)" />
      {[210, 220, 232, 246].map((y, i) => (
        <Rect key={y} x={195 - 62 + i * 12} y={y} width={124 - i * 24} height={4.5} rx={2.2} fill={tint(a, 50)} opacity={0.9 - i * 0.14} />
      ))}
      <Path d="M70 74q8 -8 15 0q8 -8 15 0M104 98q6 -6 11 0q6 -6 11 0M262 88q6 -6 11 0q6 -6 11 0" stroke={mix(c, 60, color.ink)} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M-10 250C50 226 110 244 150 264S250 300 400 296V310H-10Z" fill={mix(c, 46, color.ink)} />
      <Path d="M400 246C350 230 300 248 270 270S200 300 180 304H400Z" fill={mix(c, 34, color.ink)} />
      <G transform="translate(346 250)" fill="none" stroke={mix(c, 34, color.ink)} strokeWidth={7} strokeLinecap="round">
        <Path d="M0 0C-4 -40 -14 -66 -28 -88" />
        <Path d="M-28 -88C-50 -98 -66 -90 -76 -74M-28 -88C-44 -112 -62 -114 -76 -108M-28 -88C-22 -112 -8 -120 8 -118M-28 -88C-6 -98 10 -90 18 -74M-28 -88C-34 -74 -36 -62 -34 -50" strokeWidth={8} />
      </G>
    </>
  );
}

/** Tey himself, joined up out of stars. */
const TEY_STARS = ([[143, 88], [155, 58], [195, 48], [235, 58], [247, 88], [240, 120], [195, 130], [150, 120], [163, 138], [158, 176], [195, 194], [232, 176], [227, 138], [195, 48], [199, 24]] as const).map(([x, y]) => [x, y] as const);
const TEY_LINES = 'M143 88L155 58L195 48L235 58L247 88L240 120L195 130L150 120ZM163 128L158 176L195 194L232 176L227 128M195 48L199 24M160 142L122 120L104 84M230 142L268 120L286 84M172 184L150 222M214 186L232 224';

function Cosmic() {
  const [dust, a, b] = stopsOf('bg-cosmic-tey');
  return (
    <>
      <Defs>
        <Fade id="coSky" stops={[[0, a], [0.55, mix(b, 45, a)], [1, b]]} />
        <Glow id="coA" c={dust} o={0.75} />
        <Glow id="coB" c={color.wrong} o={0.4} />
        <Glow id="coC" c={tint(color.brand, 60)} o={0.6} />
      </Defs>
      <Ground id="coSky" />
      <Ellipse cx="60" cy="80" rx="170" ry="120" fill="url(#coA)" />
      <Ellipse cx="350" cy="220" rx="170" ry="120" fill="url(#coB)" />
      <Ellipse cx="195" cy="130" rx="180" ry="130" fill="url(#coC)" />
      {stars(77, 110, H)}
      {/* To one side, so the face doesn't cover him. */}
      <G transform="translate(222 66) scale(0.58)">
      <Path d={TEY_LINES} stroke={tint(color.brand, 24)} strokeWidth={1.8} fill="none" opacity={0.75} strokeLinejoin="round" />
      <Rect x="166" y="72" width="58" height="36" rx="14" fill="none" stroke={tint(color.brand, 24)} strokeWidth={1.8} opacity={0.75} />
      <Path d="M178 92q5 -8 10 0M202 92q5 -8 10 0" stroke={tint(color.brand, 24)} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      {[...TEY_STARS, [122, 120], [104, 84], [268, 120], [286, 84], [150, 222], [232, 224]].map(([x, y], i) => (
        <Spark key={i} x={x} y={y} r={i % 3 ? 8 : 12} />
      ))}
      </G>
      {/* And a shooting star on the other. */}
      <Path d="M104 92L46 132" stroke={color.white} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <Spark x={42} y={135} r={13} />
      <Path d="M-10 262C70 236 150 270 230 256S350 240 400 252V304H-10Z" fill={mix(b, 34, color.ink)} />
      <Path d="M-10 280C80 262 190 284 270 274S360 266 400 272V304H-10Z" fill={color.ink} />
    </>
  );
}

function Snow() {
  const [a, b, c] = stopsOf('bg-first-snow');
  const s = snowLand(false);
  const green = mix(color.green, 46, c);
  return (
    <>
      <Defs>
        <Fade id="snSky" stops={[[0, mix(b, 70, c)], [0.5, b], [1, a]]} />
        <Glow id="snSun" c={color.white} o={0.95} />
      </Defs>
      <Ground id="snSky" />
      <Circle cx="195" cy="130" r="150" fill="url(#snSun)" />
      <Path d="M-10 222L46 148L84 184L132 136L186 208L246 152L286 190L336 134L400 208V304H-10Z" fill={s.far} />
      <Path d="M46 148L84 184L70 182L58 190L48 176L34 182L22 180ZM132 136L160 173L146 170L134 180L122 168L108 172L106 162ZM336 134L366 169L352 168L340 178L326 166L312 168L310 162Z" fill={color.white} />
      <Path d="M-10 244C70 206 150 226 220 238S340 214 400 228V304H-10Z" fill={s.mid} />
      {(
        [
          [34, 252, 1.05],
          [76, 248, 0.76],
          [346, 250, 1.1],
          [306, 246, 0.72],
          [382, 244, 0.8],
        ] as const
      ).map(([x, y, k]) => (
        <Pine key={x} x={x} y={y} k={k} c={green} snow={color.white} />
      ))}
      <Path d="M-10 268C80 238 200 262 260 260S360 248 400 256V304H-10Z" fill={s.near} />
      <G transform="translate(112 250)">
        <Ellipse cx="0" cy="14" rx="24" ry="5" fill={mix(b, 60, color.white)} />
        <Circle cy="0" r="17" fill={color.white} />
        <Circle cy="-22" r="12" fill={color.white} />
        <Path d="M-16 2A17 17 0 0 0 16 4A22 18 0 0 1 -16 2Z" fill={mix(b, 40, color.white)} />
        <Path d="M-13 -13Q0 -7 13 -13L12 -8Q0 -2 -12 -8Z" fill={color.wrong} />
        <Path d="M7 -8L12 6L5 6L3 -7Z" fill={color.wrongDark} />
        <Circle cx="-4" cy="-25" r="1.7" fill={color.ink} />
        <Circle cx="5" cy="-25" r="1.7" fill={color.ink} />
        <Path d="M1 -22L13 -19L1 -18Z" fill={color.amber} />
        <Rect x="-11" y="-36" width="22" height="4" rx="2" fill={c} />
        <Rect x="-7" y="-48" width="14" height="13" rx="2.5" fill={c} />
      </G>
    </>
  );
}

const PLACES: Record<string, () => ReactNode> = {
  'bg-aurora': Aurora,
  'bg-deep-space': Space,
  'bg-arcade': Arcade,
  'bg-studio-set': Studio,
  'bg-golden-hour': Golden,
  'bg-cosmic-tey': Cosmic,
  'bg-first-snow': Snow,
};

/** What moves in each place: stars that breathe, or snow that falls. */
const ALIVE: Record<string, 'twinkle' | 'snow' | undefined> = { 'bg-aurora': 'twinkle', 'bg-deep-space': 'twinkle', 'bg-arcade': 'twinkle', 'bg-cosmic-tey': 'twinkle', 'bg-first-snow': 'snow' };

const full = { width: '100%', height: '100%', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMax slice' } as const;

function Twinkle({ big }: { big: boolean }) {
  const t = useSharedValue(1);
  const still = useStill();
  useEffect(() => {
    t.set(still ? 1 : withRepeat(withTiming(0.2, { duration: 1500, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [still, t]);
  const look = useAnimatedStyle(() => ({ opacity: t.get() }));
  const r = seeded(big ? 401 : 97);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, look]}>
      <Svg {...full}>
        {Array.from({ length: 16 }, (_, i) => (
          <Spark key={i} x={r() * W} y={r() * H * 0.52} r={2.5 + r() * (big ? 6 : 4)} />
        ))}
      </Svg>
    </Animated.View>
  );
}

function Falling({ seed, seconds, size, height }: { seed: number; seconds: number; size: number; height: number }) {
  const t = useSharedValue(0);
  const still = useStill();
  useEffect(() => {
    t.set(still ? 0 : withRepeat(withTiming(1, { duration: seconds * 1000, easing: Easing.linear }), -1));
  }, [still, t, seconds]);
  const fall = useAnimatedStyle(() => ({ transform: [{ translateY: (t.get() - 1) * height }] }));
  const r = seeded(seed);
  const flakes = Array.from({ length: 20 }, () => [r() * W, r() * H, size * (0.6 + r() * 0.7)] as const);
  return (
    <Animated.View style={[styles.snow, { height: height * 2 }, fall]}>
      {/* Two of the same sheet, so the loop has no seam. */}
      {[0, 1].map((k) => (
        <Svg key={k} width="100%" height={height} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          {flakes.map(([x, y, s], i) => (
            <Circle key={i} cx={x} cy={y} r={s} fill={color.white} opacity={0.95} />
          ))}
        </Svg>
      ))}
    </Animated.View>
  );
}

export const hasBackdrop = (art: string | null | undefined): art is string => Boolean(art && PLACES[art]);

/** Fills its parent. `still` for small cards and lists. */
export const Backdrop = memo(function Backdrop({ art, still, height = H }: { art: string; still?: boolean; height?: number }) {
  const reduce = useReducedMotion();
  const Place = PLACES[art];
  if (!Place) return null;
  const moves = still || reduce ? undefined : ALIVE[art];
  return (
    <View style={[StyleSheet.absoluteFill, styles.clip]} accessible={false}>
      <Svg {...full}>
        <Place />
      </Svg>
      {art === 'bg-cosmic-tey' && (
        <View style={styles.tey}>
          <Svg width="100%" height="100%" viewBox="30 10 240 262">
            <Path d={SHAPE} fill={tint(color.brand, 40)} />
          </Svg>
        </View>
      )}
      {moves === 'twinkle' && (
        <>
          <Twinkle big />
          <Twinkle big={false} />
        </>
      )}
      {moves === 'snow' && (
        <>
          <Falling seed={3} seconds={11} size={2.2} height={height} />
          <Falling seed={19} seconds={7} size={3.6} height={height} />
        </>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  clip: { overflow: 'hidden', pointerEvents: 'none' },
  snow: { position: 'absolute', left: 0, right: 0, top: 0 },
  tey: { position: 'absolute', right: '3%', width: '30%', top: '22%', bottom: '22%', opacity: 0.13 },
});
