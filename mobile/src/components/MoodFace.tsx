/** How Teyro feels, from 1 to 5, as five faces Teyro drew. */
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { color, mix, shade } from '~/theme/tokens';

export const MOODS = [
  { value: 1, label: 'Frustrating', face: mix(color.red, 78, color.white) },
  { value: 2, label: 'Not great', face: mix(color.amber, 55, color.red) },
  { value: 3, label: 'Okay', face: color.gold },
  { value: 4, label: 'Good', face: mix(color.gold, 45, color.correct) },
  { value: 5, label: 'Love it', face: color.correct },
];
const MOUTH = ['M20 46q12-12 24 0', 'M22 44q10-6 20 0', 'M22 42h20', 'M21 40q11 10 22 0', 'M18 37h28c0 10-6 16-14 16s-14-6-14-16Z'];
const BROW = ['M16 20l10 4M48 20l-10 4', 'M17 22l8-1M47 22l-8-1', '', '', ''];

export function MoodFace({ value, size }: { value: number; size: number }) {
  const i = value - 1;
  const skin = MOODS[i].face;
  const open = value === 5;
  return (
    <Svg viewBox="0 0 64 64" width={size} height={size} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Circle cx="32" cy="34" r="27" fill={shade(skin)} />
      <Circle cx="32" cy="31" r="27" fill={skin} />
      <Path d="M13 23a20 20 0 0 1 9-9" stroke={color.white} strokeWidth={3.4} opacity={0.6} />
      {open ? <Path d="M17 28q4-6 8 0M39 28q4-6 8 0" stroke={color.ink} strokeWidth={4} /> : <><Ellipse cx="22" cy="29" rx="3.6" ry="4.6" fill={color.ink} /><Ellipse cx="42" cy="29" rx="3.6" ry="4.6" fill={color.ink} /></>}
      {BROW[i] !== '' && <Path d={BROW[i]} stroke={color.ink} strokeWidth={3.4} />}
      <Path d={MOUTH[i]} stroke={open ? undefined : color.ink} strokeWidth={4} fill={open ? color.ink : undefined} />
      {open && <Path d="M24 49q8-6 16 0-3 4-8 4t-8-4Z" fill={color.wrong} />}
    </Svg>
  );
}
