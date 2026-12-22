/** Two seconds before a lesson: Tey crashes in, then what it is, where it goes, and what's up for grabs. Tap to skip. */
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Chunky, Title } from '~/components/celebrate/Glory';
import { at as part, Cracks, Ring, Rock, useClock } from '~/components/celebrate/parts';
import { Quake } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Tey, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { calm, lively, wild } from '~/theme/motion';
import { color, dusk } from '~/theme/tokens';
import { Over } from './Over';
import { Stops } from './Stops';

const STAY_MS = 2700;
/** Time to read what's coming. */
const GOAL_MS = 1100;

const LAND_MS = 430;
/** How he arrives, and what he does once he's up. Never the same one twice running. */
const ENTRANCES: { x: number; y: number; spin: number; then: Act }[] = [
  { x: 0, y: -1, spin: 360, then: 'torch' },
  { x: -1, y: -0.35, spin: 540, then: 'robot' },
  { x: 1, y: -0.35, spin: -540, then: 'floss' },
  { x: 0, y: -1, spin: -360, then: 'shades' },
  { x: 1, y: -0.8, spin: -360, then: 'rock' },
];
let lastWay = -1;

/** He falls out of the sky, cracks the floor, and gets up like it was planned. */
function Entrance({ size, tone }: { size: number; tone: string }) {
  const reduce = useReducedMotion();
  const { width: w, height: h } = useWindowDimensions();
  const [way] = useState(() => ENTRANCES[(lastWay = (lastWay + 1 + Math.floor(Math.random() * (ENTRANCES.length - 1))) % ENTRANCES.length)]);
  const [up, setUp] = useState(reduce);
  const t = useClock(1600);
  useEffect(() => {
    const land = setTimeout(() => {
      play('slam');
      haptic.heavy();
    }, LAND_MS);
    const rise = setTimeout(() => setUp(true), LAND_MS + 330);
    return () => {
      clearTimeout(land);
      clearTimeout(rise);
    };
  }, []);
  const fall = useAnimatedStyle(() => {
    const p = part(t.get(), 0, LAND_MS);
    const left = 1 - p * p;
    return { transform: [{ translateX: way.x * w * 0.8 * (1 - p) }, { translateY: way.y * h * 0.6 * left }, { rotate: `${way.spin * (1 - p)}deg` }] };
  });
  const [x, y] = [size / 2, size * 1.1];
  return (
    <View style={{ width: size, height: size * 1.14, marginBottom: size * 0.24 }}>
      {!reduce && <Cracks t={t} from={LAND_MS} x={x} y={y} tone={dusk(tone)} />}
      {!reduce && <Ring t={t} from={LAND_MS} x={x} y={y} flat c={color.white} />}
      {!reduce && Array.from({ length: 10 }, (_, i) => <Rock key={i} t={t} i={i} from={LAND_MS} x={x} y={y} c={i % 3 ? dusk(tone) : color.gold} />)}
      <Animated.View style={fall}>
        <Tey act={up ? way.then : 'slam'} size={size} floating shy />
      </Animated.View>
    </View>
  );
}

export function Launch({ title, names, at, tone, back, upTo, goals = [], onDone }: { /** What they'll be able to do, on the first lesson of a course. */ goals?: string[]; title: string; names: string[]; at: number; tone: string; /** How far they were when they left, 1–100; null for a fresh start. */ back: number | null; /** The most this lesson can pay; null when it pays nothing new. */ upTo: number | null; onDone: () => void }) {
  const count = goals.length;
  const { height } = useWindowDimensions();
  // With goals to read there's only room for him on a tall phone.
  const hero = height < (count ? 780 : 640) ? 0 : Math.round(Math.min(count ? 124 : 176, height * 0.2));
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLanded(true), LAND_MS);
    return () => clearTimeout(t);
  }, []);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const t = setTimeout(() => done.current(), STAY_MS + Math.min(3, count) * GOAL_MS);
    return () => clearTimeout(t);
  }, [count]);
  return (
    <Over tone={tone}>
      <Pressable style={styles.fill} accessibilityRole="button" accessibilityLabel="Start now" onPress={onDone}>
        <Quake tone={tone} on={landed && hero > 0}>
        <Stage tone={tone}>
          {hero > 0 && <Entrance size={hero} tone={tone} />}
          <Animated.View entering={lively(FadeInDown.delay(hero ? LAND_MS + 60 : 80))} style={styles.words}>
            <Txt size={17} weight="heavy" center color={color.onColorSoft}>
              {back ? `Welcome back! You're ${back}% through` : "Let's go!"}
            </Txt>
            <Title size={title.length > 34 ? 32 : 40} tone={tone}>
              {title}
            </Title>
          </Animated.View>
          <Animated.View entering={lively(FadeInDown.delay(hero ? LAND_MS + 220 : 260))} style={styles.stops}>
            <Stops names={names} at={at} tone={tone} />
          </Animated.View>
          {goals.length > 0 && (
            <View style={styles.goals}>
              {goals.slice(0, 3).map((g, i) => (
                <Animated.View key={g} entering={calm(FadeInDown.delay((hero ? LAND_MS + 340 : 420) + i * 260))} style={styles.goal}>
                  <Art name="target" size={34} />
                  <Txt size={17} weight="bold" leading={1.3} color={color.white} style={styles.fill}>
                    {g}
                  </Txt>
                </Animated.View>
              ))}
            </View>
          )}
          {upTo !== null && (
            <Animated.View entering={wild(ZoomIn.delay(hero ? LAND_MS + 480 : 560))} style={styles.prize} accessible accessibilityLabel={`Up to ${upTo} XP`}>
              <Txt size={19} weight="heavy" color={color.white}>
                Up to
              </Txt>
              <Art name="xp" size={52} />
              <Chunky size={44}>{`${upTo} XP`}</Chunky>
            </Animated.View>
          )}
        </Stage>
        </Quake>
      </Pressable>
    </Over>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  words: { gap: 6 },
  stops: { alignSelf: 'stretch', marginTop: 20 },
  goals: { alignSelf: 'stretch', gap: 10, marginTop: 16 },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  prize: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 20 },
});
