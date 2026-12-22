/** Every rung has its own weather: sparks, walls of fire, meteors, lightning, then a gold crown over a storm of stars. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { Glyph } from '~/components/Glyph';
import { Bolt, FlameShape } from '~/components/prize/Everyday';
import { GOLD, Paint, Solid, type Stuff } from '~/components/prize/kit';
import { WILD } from '~/theme/motion';
import { color } from '~/theme/tokens';

const r = seeded(41);
const LOT = Array.from({ length: 20 }, () => ({ x: r(), y: r(), at: r(), size: r(), side: r() }));
type Lot = (typeof LOT)[number];

function Spark({ e, t, w, h }: { e: Lot; t: SharedValue<number>; w: number; h: number }) {
  const rise = useAnimatedStyle(() => {
    const p = Math.min(1, t.get() * (1 + e.at * 0.6));
    return { opacity: 1 - p, transform: [{ translateY: -h * (0.4 + e.y * 0.6) * p }, { translateX: Math.sin(p * 8 + e.x * 6) * 26 }, { rotate: `${p * 400}deg` }] };
  });
  return (
    <Animated.View style={[styles.at, { left: e.x * w, top: h }, rise]}>
      <Glyph name="star" size={14 + e.size * 18} color={color.gold} strokeWidth={5} />
    </Animated.View>
  );
}

function Pillar({ i, left, h, fire, core }: { i: number; left: boolean; h: number; fire: Stuff; core: Stuff }) {
  const up = useSharedValue(0);
  const lick = useSharedValue(0);
  const size = 170 - i * 26;
  useEffect(() => {
    up.set(withDelay(i * 90, withSpring(1, WILD)));
    lick.set(withRepeat(withTiming(1, { duration: 260 + i * 40, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [up, lick, i]);
  const burn = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - up.get()) * size * 1.4 }, { scaleY: 0.92 + lick.get() * 0.2 }, { rotate: `${(left ? 8 : -8) + (lick.get() - 0.5) * 8}deg` }] }));
  return (
    <Animated.View style={[styles.at, styles.root, { bottom: undefined, top: h - size * 0.86 - i * 104, [left ? 'left' : 'right']: -size * 0.34 }, burn]}>
      <Svg viewBox="0 0 120 120" width={size} height={size}>
        <Paint of={[fire, core]} />
        <FlameShape fire={fire} core={core} />
      </Svg>
    </Animated.View>
  );
}

function Meteor({ e, w, h, fire, core }: { e: Lot; w: number; h: number; fire: Stuff; core: Stuff }) {
  const t = useSharedValue(0);
  const size = 34 + e.size * 46;
  useEffect(() => {
    t.set(withDelay(e.at * 700, withTiming(1, { duration: 620 + e.size * 200, easing: Easing.in(Easing.quad) })));
  }, [t, e]);
  const fall = useAnimatedStyle(() => ({ opacity: t.get() === 0 ? 0 : 1, transform: [{ translateX: w * (0.35 + e.x * 1.1) - w * 1.1 * t.get() }, { translateY: -120 + (h * 1.25) * t.get() }, { rotate: '34deg' }] }));
  return (
    <Animated.View style={[styles.at, styles.zero, fall]}>
      <Svg viewBox="0 0 120 120" width={size} height={size * 1.5}>
        <Paint of={[fire, core]} />
        <FlameShape fire={fire} core={core} />
      </Svg>
    </Animated.View>
  );
}

function Strike({ i, w, h }: { i: number; w: number; h: number }) {
  const t = useSharedValue(0);
  const size = 130 + (i % 2) * 50;
  useEffect(() => {
    t.set(withDelay(80 + i * 190, withSequence(withTiming(1, { duration: 60 }), withTiming(0.2, { duration: 70 }), withTiming(1, { duration: 50 }), withDelay(130, withTiming(0, { duration: 240 })))));
  }, [t, i]);
  const flash = useAnimatedStyle(() => ({ opacity: t.get(), transform: [{ scale: 0.8 + t.get() * 0.35 }, { rotate: `${i % 2 ? 14 : -14}deg` }] }));
  const spot = [
    [0.02, 0.05],
    [0.62, 0.02],
    [-0.06, 0.52],
    [0.66, 0.5],
    [0.3, -0.02],
  ][i];
  return (
    <Animated.View style={[styles.at, { left: spot[0] * w, top: spot[1] * h }, flash]}>
      <Svg viewBox="0 0 120 120" width={size} height={size}>
        <Paint of={[GOLD]} />
        <Bolt />
      </Svg>
    </Animated.View>
  );
}

const CROWN = 'M14 40L38 62L60 22L82 62L106 40L96 96H24Z';
function Crown({ w, h }: { w: number; h: number }) {
  const t = useSharedValue(0);
  const size = Math.min(190, w * 0.48);
  useEffect(() => {
    t.set(withDelay(420, withSpring(1, WILD)));
  }, [t]);
  const drop = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 3), transform: [{ translateY: (1 - t.get()) * -h * 0.4 }, { rotate: `${(1 - t.get()) * 40 - 7}deg` }] }));
  return (
    <Animated.View style={[styles.at, { left: w / 2 - size / 2, top: h * 0.1 }, drop]}>
      <Svg viewBox="0 0 120 120" width={size} height={size}>
        <Paint of={[GOLD]} />
        <Solid d={CROWN} s={GOLD} soft={7} depth={8} />
        {[14, 60, 106].map((x, i) => (
          <Circle key={x} cx={x} cy={i === 1 ? 20 : 38} r={8} fill={GOLD.hi} stroke={GOLD.d} strokeWidth={2.5} />
        ))}
        <Path d="M30 82H90" stroke={GOLD.dd} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      </Svg>
    </Animated.View>
  );
}

function Wave({ t, late, w, h }: { t: SharedValue<number>; late: number; w: number; h: number }) {
  const grow = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min(1, (t.get() - late) * 2.4));
    return { opacity: p === 0 ? 0 : 0.8 * (1 - p), transform: [{ scale: 0.1 + p * 3.4 }] };
  });
  return <Animated.View style={[styles.wave, { left: w / 2 - 110, top: h * 0.42 - 110 }, grow]} />;
}

export function Sky({ run, w, h, fire, core }: { run: number; w: number; h: number; fire: Stuff; core: Stuff }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: 1500, easing: Easing.out(Easing.quad) }));
  }, [t]);
  return (
    <View style={[StyleSheet.absoluteFill, styles.clip]}>
      {(run < 5 || run >= 10) && LOT.slice(0, run >= 10 ? 20 : 12).map((e, i) => <Spark key={i} e={e} t={t} w={w} h={h} />)}
      {run >= 5 && run < 10 && [0, 1, 2, 3].flatMap((i) => [true, false].map((left) => <Pillar key={`${i}${left}`} i={i} left={left} h={h} fire={fire} core={core} />))}
      {((run >= 7 && run < 10) || run >= 15) && LOT.slice(0, 9).map((e, i) => <Meteor key={i} e={e} w={w} h={h} fire={fire} core={core} />)}
      {run >= 10 && [0, 1, 2, 3, 4].map((i) => <Strike key={i} i={i} w={w} h={h} />)}
      {run >= 10 && [0, 0.12, 0.24].map((late) => <Wave key={late} t={t} late={late} w={w} h={h} />)}
      {run >= 15 && <Crown w={w} h={h} />}
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  at: { position: 'absolute' },
  zero: { left: 0, top: 0 },
  root: { transformOrigin: 'center bottom' },
  wave: { position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 12, borderColor: color.white },
});
