/**
 * The journey map's props: the website's drawings (frontend/components/home/
 * map/Scenery.tsx) in native SVG. Each stands on its base point (0, 0).
 */
import type { ComponentType } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { Prop } from '@/lib/path/journey';
import type { LandPalette } from '~/theme/lands';

interface P {
  c: LandPalette;
}

function Shadow({ c, rx, ry = rx * 0.28 }: P & { rx: number; ry?: number }) {
  return <Ellipse fill={c.ink} opacity={0.14} cx={0} cy={0} rx={rx} ry={ry} />;
}

function Tree({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={24} />
      <Rect fill={c.trunk} x={-5} y={-28} width={10} height={28} rx={3} />
      <G>
        <Circle fill={c.leafDark} cx={0} cy={-44} r={27} />
        <Circle fill={c.leaf} cx={-3} cy={-48} r={24} />
        <Circle fill={c.leafLight} cx={-11} cy={-57} r={9} />
      </G>
    </G>
  );
}

function Pine({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={20} />
      <Rect fill={c.trunk} x={-4} y={-14} width={8} height={14} rx={2} />
      <G>
        <Path fill={c.leafDark} d="M0,-86 L22,-50 L13,-50 L28,-24 L16,-24 L30,-10 L-30,-10 L-16,-24 L-28,-24 L-13,-50 L-22,-50 Z" />
        {/* Lit left half — the flat two-tone look. */}
        <Path fill={c.leaf} d="M0,-86 L0,-10 L-30,-10 L-16,-24 L-28,-24 L-13,-50 L-22,-50 Z" />
      </G>
    </G>
  );
}

function Bush({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={20} />
      <Circle fill={c.leafDark} cx={9} cy={-11} r={11} />
      <Circle fill={c.leaf} cx={-8} cy={-11} r={12} />
      <Circle fill={c.leaf} cx={2} cy={-18} r={13} />
      <Circle fill={c.leafLight} cx={-3} cy={-24} r={4.5} />
    </G>
  );
}

function Flowers({ c }: P) {
  const petals = [
    { x: -9, y: -6, c: c.red },
    { x: 4, y: -12, c: c.yellow },
    { x: 10, y: -3, c: c.purple },
  ];
  return (
    <G>
      <Ellipse fill={c.leafDark} cx={-4} cy={-1} rx={6} ry={2.5} />
      <Ellipse fill={c.leafDark} cx={7} cy={0} rx={5} ry={2} />
      {petals.map((p, i) => (
        <G key={i}>
          <Rect fill={c.leafDark} x={p.x - 1} y={p.y} width={2} height={-p.y} />
          <Circle fill={p.c} cx={p.x} cy={p.y} r={4.6} />
          <Circle fill={c.white} cx={p.x} cy={p.y} r={1.7} />
        </G>
      ))}
    </G>
  );
}

function Rock({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={16} />
      <Path fill={c.rock} d="M-15,0 L-12,-12 L-3,-18 L9,-15 L15,-5 L14,0 Z" />
      <Path fill={c.rockLight} d="M-12,-12 L-3,-18 L9,-15 L3,-9 L-7,-8 Z" />
    </G>
  );
}

function Grass({ c }: P) {
  return (
    <G>
      <Path fill={c.leafDark} d="M-8,0 L-5,-11 L-2,0 Z M-2,0 L1,-15 L4,0 Z M4,0 L8,-9 L10,0 Z" />
    </G>
  );
}

function Mushroom({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={9} />
      <Rect fill={c.white} x={-3} y={-10} width={6} height={10} rx={2} />
      <Path fill={c.red} d="M-11,-9 A11,10 0 0 1 11,-9 Z" />
      <Circle fill={c.white} cx={-4} cy={-14} r={2} />
      <Circle fill={c.white} cx={4} cy={-12} r={1.6} />
    </G>
  );
}

function Stump({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={15} />
      <Rect fill={c.trunk} x={-11} y={-14} width={22} height={14} rx={3} />
      <Ellipse fill={c.trunkLight} cx={0} cy={-14} rx={11} ry={4.5} />
      <Ellipse fill={c.trunk} cx={0} cy={-14} rx={5} ry={2} />
    </G>
  );
}

// ─── Red Rock Canyon ────────────────────────────────────────────────────────

function Cactus({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={14} />
      <Rect fill={c.leafDark} x={-7} y={-46} width={14} height={46} rx={7} />
      <Rect fill={c.leaf} x={-7} y={-46} width={8} height={46} rx={4} />
      <Path fill={c.leafDark} d="M-7,-24 L-15,-24 Q-19,-24 -19,-28 L-19,-36 Q-19,-40 -15,-40 Q-12,-40 -12,-36 L-12,-30 L-7,-30 Z" />
      <Path fill={c.leafDark} d="M7,-18 L14,-18 Q18,-18 18,-22 L18,-32 Q18,-36 14,-36 Q11,-36 11,-32 L11,-24 L7,-24 Z" />
      <Circle fill={c.red} cx={0} cy={-48} r={3.5} />
    </G>
  );
}

function Boulder({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={24} />
      <Path fill={c.rockDeep} d="M-24,0 L-22,-18 L-10,-30 L8,-30 L22,-18 L24,0 Z" />
      <Path fill={c.rock} d="M-22,-18 L-10,-30 L8,-30 L22,-18 L14,-12 L-14,-12 Z" />
      <Path fill={c.rockLight} d="M-10,-30 L8,-30 L4,-24 L-8,-24 Z" />
    </G>
  );
}

function Spire({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={18} />
      <Path fill={c.rockDeep} d="M-16,0 L-12,-40 L-8,-62 L6,-66 L10,-42 L16,0 Z" />
      <Path fill={c.rock} d="M-16,0 L-12,-40 L-8,-62 L0,-64 L0,0 Z" />
      <Rect fill={c.rockLight} x={-13} y={-36} width={26} height={4} rx={2} />
      <Rect fill={c.rockLight} x={-15} y={-18} width={30} height={4} rx={2} />
    </G>
  );
}

function DryBush({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={13} />
      <Path
        stroke={c.dry} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none"
        d="M0,0 L-10,-12 M0,0 L-4,-16 M0,0 L4,-15 M0,0 L11,-10 M-6,-8 L-12,-14 M5,-9 L12,-15"
      />
    </G>
  );
}

// ─── Frost Peaks ────────────────────────────────────────────────────────────

function SnowPine({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={20} />
      <Rect fill={c.trunk} x={-4} y={-14} width={8} height={14} rx={2} />
      <Path fill={c.leafDark} d="M0,-86 L22,-50 L13,-50 L28,-24 L16,-24 L30,-10 L-30,-10 L-16,-24 L-28,-24 L-13,-50 L-22,-50 Z" />
      <Path fill={c.leaf} d="M0,-86 L0,-10 L-30,-10 L-16,-24 L-28,-24 L-13,-50 L-22,-50 Z" />
      {/* Snow on each tier. */}
      <Path fill={c.white} d="M0,-86 L9,-70 Q4,-66 0,-70 Q-4,-66 -9,-70 Z" />
      <Path fill={c.white} d="M-13,-50 L13,-50 L17,-44 Q8,-40 0,-44 Q-8,-40 -17,-44 Z" />
      <Path fill={c.white} d="M-16,-24 L16,-24 L21,-18 Q10,-14 0,-18 Q-10,-14 -21,-18 Z" />
    </G>
  );
}

function SnowRock({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={18} />
      <Path fill={c.rock} d="M-18,0 L-15,-14 L-4,-22 L10,-19 L18,-6 L17,0 Z" />
      <Path fill={c.white} d="M-15,-14 L-4,-22 L10,-19 L14,-12 Q4,-9 -2,-13 Q-9,-9 -15,-14 Z" />
    </G>
  );
}

function Snowman({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={16} />
      <Circle fill={c.white} cx={0} cy={-13} r={13} />
      <Circle fill={c.white} cx={0} cy={-34} r={9.5} />
      <Circle fill={c.ink} cx={-3} cy={-36} r={1.4} />
      <Circle fill={c.ink} cx={3} cy={-36} r={1.4} />
      <Path fill={c.orange} d="M0,-33 L8,-31.5 L0,-30 Z" />
      <Circle fill={c.ink} cx={0} cy={-17} r={1.4} />
      <Circle fill={c.ink} cx={0} cy={-11} r={1.4} />
      <Rect fill={c.red} x={-8} y={-27} width={16} height={4} rx={2} />
      <Rect fill={c.ink} x={-7} y={-48} width={14} height={7} rx={1.5} />
      <Rect fill={c.ink} x={-10} y={-42} width={20} height={2.5} rx={1.2} />
    </G>
  );
}

function Crystal({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={12} />
      <Path fill={c.iceDeep} d="M-8,0 L-11,-14 L-5,-26 L0,-14 Z" />
      <Path fill={c.ice} d="M-3,0 L-4,-20 L3,-34 L9,-20 L7,0 Z" />
      <Path fill={c.white} d="M-4,-20 L3,-34 L2,-20 Z" opacity={0.7} />
      <Path fill={c.iceDeep} d="M7,0 L10,-12 L14,-6 L12,0 Z" />
    </G>
  );
}

// ─── The Summit ─────────────────────────────────────────────────────────────

function LavaRock({ c }: P) {
  return (
    <G>
      <Ellipse fill={c.lava} cx={0} cy={-2} rx={22} ry={6} opacity={0.35} />
      <Path fill={c.rock} d="M-20,0 L-17,-16 L-5,-26 L10,-23 L20,-8 L19,0 Z" />
      <Path fill={c.rockLight} d="M-17,-16 L-5,-26 L10,-23 L4,-17 L-8,-16 Z" />
      <Path stroke={c.lavaHot} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none" d="M-12,-2 L-8,-10 L-2,-8 L3,-16 M3,-8 L10,-12" />
    </G>
  );
}

function Vent({ c }: P) {
  return (
    <G>
      <Shadow c={c} rx={20} />
      <Path fill={c.rock} d="M-20,0 L-8,-24 L8,-24 L20,0 Z" />
      <Path fill={c.rockLight} d="M-8,-24 L8,-24 L4,-18 L-4,-18 Z" />
      <Ellipse fill={c.lava} cx={0} cy={-24} rx={8} ry={3} />
      <Ellipse fill={c.lavaHot} cx={0} cy={-24} rx={4} ry={1.5} />
    </G>
  );
}


const DRAW: Record<Prop['kind'], ComponentType<P>> = {
  tree: Tree,
  pine: Pine,
  bush: Bush,
  flowers: Flowers,
  rock: Rock,
  grass: Grass,
  mushroom: Mushroom,
  stump: Stump,
  cactus: Cactus,
  boulder: Boulder,
  spire: Spire,
  dryBush: DryBush,
  snowPine: SnowPine,
  snowRock: SnowRock,
  snowman: Snowman,
  crystal: Crystal,
  lavaRock: LavaRock,
  vent: Vent,
};

/** One placed prop. */
export function PropAt({ prop, c }: P & { prop: Prop }) {
  const Draw = DRAW[prop.kind];
  return (
    <G transform={`translate(${prop.x.toFixed(1)} ${prop.y.toFixed(1)}) scale(${((prop.flip ? -1 : 1) * prop.scale).toFixed(3)} ${prop.scale.toFixed(3)})`}>
      <Draw c={c} />
    </G>
  );
}

/** Where the journey begins: a little cottage with smoke from the chimney. */
export function Cottage({ c, x, y }: P & { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Shadow c={c} rx={46} ry={9} />
      <Rect fill={c.trunk} x={18} y={-74} width={10} height={20} />
      <Circle fill={c.white} cx={23} cy={-82} r={6} opacity={0.75} />
      <Circle fill={c.white} cx={28} cy={-92} r={4.5} opacity={0.55} />
      <Rect fill={c.white} x={-34} y={-44} width={68} height={44} rx={4} />
      <Path fill={c.roof} d="M-42,-42 L0,-78 L42,-42 Z" />
      <Rect fill={c.wood} x={-9} y={-24} width={18} height={24} rx={3} />
      <Circle fill={c.yellow} cx={5} cy={-12} r={1.8} />
      <Rect fill={c.waterLight} x={-28} y={-32} width={14} height={12} rx={2} />
      <Rect fill={c.waterLight} x={14} y={-32} width={14} height={12} rx={2} />
    </G>
  );
}

/** A small pond with a lily pad — the meadow's water. */
export function Pond({ c, x, y }: P & { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Ellipse fill={c.patch} cx={0} cy={0} rx={50} ry={22} />
      <Ellipse fill={c.water} cx={0} cy={0} rx={44} ry={18} />
      <Ellipse fill={c.waterLight} cx={-12} cy={-5} rx={14} ry={4} />
      <Path fill={c.leaf} d="M14,4 A8,5 0 1 1 22,4 L18,1 Z" />
    </G>
  );
}

/** The end of the journey: a little castle with flags, beside the last chest. */
export function Castle({ c, x, y }: P & { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Shadow c={c} rx={56} ry={10} />
      {/* Towers */}
      <Rect fill={c.stone} x={-46} y={-78} width={24} height={78} rx={2} />
      <Rect fill={c.stone} x={22} y={-78} width={24} height={78} rx={2} />
      <Rect fill={c.stoneLight} x={-30} y={-58} width={60} height={58} rx={2} />
      {/* Battlements */}
      {[-46, -38, -30].map((bx) => (
        <Rect key={`l${bx}`} fill={c.stone} x={bx} y={-86} width={6} height={10} />
      ))}
      {[22, 30, 38].map((bx) => (
        <Rect key={`r${bx}`} fill={c.stone} x={bx} y={-86} width={6} height={10} />
      ))}
      {[-24, -12, 0, 12].map((bx) => (
        <Rect key={`m${bx}`} fill={c.stoneLight} x={bx} y={-64} width={8} height={8} />
      ))}
      {/* Gate */}
      <Path fill={c.wood} d="M-12,0 L-12,-22 A12,12 0 0 1 12,-22 L12,0 Z" />
      <Rect fill={c.ink} x={-38} y={-60} width={8} height={12} rx={4} opacity={0.55} />
      <Rect fill={c.ink} x={30} y={-60} width={8} height={12} rx={4} opacity={0.55} />
      {/* Flags */}
      <Rect fill={c.ink} x={-35} y={-112} width={2.5} height={28} />
      <Path fill={c.red} d="M-32.5,-112 L-14,-106 L-32.5,-100 Z" />
      <Rect fill={c.ink} x={33} y={-112} width={2.5} height={28} />
      <Path fill={c.yellow} d="M35.5,-112 L54,-106 L35.5,-100 Z" />
    </G>
  );
}

