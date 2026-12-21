/**
 * The camp: six seats round a fire, yours and five friends'. Everyone who
 * learned today is lit by it, and the more who did, the higher it burns.
 */
import { memo, useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Art } from '~/components/Art';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { FlameShape } from '~/components/prize/Everyday';
import { FIRE, GOLD, Paint } from '~/components/prize/kit';
import { Logs } from '~/components/prize/Social';
import { PropAt } from '~/components/Scenery';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { first, fireSize } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Worn } from '~/lib/shop';
import type { Buddies, Buddy, Person } from '~/shared/network-types';
import { skyNow, WORLD } from '~/theme/sky';
import { color, mix, tint } from '~/theme/tokens';

const W = 390;
const FACE = 60;
/** How far above the bottom the fire sits. */
const BASE = 116;
/** From the fire: yours first, then friends from the closest seat out. */
const SEATS = [
  [-140, 34],
  [140, 34],
  [-120, -50],
  [120, -50],
  [-52, -110],
  [52, -110],
] as const;
const TREES = [
  { kind: 'pine', x: 8, y: 92, scale: 0.9 },
  { kind: 'pine', x: 48, y: 74, scale: 0.62 },
  { kind: 'pine', x: 352, y: 76, scale: 0.7 },
  { kind: 'pine', x: 386, y: 96, scale: 1 },
  { kind: 'bush', x: 24, y: 214, scale: 0.9 },
  { kind: 'rock', x: 362, y: 226, scale: 0.8 },
  { kind: 'grass', x: 96, y: 238, scale: 0.9 },
  { kind: 'grass', x: 300, y: 244, scale: 0.8 },
] as const;

/** The sky this page is always under: the fire needs the dark. */
export const campSky = () => (skyNow() === 'night' ? 'night' : 'evening');

const Clearing = memo(function Clearing({ heat }: { heat: number }) {
  const { ground, props } = WORLD.dark;
  return (
    <Svg viewBox="0 0 390 280" width="100%" height="100%">
      <Defs>
        <RadialGradient id="fireGlow" gradientUnits="userSpaceOnUse" cx="195" cy="168" r="190" gradientTransform="translate(0 50) scale(1 0.7)">
          <Stop offset="0" stopColor={color.gold} stopOpacity={0.25 + heat * 0.6} />
          <Stop offset="0.45" stopColor={color.amber} stopOpacity={0.08 + heat * 0.34} />
          <Stop offset="1" stopColor={color.amber} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Path fill={ground.nearShade} d="M-10 290V66C70 26 320 26 400 66V290Z" />
      <Path fill={ground.near} d="M-10 290V78C70 38 320 38 400 78V290Z" />
      {TREES.map((p, i) => (
        <PropAt key={i} c={props} prop={{ ...p, flip: false, delay: 0 }} />
      ))}
      <Rect width="390" height="290" fill="url(#fireGlow)" />
    </Svg>
  );
});

const FlameArt = memo(function FlameArt({ size }: { size: number }) {
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <Paint of={[FIRE, GOLD]} />
      <FlameShape />
    </Svg>
  );
});

/** One tongue of the fire, never still. */
function Tongue({ size, x, wait, grow, share }: { size: number; x: number; wait: number; grow: SharedValue<number>; share: number }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    t.set(withDelay(wait, withRepeat(withSequence(withTiming(1, { duration: 260 }), withTiming(0.2, { duration: 190 }), withTiming(0.8, { duration: 230 }), withTiming(0, { duration: 300 })), -1)));
  }, [reduce, t, wait]);
  const burn = useAnimatedStyle(() => {
    const g = grow.get() * share;
    return { transform: [{ skewX: `${(t.get() - 0.5) * 5}deg` }, { scaleX: g * (1.04 - t.get() * 0.07) }, { scaleY: g * (0.94 + t.get() * 0.12) }] };
  });
  return (
    <Animated.View style={[styles.tongue, { width: size, height: size, left: x - size / 2 }, burn]}>
      <FlameArt size={size} />
    </Animated.View>
  );
}

const EMBERS = [
  { x: -14, drift: -22, wait: 0, ms: 2300 },
  { x: 10, drift: 18, wait: 700, ms: 2700 },
  { x: 0, drift: -8, wait: 1300, ms: 2100 },
  { x: 18, drift: 30, wait: 1900, ms: 2900 },
] as const;
function Ember({ x, drift, wait, ms, rise }: (typeof EMBERS)[number] & { rise: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withRepeat(withTiming(1, { duration: ms, easing: Easing.out(Easing.quad) }), -1)));
  }, [t, wait, ms]);
  const fly = useAnimatedStyle(() => ({ opacity: t.get() === 0 ? 0 : 1 - t.get(), transform: [{ translateX: x + drift * t.get() }, { translateY: -rise * t.get() }, { scale: 1 - t.get() * 0.5 }] }));
  return <Animated.View style={[styles.ember, fly]} />;
}

function Flames({ heat, k }: { heat: number; k: number }) {
  const reduce = useReducedMotion();
  const grow = useSharedValue(reduce ? heat : 0.1);
  useEffect(() => {
    grow.set(reduce ? heat : withDelay(250, withSpring(heat, { damping: 10, stiffness: 70 })));
  }, [heat, reduce, grow]);
  const big = 128 * k;
  return (
    <View style={[styles.fire, { width: big, height: big }]}>
      <Tongue size={big * 0.66} x={big * 0.2} wait={120} grow={grow} share={heat > 0.55 ? 0.95 : 0} />
      <Tongue size={big * 0.66} x={big * 0.8} wait={300} grow={grow} share={heat > 0.75 ? 0.95 : 0} />
      <Tongue size={big} x={big / 2} wait={0} grow={grow} share={1} />
      {!reduce && EMBERS.map((e) => <Ember key={e.wait} {...e} rise={big * (0.5 + heat * 0.7)} />)}
    </View>
  );
}

function Seat({ at, k, order, children }: { at: readonly [number, number]; k: number; order: number; children: ReactNode }) {
  const w = 96 * k;
  return (
    <Animated.View entering={ZoomIn.delay(150 + order * 80).springify().damping(11).stiffness(180)} style={[styles.seat, { width: w, left: (W / 2 + at[0]) * k - w / 2, bottom: (BASE - at[1]) * k - (FACE * k) / 2 - 22 }]}>
      {children}
    </Animated.View>
  );
}

const Name = ({ children, warm }: { children: string; warm?: boolean }) => (
  <Txt size={13.5} weight="heavy" center numberOfLines={1} leading={1.3} color={warm ? tint(color.gold, 60) : color.white} maxFontSizeMultiplier={1.1} style={styles.name}>
    {children}
  </Txt>
);

function Sitting({ who, lit, live, k, frame, together = 0, faded }: { who: Person; lit: boolean; live?: boolean; k: number; frame?: string | null; together?: number; faded?: boolean }) {
  const size = FACE * k;
  return (
    <View style={faded ? styles.faded : undefined}>
      <View style={[styles.ring, lit ? styles.lit : styles.unlit]}>
        <Face userId={who.id} url={who.avatar} size={size} frame={frame} />
        {!lit && <View style={[styles.shade, { borderRadius: size / 2 }]} />}
      </View>
      {live && <View style={styles.live} />}
      {together > 0 && (
        <View style={styles.together}>
          <Art name="flame" size={17} />
          <Txt size={13} weight="display" leading={1.25} color={color.ink} maxFontSizeMultiplier={1}>
            {together}
          </Txt>
        </View>
      )}
    </View>
  );
}

export function Campfire({ data, me, frames, onBuddy, onMe, onAdd }: { data: Buddies | undefined; me: Person; frames: Record<string, Worn>; onBuddy: (b: Buddy) => void; onMe: () => void; onAdd: () => void }) {
  const { width } = useWindowDimensions();
  const k = width / W;
  const heat = fireSize(data);
  const friends = data?.buddies ?? [];
  const asked = (data?.outgoing ?? []).slice(0, SEATS.length - 1 - friends.length);
  const tap = (then: () => void) => () => {
    haptic.tap();
    play('next');
    then();
  };
  return (
    <View style={{ width, height: 280 * k }}>
      <Clearing heat={heat} />
      {SEATS.map((at, i) => {
        if (i === 0) {
          const lit = data?.meLearnedToday ?? false;
          return (
            <Seat key="me" at={at} k={k} order={0}>
              <Pressable accessibilityRole="button" accessibilityLabel={lit ? 'You. You learned today.' : "You. You haven't learned today."} onPress={tap(onMe)} style={styles.hit}>
                <Sitting who={me} lit={lit} k={k} frame={frames[me.id]?.FRAME} />
                <Name warm={lit}>You</Name>
              </Pressable>
            </Seat>
          );
        }
        const b = friends[i - 1];
        if (b)
          return (
            <Seat key={b.id} at={at} k={k} order={i}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${b.name}. ${b.live ? 'In a lesson now.' : b.learnedToday ? 'Learned today.' : "Hasn't learned today."}${b.streakTogether ? ` ${b.streakTogether} day streak together.` : ''}`}
                onPress={tap(() => onBuddy(b))}
                style={styles.hit}
              >
                <Sitting who={b} lit={b.learnedToday || Boolean(b.live)} live={b.live} k={k} frame={frames[b.id]?.FRAME} together={b.streakTogether} />
                <Name warm={b.learnedToday || b.live}>{first(b.name)}</Name>
              </Pressable>
            </Seat>
          );
        const wait = asked[i - 1 - friends.length];
        if (wait)
          return (
            <Seat key={wait.id} at={at} k={k} order={i}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${wait.name}. Waiting for their answer.`} onPress={tap(onAdd)} style={styles.hit}>
                <Sitting who={wait} lit={false} k={k} faded />
                <Name>Asked</Name>
              </Pressable>
            </Seat>
          );
        return (
          <Seat key={`empty${i}`} at={at} k={k} order={i}>
            {data && (
              <Pressable accessibilityRole="button" accessibilityLabel="An empty seat. Add a friend." onPress={tap(onAdd)} style={styles.hit}>
                <View style={[styles.empty, { width: FACE * k + 6, height: FACE * k + 6, borderRadius: FACE * k }]}>
                  <Glyph name="plus" size={24} strokeWidth={3.4} color={color.white} />
                </View>
                <Name> </Name>
              </Pressable>
            )}
          </Seat>
        );
      })}
      <View pointerEvents="none" style={[styles.middle, { bottom: (BASE - 46) * k }]}>
        <View style={{ marginBottom: -70 * k }}>
          <Flames heat={heat} k={k} />
        </View>
        <Logs size={118 * k} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  middle: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  fire: { zIndex: 1 },
  tongue: { position: 'absolute', bottom: 0, transformOrigin: 'center bottom' },
  ember: { position: 'absolute', left: '50%', top: '55%', width: 6, height: 6, borderRadius: 3, backgroundColor: color.gold },
  seat: { position: 'absolute', alignItems: 'center' },
  hit: { alignItems: 'center', gap: 3, minWidth: 64 },
  ring: { borderRadius: 60, borderWidth: 3 },
  lit: { borderColor: color.gold, backgroundColor: color.gold },
  unlit: { borderColor: mix(color.indigo, 40, color.ink), backgroundColor: mix(color.indigo, 40, color.ink) },
  shade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: color.scrim },
  faded: { opacity: 0.6 },
  live: { position: 'absolute', top: 0, right: 0, width: 18, height: 18, borderRadius: 9, borderWidth: 3, borderColor: color.white, backgroundColor: color.correct },
  together: { position: 'absolute', bottom: -5, right: -11, flexDirection: 'row', alignItems: 'center', gap: 1, borderRadius: 12, backgroundColor: color.white, paddingLeft: 4, paddingRight: 7, paddingVertical: 1 },
  name: { alignSelf: 'stretch', textShadowColor: color.ink, textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 5 },
  empty: { borderWidth: 2.5, borderStyle: 'dashed', borderColor: color.onColorSoft, backgroundColor: color.chip, alignItems: 'center', justifyContent: 'center' },
});
