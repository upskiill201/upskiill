/** A tip arrives hidden. You flip it, light it or break it open, and which one changes every time. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, FadeIn, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Glyph } from '~/components/Glyph';
import { InlineText } from '~/components/RichText';
import { TeyBadge } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { bites } from '~/lib/bites';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { play } from '~/lib/sounds';
import { calm, LIVELY, WILD, wild } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { alpha, color, shade, tint } from '~/theme/tokens';
import { useCue, useNth, useSparks } from './stage';

const LOOK = {
  tip: { label: 'Tip', tone: color.brand, face: color.band, ink: color.brandDeep, glyph: 'bulb', ask: 'Tey has a tip for you' },
  warning: { label: 'Watch out', tone: color.wrong, face: color.wrongBg, ink: color.wrongInk, glyph: 'flag', ask: 'Careful with this one' },
  remember: { label: 'Remember', tone: color.correct, face: color.correctBg, ink: color.correctInk, glyph: 'star', ask: 'The one to remember' },
} as const;
const HOLD_MS = 620;
const TAPS = 3;
const CRACKS = ['M150 0L138 34L166 62L148 96', 'M138 34L96 48L74 88L30 98M166 62L214 74L236 118', 'M148 96L160 140L128 176L140 220M96 48L78 14L40 0M214 74L262 52L300 60'];

export function Tip({ card }: { card: Extract<Card, { kind: 'callout' }> }) {
  const look = LOOK[card.tone];
  const way = (['flip', 'light', 'crack'] as const)[useNth('tip') % 3];
  const reduce = useReducedMotion();
  const sparks = useSparks();
  const [open, setOpen] = useState(false);
  const [hits, setHits] = useState(0);
  const turn = useSharedValue(0);
  const charge = useSharedValue(0);
  const shake = useSharedValue(0);
  const idle = useSharedValue(0);
  const pop = useSharedValue(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!reduce && !open) idle.set(withRepeat(withSequence(withDelay(1100, withTiming(1, { duration: 90 })), withTiming(-1, { duration: 120 }), withTiming(0.6, { duration: 100 }), withSpring(0, WILD)), -1));
    else {
      cancelAnimation(idle);
      idle.set(0);
    }
  }, [idle, reduce, open]);

  const shown = () => {
    setOpen(true);
    play('prize');
    haptic.success();
    sparks(card.tone === 'warning' ? 0 : 1);
    if (!reduce && way !== 'flip') pop.set(withSequence(withTiming(0.9, { duration: 50 }), withTiming(1.05, { duration: 110 }), withSpring(1, WILD)));
  };
  const flip = () => {
    if (reduce) return shown();
    play('deal');
    turn.set(withSequence(withTiming(90, { duration: 150, easing: Easing.in(Easing.quad) }), withTiming(-90, { duration: 0 }), withSpring(0, LIVELY)));
    timer.current = setTimeout(shown, 150);
  };
  const crack = () => {
    const n = hits + 1;
    setHits(n);
    if (n >= TAPS) return shown();
    play('crack', { rate: 0.9 + n * 0.12 });
    haptic.heavy();
    if (!reduce) shake.set(withSequence(withTiming(-7 * n, { duration: 40 }), withTiming(7 * n, { duration: 50 }), withTiming(-4 * n, { duration: 50 }), withTiming(0, { duration: 45 })));
  };
  const press = () => {
    if (reduce) return shown();
    play('charge', { level: 0.6 });
    haptic.press();
    charge.set(withTiming(1, { duration: HOLD_MS, easing: Easing.in(Easing.quad) }));
    clearTimeout(timer.current);
    timer.current = setTimeout(shown, HOLD_MS);
  };
  const letGo = () => {
    if (open) return;
    clearTimeout(timer.current);
    charge.set(withTiming(0, { duration: 200 }));
  };
  // The big button always opens it too.
  useCue(open ? null : way === 'flip' ? 'Flip it' : way === 'light' ? 'Light it up' : 'Break it open', way === 'flip' ? flip : way === 'light' ? press : crack);

  const card3d = useAnimatedStyle(() => ({ transform: [{ perspective: 900 }, { translateX: shake.get() }, { rotateY: `${turn.get()}deg` }, { rotateZ: `${idle.get() * 1.6}deg` }, { scale: pop.get() + charge.get() * 0.05 }] }));
  const glow = useAnimatedStyle(() => ({ opacity: Math.min(1, charge.get() * 5), transform: [{ scale: 0.3 + charge.get() * 1.9 }] }));
  const bulb = useAnimatedStyle(() => ({ transform: [{ scale: 1 + charge.get() * 0.35 }, { rotate: `${Math.sin(charge.get() * 26) * charge.get() * 7}deg` }] }));

  if (open)
    return (
      <Animated.View style={[styles.card, styles.front, { backgroundColor: look.face, borderColor: look.tone }, card3d]}>
        <View style={styles.row}>
          <Animated.View entering={wild(ZoomIn.delay(60))} style={[styles.seal, { backgroundColor: look.tone }]}>
            <Glyph name={look.glyph} size={26} color={color.white} />
          </Animated.View>
          <Txt size={20} weight="display" color={look.ink}>
            {look.label}
          </Txt>
        </View>
        {bites(card.text, 110).map((b, i) => (
          <Animated.View key={i} entering={calm(FadeInDown.delay(140 + i * 240))}>
            <InlineText text={b} size={i === 0 ? 20 : 18} weight={i === 0 ? 'heavy' : 'bold'} />
          </Animated.View>
        ))}
      </Animated.View>
    );

  const back = (inside: ReactNode, hint: string) => (
    <>
      <View style={styles.middle}>{inside}</View>
      <View style={styles.words}>
        <Txt size={23} weight="display" center leading={1.15} color={color.white}>
          {look.ask}
        </Txt>
        <Txt size={15} weight="heavy" center color={color.onColorSoft}>
          {hint}
        </Txt>
      </View>
    </>
  );
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${look.ask}. Open it`} onPress={way === 'light' ? undefined : way === 'flip' ? flip : crack} onPressIn={way === 'light' ? press : undefined} onPressOut={way === 'light' ? letGo : undefined}>
      <Animated.View style={[styles.card, styles.backside, { backgroundColor: look.tone, borderColor: shade(look.tone) }, card3d]}>
        <Svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill}>
          <Path d="M-20 60L320 -40M-20 130L320 30M-20 200L320 100M-20 270L320 170" stroke={alpha(color.white, 0.1)} strokeWidth={18} />
        </Svg>
        {way === 'light' && <Animated.View style={[styles.glow, { backgroundColor: tint(color.gold, 60) }, glow]} />}
        {way === 'flip' && back(<TeyBadge size={92} act="nice" />, 'Tap to flip')}
        {way === 'light' && back(<Animated.View style={bulb}><Glyph name={look.glyph} size={84} color={color.white} /></Animated.View>, 'Press and hold')}
        {way === 'crack' && back(<Glyph name="lock" size={76} color={color.white} />, hits === 0 ? 'Tap to break it' : hits === 1 ? 'Harder!' : 'One more!')}
        {hits > 0 && (
          <Svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
            {CRACKS.slice(0, hits + 1).map((d) => (
              <Path key={d} d={d} stroke={color.white} strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            ))}
          </Svg>
        )}
        {way === 'crack' && hits > 0 && <Animated.View key={hits} entering={FadeIn.duration(60)} style={[StyleSheet.absoluteFill, { backgroundColor: alpha(color.white, 0.08 * hits) }]} />}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 30, borderWidth: 3, borderBottomWidth: 8, ...shadow(color.ink, 0.1, 20, 8) },
  front: { gap: 14, padding: 22 },
  backside: { minHeight: 270, alignItems: 'center', justifyContent: 'center', gap: 18, padding: 24, overflow: 'hidden' },
  middle: { height: 100, alignItems: 'center', justifyContent: 'center' },
  words: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  seal: { width: 46, height: 46, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  glow: { position: 'absolute', width: 220, height: 220, borderRadius: 110, top: 6 },
});
