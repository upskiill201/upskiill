/** A new level: Tey takes off, the sky goes by, and the number turns over at the top. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { levelProgress } from '@/lib/level';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Confetti } from '~/components/Confetti';
import { GOLD } from '~/components/prize/kit';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { lively, wild } from '~/theme/motion';
import { color, mix } from '~/theme/tokens';
import { Title, useSmall } from './Glory';
import { at, Blaze, useClock, type Clock } from './parts';
import { hitMs, Impact, Quake, useHit } from './Reveal';
import { Rolling } from './Rolling';
import { Stage } from './Stage';

const TONE = color.brandDeep;
const SKY = mix(color.indigo, 55, color.brandDeep);
const LINES = 18;

/** The sky going by, faster and faster. */
function Wind({ i, t, w, h }: { i: number; t: Clock; w: number; h: number }) {
  const x = ((i * 53 + 11) % 100) / 100;
  const long = 60 + ((i * 31) % 90);
  const go = useAnimatedStyle(() => {
    const now = t.get();
    const run = now * (0.0006 + now * 0.0000016) + i * 0.137;
    return { opacity: at(now, 60, 260) * 0.55, transform: [{ translateY: (run % 1) * (h + long * 2) - long }, { scaleY: 0.5 + at(now, 0, 900) * 1.4 }] };
  });
  return <Animated.View style={[styles.wind, { left: x * w, height: long, width: 3 + (i % 3) * 2 }, go]} />;
}

function Flight({ ms }: { ms: number }) {
  const { width: w, height: h } = useWindowDimensions();
  const t = useClock(ms);
  const size = Math.min(230, w * 0.56);
  const him = useAnimatedStyle(() => {
    const now = t.get();
    const crouch = at(now, 0, 200);
    const up = at(now, 200, ms - 200);
    const gone = up ** 2.4;
    return {
      transform: [
        { translateX: Math.sin(now / 38) * 5 * up },
        { translateY: h * 0.26 + Math.sin(crouch * Math.PI) * 26 - up * h * 0.3 - gone * h * 0.8 },
        { scaleX: 1 - up * 0.08 },
        { scaleY: 1 - Math.sin(crouch * Math.PI) * 0.14 + up * 0.12 },
      ],
    };
  });
  const jet = useAnimatedStyle(() => ({ opacity: at(t.get(), 200, 60), transform: [{ scaleY: 0.7 + at(t.get(), 200, 500) * 1.3 + Math.sin(t.get() / 21) * 0.14 }] }));
  return (
    <View style={[styles.fill, styles.sky]} accessible={false}>
      {Array.from({ length: LINES }, (_, i) => (
        <Wind key={i} i={i} t={t} w={w} h={h} />
      ))}
      <View style={styles.middle}>
        <Animated.View style={him}>
          <Animated.View style={[styles.jet, { left: size / 2 - 34, top: size * 0.98 }, jet]}>
            <View style={styles.flame} />
            <View style={styles.hot} />
          </Animated.View>
          <Tey act="torch" size={size} floating shy />
        </Animated.View>
      </View>
    </View>
  );
}

export function LevelUp({ xp, gained, onDone }: { /** All of it, after the lesson. */ xp: number; gained: number; onDone: () => void }) {
  const hit = useHit('levelUp');
  return (
    <Quake tone={hit ? TONE : SKY} on={hit} big>
      {hit ? <Arrived xp={xp} gained={gained} onDone={onDone} /> : <Flight ms={hitMs('levelUp')} />}
    </Quake>
  );
}

function Arrived({ xp, gained, onDone }: { xp: number; gained: number; onDone: () => void }) {
  const reduce = useReducedMotion();
  const small = useSmall();
  const { height } = useWindowDimensions();
  const now = levelProgress(xp);
  const was = levelProgress(xp - gained).level;
  const [spoken] = useState(() => say.level(now.level));
  const [rolling, setRolling] = useState(reduce);
  useEffect(() => {
    const t = setTimeout(() => {
      setRolling(true);
      play('rollOver');
      haptic.press();
    }, 420);
    return () => clearTimeout(t);
  }, []);
  const size = Math.round(Math.max(110, Math.min(200, height * 0.22)));
  return (
    <View style={[styles.fill, { backgroundColor: TONE }]}>
      <Stage tone={TONE} says={{ line: spoken, act: 'shades', wait: 1300 }} footer={<Button kind="inverted" tone={TONE} label="Continue" onPress={onDone} />}>
        <Impact at={0.38} big />
        <Confetti pieces={80} top={0.32} />
        <Animated.View entering={wild(ZoomIn.delay(560))} style={styles.front}>
          <Title size={small ? 44 : 54} tone={TONE}>
            Level up!
          </Title>
        </Animated.View>
        <View style={{ width: size * 1.32, alignItems: 'center' }}>
          <Blaze size={size * 1.32} />
          <Rolling key={String(rolling)} from={was} to={rolling ? now.level : was} size={size} s={GOLD} />
        </View>
        <Animated.View entering={lively(FadeInDown.delay(700))} style={styles.bar}>
          <Bar value={now.percent / 100} from={0} tone={color.gold} back={color.chip} height={18} delay={900} />
          <Txt size={16} weight="heavy" center color={color.white}>
            {now.toNext} XP to Level {now.level + 1}
          </Txt>
        </Animated.View>
      </Stage>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  front: { zIndex: 1 },
  sky: { backgroundColor: SKY, overflow: 'hidden' },
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  wind: { position: 'absolute', top: 0, borderRadius: 4, backgroundColor: color.white },
  jet: { position: 'absolute', width: 68, height: 120, transformOrigin: 'center top', alignItems: 'center' },
  flame: { position: 'absolute', top: 0, width: 62, height: 120, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderBottomLeftRadius: 31, borderBottomRightRadius: 31, backgroundColor: color.amber },
  hot: { position: 'absolute', top: 0, width: 32, height: 78, borderTopLeftRadius: 12, borderTopRightRadius: 12, borderBottomLeftRadius: 16, borderBottomRightRadius: 16, backgroundColor: color.white },
  bar: { alignSelf: 'stretch', gap: 8, marginHorizontal: 24, marginTop: 8 },
});
