/**
 * Tey takes the room. Between two questions the page clears, he comes flying in
 * and the run goes through him: a landing that splits the floor, a bolt to the
 * head, a power-up he can barely hold, and at fifteen, a king. The sound's hits
 * (scripts/sounds-game.cjs) and what you see happen on the same beat.
 */
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { ComboRung } from '@/lib/lesson/hype';
import { Chunky } from '~/components/celebrate/Glory';
import { at, Aura, Core, Cracks, Crown, Mote, pop, Ring, Rock } from '~/components/celebrate/parts';
import { Tey, TeyCoat, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { heatOf } from '~/lib/lessonRun';
import { play } from '~/lib/sounds';
import { stormLine } from '~/lib/voice';
import { color, mix, tint } from '~/theme/tokens';
import type { Spot } from './Flights';
import { HEAT } from './heat';
import { Smoke, Strike } from './Strike';

type Rung = 5 | 7 | 10 | 15;
/** When the sound hits, and what he's doing from when. */
const SHOW: Record<Rung, { sound: 'run5' | 'run7' | 'run10' | 'run15'; hit: number; ms: number; acts: [number, Act][] }> = {
  5: { sound: 'run5', hit: 520, ms: 2050, acts: [[0, 'yes'], [500, 'slam'], [980, 'torch']] },
  7: { sound: 'run7', hit: 640, ms: 2350, acts: [[0, 'wow'], [1290, 'flex']] },
  10: { sound: 'run10', hit: 760, ms: 2400, acts: [[0, 'yes'], [210, 'charge'], [760, 'flex']] },
  15: { sound: 'run15', hit: 920, ms: 3200, acts: [[0, 'yes'], [260, 'charge'], [1560, 'flex']] },
};
const CROWNED = 1420;
const LEAVE = 260;

export interface StormProps {
  run: number;
  rung: ComboRung;
  gain: number;
  /** What this rung changes. */
  news?: string | null;
  /** The live tip of the bar. */
  from: Spot;
  /** He's on his way out: whatever comes next can take its place behind him. */
  onLeave: () => void;
  onDone: () => void;
}

export function Storm({ run, rung, gain, news, from, onLeave, onDone }: StormProps) {
  const reduce = useReducedMotion();
  const { width: w, height: h } = useWindowDimensions();
  const key = (run >= 15 ? 15 : run >= 10 ? 10 : run >= 7 ? 7 : 5) as Rung;
  const { sound, hit, ms, acts } = SHOW[key];
  const { tone } = HEAT[heatOf(run) || 1];
  const [side] = useState(() => (Math.random() < 0.5 ? -1 : 1));
  const [quip] = useState(() => stormLine(key));
  const [act, setAct] = useState<Act>(reduce ? 'flex' : acts[0][1]);
  const [zap, setZap] = useState(0);
  const [struck, setStruck] = useState(false);
  const [king, setKing] = useState(reduce && key === 15);
  const t = useSharedValue(reduce ? hit + 900 : 0);
  const done = useEffectEvent(onDone);
  const left = useRef(false);
  const leave = useEffectEvent(() => {
    if (left.current) return;
    left.current = true;
    onLeave();
  });
  const skip = () => {
    if (left.current) return;
    left.current = true;
    onLeave();
    onDone();
  };

  useEffect(() => {
    play(sound);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const when = (ms: number, f: () => void) => timers.push(setTimeout(f, ms));
    if (reduce) {
      haptic.success();
      when(1450, () => leave());
      when(1500, () => done());
      return () => timers.forEach(clearTimeout);
    }
    t.set(withTiming(ms, { duration: ms, easing: Easing.linear }));
    acts.slice(1).forEach(([from, a]) => when(from, () => setAct(a)));
    // It fills up under the thumb too, quicker and quicker, then hits.
    for (let n = 140, gap = 110; n < hit - 40; n += gap, gap = Math.max(48, gap * 0.86)) when(n, haptic.select);
    when(hit, () => {
      haptic.heavy();
      if (key === 7 || key === 15) {
        setStruck(true);
        setZap(1);
      }
    });
    when(hit + 110, haptic.heavy);
    if (key === 7) [900, 1160].forEach((n) => when(n, haptic.heavy));
    if (key === 15) {
      when(1160, haptic.heavy);
      when(CROWNED, () => (setKing(true), haptic.heavy()));
      when(CROWNED + 120, haptic.success);
    }
    when(ms - 270, () => leave());
    when(ms, () => done());
    return () => timers.forEach(clearTimeout);
  }, [reduce, sound, hit, ms, acts, key, t]);

  const size = Math.min(262, w * 0.62, h * 0.31);
  const x = w / 2;
  // A crown needs headroom.
  const y = h * (key === 15 ? 0.585 : 0.55);
  const floor = y + size * 0.58;
  // The last hit is the one that lifts him.
  const bloom = key === 15 ? CROWNED : key === 7 ? 1290 : hit;

  const page = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() / 110) * (1 - at(t.get(), ms - 90, 90)) }));
  const night = useAnimatedStyle(() => ({ opacity: at(t.get(), hit - 60, 110) }));
  const quake = useAnimatedStyle(() => {
    const now = t.get();
    let shake = 0;
    const hits = key === 7 ? [hit, 900, 1160] : key === 15 ? [hit, 1160, CROWNED] : [hit];
    for (const n of hits) if (now > n) shake += Math.exp(-(now - n) / 130) * (key === 15 ? 20 : key === 10 ? 18 : 14);
    // It starts to tremble before it goes.
    if (key >= 10 && now > 300 && now < hit) shake += ((now - 300) / (hit - 300)) * 4;
    return { transform: [{ translateX: Math.sin(now * 0.09) * shake }, { translateY: Math.cos(now * 0.117) * shake * 0.8 }] };
  });
  const hero = useAnimatedStyle(() => {
    const now = t.get();
    const land = key === 5 ? hit : key === 7 ? 330 : 240;
    const p = at(now, 0, land);
    const out = at(now, ms - LEAVE, LEAVE);
    const lift = key >= 10 ? at(now, 260, hit - 260) * size * 0.2 * (1 - at(now, bloom + 500, 300)) : 0;
    const boom = pop(at(now, bloom, 480));
    const grown = key === 5 ? 1 : 0.86 + (now > bloom ? boom * 0.24 : at(now, 260, hit - 260) * -0.08);
    // Down hard: he lands faster than he left.
    const air = Math.sin(Math.min(1, p * 0.94) * Math.PI);
    return {
      transform: [
        { translateX: side * w * 0.75 * (1 - p) },
        { translateY: h * 0.34 * (1 - p) - air * h * 0.3 - lift - Math.sin(Math.min(1, out * 2) * Math.PI) * 22 + out * out * h * 0.75 },
        { rotate: `${side * (p - 1) * 360 + out * side * 26}deg` },
        { scale: (0.45 + p * 0.55) * grown },
      ],
    };
  });
  const number = useAnimatedStyle(() => {
    const p = at(t.get(), hit, 240);
    const out = at(t.get(), ms - 240, 240);
    const slam = 1 - (1 - p) ** 3;
    return { opacity: Math.min(1, p * 4) * (1 - out), transform: [{ translateY: -out * 180 }, { scale: (3.4 - slam * 2.4) * (1 - out * 0.6) }, { rotate: `${(1 - slam) * -14 - 3}deg` }] };
  });
  const words = useAnimatedStyle(() => {
    const p = pop(at(t.get(), hit + 230, 380));
    return { opacity: Math.min(1, p * 2) * (1 - at(t.get(), ms - 240, 160)), transform: [{ translateY: (1 - p) * 40 }] };
  });
  const auraSize = size * (key === 15 ? 2.5 : 2.3);
  const strike = struck && <Strike power={key === 15 ? 3 : 2} from={from} via={{ x, y: y - size * 0.5 }} floor={key === 15 ? floor : y - size * 0.44} bare />;

  return (
    <Animated.View style={[styles.all, page]} accessible accessibilityLiveRegion="assertive" accessibilityLabel={`${run} in a row. ${rung.name}. ${news ?? (gain > 0 ? `${gain} more XP.` : '')}`}>
      <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
        <Rect width={w} height={h} fill={mix(color.indigo, 24, color.ink)} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, night]}>
        <Svg width={w} height={h}>
          <Defs>
            <RadialGradient id={`storm${key}`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={h * 0.6}>
              <Stop offset="0" stopColor={tone} />
              <Stop offset="0.45" stopColor={mix(tone, 62, color.ink)} />
              <Stop offset="1" stopColor={mix(tone, 14, color.ink)} />
            </RadialGradient>
          </Defs>
          <Rect width={w} height={h} fill={`url(#storm${key})`} />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, quake]}>
        {!reduce && key !== 5 && <Core t={t} x={x} y={y} until={hit} size={size * 1.7} c={tone} />}
        {!reduce && key === 5 && <Cracks t={t} from={hit} x={x} y={floor} tone={tone} />}
        {!reduce && key !== 7 && <Ring t={t} from={hit} x={x} y={key === 5 ? floor : y} flat={key === 5} c={color.white} />}
        {!reduce && key !== 5 && [0, 130].map((late) => <Ring key={late} t={t} from={bloom + late} x={x} y={y} c={late ? color.gold : color.white} />)}
        {!reduce && key === 5 && Array.from({ length: 8 }, (_, i) => <Smoke key={i} i={i} t={t} from={hit} x={x} y={floor} />)}
        {!reduce && key === 5 && Array.from({ length: 12 }, (_, i) => <Rock key={i} t={t} i={i} from={hit} x={x} y={floor} c={i % 3 ? mix(tone, 55, color.ink) : color.gold} />)}
        {key !== 5 && [0, 1, 2].map((i) => <Aura key={i} t={t} i={i} from={reduce ? 0 : bloom} until={reduce ? 1e6 : ms - LEAVE + 60} size={auraSize} x={x} y={y - size * 0.02} fill={key === 10 ? tint(tone, 55) : color.gold} />)}
        {!reduce && Array.from({ length: 22 }, (_, i) => <Mote key={i} t={t} i={i} x={x} y={key === 5 ? floor : y} until={hit} reach={w * 0.7} />)}
        {key === 15 && strike}
        <Animated.View style={[styles.free, key === 15 && styles.front, { left: x - size / 2, top: y - size * 0.57 }, !reduce && hero]}>
          <TeyCoat coat={king ? 'royal' : 'blue'}>
            <Tey act={act} zap={zap} size={size} floating shy />
          </TeyCoat>
          {key === 15 && <Crown t={t} from={CROWNED} x={size * 0.47} y={size * 0.17} size={size * 0.48} />}
        </Animated.View>
        {key !== 15 && strike}
      </Animated.View>
      <Animated.View style={[styles.top, { top: Math.max(from.y + 30, h * 0.15) }, number]}>
        <Txt size={24} weight="display" caps center leading={1.1} color={color.white}>
          {rung.name}
        </Txt>
        <Chunky size={Math.min(62, w * 0.155)}>{`${run} in a row!`}</Chunky>
      </Animated.View>
      <Animated.View style={[styles.words, { top: floor + size * 0.32 }, words]}>
        <Txt size={21} weight="heavy" center leading={1.25} color={color.white}>
          {quip}
        </Txt>
        {(news || gain > 0) && (
          <View style={styles.prize}>
            <Txt size={16} weight="heavy" center color={color.ink}>
              {news ?? `+${gain} XP`}
            </Txt>
          </View>
        )}
      </Animated.View>
      <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel="Next question" onPress={skip} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, zIndex: 10, overflow: 'hidden' },
  free: { position: 'absolute' },
  top: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  front: { zIndex: 10 },
  words: { position: 'absolute', left: 64, right: 64, alignItems: 'center', gap: 10 },
  prize: { marginHorizontal: -48, borderRadius: 16, backgroundColor: color.gold, paddingHorizontal: 15, paddingVertical: 6 },
});
