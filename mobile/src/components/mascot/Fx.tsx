/** What drifts off him: notes from his headphones, thoughts, sleep, a tear. Drawn on his 300 × 290. */
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import type { Body } from './acts';
import { color as c } from '~/theme/tokens';
import { TEY } from './palette';

export type FxKind = 'notes' | 'dots' | 'zzz' | 'tear' | 'stars' | 'sparks';
/** These fly behind him. */
export const UNDER: ReadonlySet<FxKind> = new Set<FxKind>(['stars', 'sparks']);
const COUNT: Record<FxKind, number> = { notes: 2, dots: 3, zzz: 3, tear: 1, stars: 7, sparks: 8 };

function Bit({ clock, k, kind, i, ink }: { clock: SharedValue<Body>; k: number; kind: FxKind; i: number; ink: string }) {
  const move = useAnimatedStyle(() => {
    const { s } = clock.get();
    const sin = Math.sin;
    let x = 0;
    let y = 0;
    let scale = 1;
    let turn = 0;
    let opacity = 1;
    if (kind === 'notes') {
      const p = (s * 0.3 + i / 2) % 1;
      x = 246 + sin(p * 7) * 8 + i * 6;
      y = 70 - p * 66;
      scale = 0.75 + p * 0.3;
      turn = sin(p * 6) * 12;
      opacity = sin(p * Math.PI);
    } else if (kind === 'dots') {
      const up = Math.max(0, sin(s * 4 - i * 0.7));
      x = 238 + i * 15;
      y = 44 - i * 14 - up * 6;
      scale = 0.5 + i * 0.22;
      opacity = 0.35 + up * 0.65;
    } else if (kind === 'zzz') {
      const p = (s * 0.33 + i / 3) % 1;
      x = 234 + p * 32;
      y = 58 - p * 60;
      scale = 0.5 + p * 0.6;
      turn = sin(p * 6) * 12;
      opacity = sin(p * Math.PI);
    } else if (kind === 'stars') {
      const p = (s * 0.8 + i / 7) % 1;
      x = 150 + Math.cos(i * 2.4) * (95 + p * 60);
      y = 125 + sin(i * 2.4) * (85 + p * 50);
      scale = sin(p * Math.PI) * 0.9;
      turn = p * 160;
    } else if (kind === 'sparks') {
      const p = (s * 1.2 + i * 0.37) % 1;
      x = 30 + i * 34 + sin(s * 4 + i) * 7;
      y = 262 - p * 235;
      scale = (1 - p) * 0.8;
    } else {
      const p = Math.min(1, ((s * 0.42) % 1) * 1.25);
      x = 110;
      y = 160 + p * p * 98;
      scale = Math.min(1, p * 6);
      opacity = p >= 1 ? 0 : 1 - p ** 5;
    }
    return { opacity, transform: [{ translateX: (x - 15) * k }, { translateY: (y - 15) * k }, { scale }, { rotate: `${turn}deg` }] };
  });
  const star = [c.gold, ink, c.correct, TEY.cups][i % 4];
  return (
    <Animated.View style={[styles.bit, move]}>
      <Svg width={30 * k} height={30 * k} viewBox="-15 -15 30 30">
        {kind === 'notes' && (
          <>
            <Path d="M4 9V-9l8 -3" stroke={ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Ellipse cx={-1} cy={9.5} rx={5.5} ry={4.4} fill={ink} />
          </>
        )}
        {kind === 'dots' && <Circle r={11} fill={ink} />}
        {kind === 'zzz' && <Path d="M-8 -8H8L-8 8H8" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
        {kind === 'stars' && <Path d="M0 -11L3.4 -3.4L11 0L3.4 3.4L0 11L-3.4 3.4L-11 0L-3.4 -3.4Z" fill={star} stroke={star} strokeWidth={4} strokeLinejoin="round" />}
        {kind === 'sparks' && <Circle r={11} fill={[c.gold, c.amber, c.wrong][i % 3]} />}
        {kind === 'tear' && <Path d="M0 -12q11 12 0 21q-11 -9 0 -21z" fill={TEY.tear} stroke={TEY.tear} strokeWidth={3} strokeLinejoin="round" />}
      </Svg>
    </Animated.View>
  );
}

export function Fx({ clock, k, kind, ink }: { clock: SharedValue<Body>; k: number; kind: FxKind; ink: string }) {
  return Array.from({ length: COUNT[kind] }, (_, i) => <Bit key={`${kind}${i}`} clock={clock} k={k} kind={kind} i={i} ink={ink} />);
}

const styles = StyleSheet.create({ bit: { position: 'absolute', left: 0, top: 0 } });
