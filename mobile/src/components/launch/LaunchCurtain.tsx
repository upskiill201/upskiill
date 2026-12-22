/**
 * The opening, every day, in about a second and a half. The phone's own first
 * frame is Tey asleep on blue (assets/launch/asleep.png, the very picture this
 * starts from), so the hand-off can't be seen. What happens when is in wake.ts.
 *
 * The way into the app is his mouth. Three things share its middle: a hole in
 * the blue, a slightly smaller one in his face, and the dark ring that covers
 * both edges. The rings are drawn at their real size, so they stay sharp while
 * his face flies past.
 */
import * as SplashScreen from 'expo-splash-screen';
import { memo, useEffect } from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useDerivedValue, useReducedMotion, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';
import { Ellipse, Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { Art, type ArtName } from '~/components/Art';
import { TEY } from '~/components/mascot/palette';
import { Brow, cup, Eye, HEAD, Lips, Piece, Shaded } from '~/components/mascot/Rig';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color, shade } from '~/theme/tokens';
import { BEHIND, CUT, darkAt, END, FACE, K, lipAt, MOUTH, nearAt, OPEN, over, part, POP, SEE, soft, SUCK, throughAt, wakeAt, type LipKind } from './wake';

if (Platform.OS === 'android') SplashScreen.setOptions({ duration: 0, fade: false });

const NAME = [...'Teyro'];
/** Where each letter stands from the middle of the name, and how far under his face the name is. */
const FROM_MIDDLE = [-66, -28, 9, 45, 76];
const UNDER = 156;
/** What he breathes in with it: what the courses are about. */
const FLY: ArtName[] = ['code', 'coins', 'mic', 'brain', 'briefcase', 'chart', 'rocket', 'trophy'];
const LIPS: LipKind[] = ['sleep', 'wow', 'sly', 'grin'];
const DROPS = 7;
const BUBBLE = { x: 176, y: 172, r: 33 };
/** His face with the way in already cut out of it. */
const CUT_HEAD = `${HEAD}M${MOUTH.x - CUT} ${MOUTH.y}a${CUT} ${CUT} 0 1 0 ${CUT * 2} 0a${CUT} ${CUT} 0 1 0 ${-CUT * 2} 0Z`;

type Ms = SharedValue<number>;
const box = { width: 300 * K, height: 290 * K };
const pivot = (x: number, y: number) => ({ transformOrigin: [x * K, y * K, 0] });

function Letter({ i, ms }: { i: number; ms: Ms }) {
  const look = useAnimatedStyle(() => {
    const t = ms.get();
    const at = SEE + 40 + i * 42;
    const come = part(t, at, at + 210);
    const go = part(t, SUCK + 10 + Math.abs(i - 2) * 16, SUCK + 110 + Math.abs(i - 2) * 16) ** 2;
    return {
      opacity: come === 0 || go > 0.97 ? 0 : 1,
      transform: [
        { translateX: -FROM_MIDDLE[i] * go },
        { translateY: (1 - over(come)) * -46 - (UNDER - (MOUTH.y - FACE.y) * K) * go },
        { rotate: `${(1 - over(come)) * (i % 2 ? 24 : -24) + go * (i % 2 ? 160 : -160)}deg` },
        { scaleX: (0.5 + 0.5 * over(come)) * (1 - go * 0.85) },
        { scaleY: (0.5 + 0.5 * over(come)) * (1 - go * 0.85) },
      ],
    };
  });
  return (
    <Animated.View style={look}>
      <Txt size={72} weight="display" leading={1.15} color={color.white} maxFontSizeMultiplier={1} style={styles.letter}>
        {NAME[i]}
      </Txt>
    </Animated.View>
  );
}

function Pulled({ i, ms, reach }: { i: number; ms: Ms; reach: number }) {
  const a = (i / FLY.length) * Math.PI * 2 + 0.35;
  const look = useAnimatedStyle(() => {
    const at = SUCK - 60 + ((i * 3) % FLY.length) * 13;
    const go = part(ms.get(), at, at + 190);
    const out = 1 - go ** 1.8;
    // A little sideways too, the way water goes down.
    const turn = a + go * 0.9;
    return { opacity: go === 0 || go > 0.96 ? 0 : 1, transform: [{ translateX: Math.cos(turn) * reach * 0.62 * out }, { translateY: Math.sin(turn) * reach * out + (MOUTH.y - FACE.y) * K }, { rotate: `${go * (i % 2 ? 200 : -200)}deg` }, { scale: 0.2 + out * 1.1 }] };
  });
  return (
    <Animated.View style={[styles.free, look]}>
      <Art name={FLY[i]} size={58} />
    </Animated.View>
  );
}

function Lip({ kind, ms, clock }: { kind: LipKind; ms: Ms; clock: Parameters<typeof Eye>[0]['clock'] }) {
  const look = useAnimatedStyle(() => ({ opacity: lipAt(ms.get()) === kind ? 1 : 0 }));
  return (
    <Animated.View style={[styles.free, look]}>
      <Lips clock={clock} k={K} kind={kind} id={`wake-${kind}`} />
    </Animated.View>
  );
}

/** The snore bubble, and the drops it leaves. */
function Bubble({ ms }: { ms: Ms }) {
  const d = BUBBLE.r * 2 * K;
  const grow = useAnimatedStyle(() => {
    const t = ms.get();
    // A breath in, a breath out, and one breath too many.
    const size = t < 110 ? soft(part(t, 0, 110)) * 0.5 : t < 170 ? 0.5 - 0.12 * soft(part(t, 110, 170)) : 0.38 + 0.72 * soft(part(t, 170, POP));
    return { opacity: t >= POP ? 0 : 1, transform: [{ scale: size }] };
  });
  return (
    <>
      <Animated.View style={[styles.free, styles.bubble, { left: BUBBLE.x * K, top: (BUBBLE.y - BUBBLE.r) * K, width: d, height: d, borderRadius: d / 2, transformOrigin: 'left center' }, grow]}>
        <Animated.View style={[styles.free, styles.shine, { left: d * 0.2, top: d * 0.16 }]} />
      </Animated.View>
      {Array.from({ length: DROPS }, (_, i) => (
        <Drop key={i} i={i} ms={ms} />
      ))}
    </>
  );
}

function Drop({ i, ms }: { i: number; ms: Ms }) {
  const a = (i / DROPS) * Math.PI * 2;
  const look = useAnimatedStyle(() => {
    const t = part(ms.get(), POP, POP + 230);
    const r = (BUBBLE.r + 34 * (1 - (1 - t) ** 3)) * K;
    return { opacity: t === 0 || t === 1 ? 0 : 1, transform: [{ translateX: Math.cos(a) * r }, { translateY: Math.sin(a) * r + t * t * 14 }, { rotate: `${a}rad` }, { scaleX: 1 - t * 0.6 }, { scaleY: 1 - t * 0.6 }] };
  });
  return <Animated.View style={[styles.free, styles.drop, { left: (BUBBLE.x + BUBBLE.r) * K - 7, top: BUBBLE.y * K - 3 }, look]} />;
}

const Face = memo(function Face() {
  return (
    <Piece k={K} x={32} y={44} w={236} h={154}>
      <Path d="M58 118C54 36 246 36 242 118" stroke={TEY.ink} strokeWidth={13} strokeLinecap="round" fill="none" />
      <Path d={CUT_HEAD} fill={TEY.skinDeep} fillRule="evenodd" />
      <Path d={INNER} fill={TEY.skin} fillRule="evenodd" />
      <Shaded id="wake-l" d={cup(54)} fill={TEY.cups} rim={TEY.cupsDeep} dx={0} dy={-7} />
      <Shaded id="wake-r" d={cup(246)} fill={TEY.cups} rim={TEY.cupsDeep} dx={0} dy={-7} />
    </Piece>
  );
});
/** The lit part of his face: Rig's head moved up and left, kept inside its own outline. */
const INNER = `M143 56C211 56 233 80 233 117S211 185 143 185C97 185 70 168 62 141C60 136 60 131 60 126C60 84 82 56 143 56ZM${MOUTH.x - CUT} ${MOUTH.y}a${CUT} ${CUT} 0 1 0 ${CUT * 2} 0a${CUT} ${CUT} 0 1 0 ${-CUT * 2} 0Z`;

export function LaunchCurtain({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const far = Math.hypot(width, height);
  const ms = useSharedValue(reduce ? SEE + 150 : 0);
  const fade = useSharedValue(1);
  const clock = useDerivedValue(() => wakeAt(ms.get()));

  useEffect(() => {
    // The first frame of this is the phone's own.
    const swap = setTimeout(() => void SplashScreen.hideAsync(), 0);
    if (reduce) {
      // A fade is calm enough to keep; without Never it would be skipped, and him with it.
      const calm = ReduceMotion.Never;
      fade.set(withDelay(600, withTiming(0, { duration: 260, reduceMotion: calm }, (fin) => fin && scheduleOnRN(onDone)), calm));
      return () => clearTimeout(swap);
    }
    play('launch');
    const pop = setTimeout(haptic.press, POP);
    const gulp = setTimeout(haptic.heavy, OPEN);
    ms.set(withTiming(END, { duration: END, easing: Easing.linear }, (fin) => fin && scheduleOnRN(onDone)));
    return () => [swap, pop, gulp].forEach(clearTimeout);
  }, [reduce, ms, fade, onDone]);

  /** The middle of his mouth, down from the middle of the screen. */
  const low = (t: number) => {
    'worklet';
    return (MOUTH.y - FACE.y) * K * (1 - soft(part(t, OPEN, END)));
  };
  const blue = useAnimatedStyle(() => {
    const t = ms.get();
    const r = t < OPEN ? 0 : BEHIND * K * nearAt(t, far);
    const size = (r + far) * 2;
    return { width: size, height: size, borderRadius: size / 2, borderWidth: far, left: width / 2 - size / 2, top: height / 2 + low(t) - size / 2 };
  });
  const solid = useAnimatedStyle(() => ({ opacity: ms.get() < OPEN ? 1 : 0 }));
  const near = useAnimatedStyle(() => {
    const t = ms.get();
    return { transform: [{ translateY: low(t) - (MOUTH.y - FACE.y) * K }, { rotate: `${part(t, OPEN, END) ** 2 * 16}deg` }, { scale: nearAt(t, far) }] };
  });
  const head = useAnimatedStyle(() => {
    const { p } = clock.get();
    return { transform: [{ translateX: p.x * 3 * K }, { translateY: (p.dip * 7 - p.jump * 52) * K }, { rotate: `${p.tilt + p.x * 2.5}deg` }, { scaleX: 1 + p.squash * 0.1 }, { scaleY: 1 - p.squash * 0.1 }] };
  });
  const face = useAnimatedStyle(() => ({ transform: [{ translateX: clock.get().p.x * 5 * K }, { translateY: clock.get().p.y * 3 * K }] }));
  const antenna = useAnimatedStyle(() => ({ transform: [{ rotate: `${-clock.get().wob * 1.3}deg` }] }));
  const mouth = useAnimatedStyle(() => {
    const t = ms.get();
    const s = K * nearAt(t, far);
    const r = darkAt(t) * s;
    return { opacity: t < SUCK ? 0 : 1, backgroundColor: t < OPEN ? TEY.mouth : 'transparent', width: r * 2, height: r * 2, borderRadius: r, borderWidth: Math.max(0, r - throughAt(t) * s), left: width / 2 - r, top: height / 2 + low(t) - r };
  });
  const whole = useAnimatedStyle(() => ({ opacity: fade.get() }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.fill, whole]} pointerEvents="none" accessibilityLabel="Opening Teyro">
      <Animated.View style={[styles.free, styles.ring, blue]} />
      <Animated.View style={[StyleSheet.absoluteFill, styles.blue, solid]} />
      <Animated.View testID="wake" style={[styles.free, box, { left: width / 2 - FACE.x * K, top: height / 2 - FACE.y * K }, pivot(MOUTH.x, MOUTH.y), near]}>
        <Animated.View style={[styles.free, box, pivot(150, 194), head]}>
          <Animated.View style={[styles.free, box, pivot(170, 62), antenna]}>
            <Piece k={K} x={160} y={10} w={52} h={56}>
              <Path d="M170 62Q174 38 192 27" stroke={TEY.skinDeep} strokeWidth={8} strokeLinecap="round" fill="none" />
              <Ellipse cx={197} cy={24} rx={10} ry={10} fill={TEY.cups} />
            </Piece>
          </Animated.View>
          <Face />
          <Animated.View style={[styles.free, styles.plug, solid]} />
          <Animated.View style={[styles.free, box, face]}>
            <Eye clock={clock} k={K} />
            <Eye clock={clock} k={K} right />
            {LIPS.map((kind) => (
              <Lip key={kind} kind={kind} ms={ms} clock={clock} />
            ))}
            <Brow clock={clock} k={K} />
            <Brow clock={clock} k={K} right />
          </Animated.View>
          {!reduce && <Bubble ms={ms} />}
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.free, styles.mouth, mouth]} />
      {!reduce && FLY.map((name, i) => <Pulled key={name} i={i} ms={ms} reach={height * 0.62} />)}
      <Animated.View style={[styles.name, { transform: [{ translateY: UNDER }] }]}>
        {reduce ? (
          <Txt size={72} weight="display" leading={1.15} color={color.white} maxFontSizeMultiplier={1}>
            Teyro
          </Txt>
        ) : (
          NAME.map((_, i) => <Letter key={i} i={i} ms={ms} />)
        )}
      </Animated.View>
    </Animated.View>
  );
}

const PLUG = (CUT + 1.5) * K;
const styles = StyleSheet.create({
  free: { position: 'absolute' },
  fill: { zIndex: 20, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  blue: { backgroundColor: color.brand },
  ring: { borderColor: color.brand },
  mouth: { borderColor: TEY.mouth },
  plug: { left: MOUTH.x * K - PLUG, top: MOUTH.y * K - PLUG, width: PLUG * 2, height: PLUG * 2, borderRadius: PLUG, backgroundColor: TEY.skin },
  name: { flexDirection: 'row' },
  letter: { textShadowColor: shade(color.brand, 62), textShadowOffset: { width: 0, height: 5 }, textShadowRadius: 0 },
  bubble: { backgroundColor: `${color.white}59`, borderWidth: 2.5, borderColor: `${color.white}e6` },
  shine: { width: 9, height: 9, borderRadius: 5, backgroundColor: color.white },
  drop: { width: 14, height: 6, borderRadius: 3, backgroundColor: color.white },
});
