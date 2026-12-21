/** The bottom bar's own drawings: chunky, glossy, Teyro's (40 × 40). The You tab shows your face instead. */
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ART } from '~/theme/art';

export type TabArtName = 'home' | 'quests' | 'leagues' | 'friends';

const shine = { fill: ART.w, opacity: 0.35 } as const;

function Home() {
  return (
    <G>
      <Rect x={8.5} y={17} width={23} height={18} rx={3.5} fill={ART.y} />
      <Rect x={8.5} y={30} width={23} height={5} rx={2.5} fill={ART.yd} opacity={0.35} />
      <Path d="M20 4.5L36 17.2c1.2 1 .5 2.8-1 2.8H5c-1.5 0-2.2-1.8-1-2.8z" fill={ART.r} stroke={ART.r} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M20 4.5L36 17.2c1.2 1 .5 2.8-1 2.8H24z" fill={ART.rd} opacity={0.35} />
      <Rect x={16} y={23.5} width={8} height={11.5} rx={3} fill={ART.o} />
      <Circle cx={22} cy={29.5} r={1} fill={ART.od} />
      <Ellipse cx={13} cy={11.5} rx={3.4} ry={1.4} transform="rotate(-38 13 11.5)" {...shine} />
    </G>
  );
}

function Quests() {
  return (
    <G>
      <Circle cx={20} cy={21} r={15} fill={ART.r} />
      <Circle cx={20} cy={21} r={10.5} fill={ART.w} />
      <Circle cx={20} cy={21} r={6.2} fill={ART.r} />
      <Circle cx={20} cy={21} r={2.4} fill={ART.w} />
      <Path d="M20 21L33 8" stroke={ART.yd} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M31.5 4.5l1 4 4 1-3.4 3.4-4.4-1.1-1.1-4.4z" fill={ART.y} stroke={ART.yd} strokeWidth={1.4} strokeLinejoin="round" />
      <Ellipse cx={12.5} cy={12.5} rx={3.6} ry={1.6} transform="rotate(-45 12.5 12.5)" {...shine} />
    </G>
  );
}

function Leagues() {
  return (
    <G>
      <Path d="M20 3.5l13 4.6v10.4c0 8.6-5.6 14.2-13 18-7.4-3.8-13-9.4-13-18V8.1z" fill={ART.y} stroke={ART.yd} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M20 3.5l13 4.6v10.4c0 8.6-5.6 14.2-13 18z" fill={ART.yd} opacity={0.22} />
      <Path d="M20 11.5l2.5 5.1 5.6.8-4 3.9 1 5.6L20 24.2l-5.1 2.7 1-5.6-4-3.9 5.6-.8z" fill={ART.w} stroke={ART.w} strokeWidth={1.4} strokeLinejoin="round" />
      <Ellipse cx={12.8} cy={11} rx={2.8} ry={1.3} transform="rotate(-30 12.8 11)" {...shine} />
    </G>
  );
}

function Friends() {
  return (
    <G>
      <Circle cx={27} cy={14.5} r={6} fill={ART.t} />
      <Path d="M17.5 33c0-6.4 4.3-10.6 9.5-10.6s9.5 4.2 9.5 10.6z" fill={ART.t} />
      <Circle cx={15} cy={15.5} r={7} fill={ART.v} />
      <Path d="M3.5 35.5c0-7.4 5-12.2 11.5-12.2s11.5 4.8 11.5 12.2z" fill={ART.v} />
      <Ellipse cx={12} cy={12} rx={2.4} ry={1.2} transform="rotate(-35 12 12)" {...shine} />
    </G>
  );
}

const DRAW: Record<TabArtName, () => React.JSX.Element> = { home: Home, quests: Quests, leagues: Leagues, friends: Friends };

export function TabArt({ name, size = 34 }: { name: TabArtName; size?: number }) {
  const Draw = DRAW[name];
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Draw />
    </Svg>
  );
}
