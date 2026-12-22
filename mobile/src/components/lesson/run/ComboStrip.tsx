/**
 * The run, live, right under the bar: how hot it is, how far to the next name,
 * and the pot that's riding on it. It shakes harder the more there is to lose.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeOut, Keyframe, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { comboRung, nextRung } from '@/lib/lesson/hype';
import { Glyph } from '~/components/Glyph';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { heatOf } from '~/lib/lessonRun';
import type { Pot } from '~/lib/pot';
import { WILD } from '~/theme/motion';
import { alpha, color, deep, shade } from '~/theme/tokens';
import { HEAT } from './heat';

/** It lets go and falls off the screen. */
const drop = new Keyframe({
  0: { opacity: 1, transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  30: { opacity: 1, transform: [{ translateY: -8 }, { rotate: '-7deg' }] },
  100: { opacity: 0, transform: [{ translateY: 240 }, { rotate: '24deg' }], easing: Easing.in(Easing.quad) },
}).duration(520);

export function ComboStrip({ run, pot }: { run: number; /** Null when this lesson has no pot to play for. */ pot: Pot | null }) {
  const reduce = useReducedMotion();
  const heat = heatOf(run);
  const hit = useSharedValue(0);
  const lick = useSharedValue(0);
  const nerves = useSharedValue(0);
  useEffect(() => {
    if (reduce || run === 0) return;
    hit.set(withSequence(withTiming(1, { duration: 80 }), withSpring(0, WILD)));
  }, [run, reduce, hit]);
  useEffect(() => {
    if (reduce) return;
    lick.set(withRepeat(withTiming(1, { duration: 460 - heat * 50, easing: Easing.inOut(Easing.sin) }), -1, true));
    // Nothing to be nervous about until it's worth something.
    nerves.set(heat >= 3 ? withRepeat(withSequence(withTiming(1, { duration: 55 }), withTiming(-1, { duration: 55 })), -1, true) : withTiming(0));
  }, [reduce, heat, lick, nerves]);
  const strip = useAnimatedStyle(() => ({ transform: [{ scale: 1 + hit.get() * 0.09 }, { translateX: nerves.get() * (heat - 2) * 0.55 }, { rotate: `${hit.get() * -1.6}deg` }] }));
  const burn = useAnimatedStyle(() => ({ transform: [{ scale: 1 + hit.get() * 0.45 }, { scaleY: 0.95 + lick.get() * 0.12 }, { rotate: `${-4 + lick.get() * 8}deg` }] }));
  if (run < 2 || !heat) return <View style={styles.row}>{pot && pot.banked + pot.loose > 0 && <PotChip pot={pot} tone={color.brand} />}</View>;
  const { tone, fire, core } = HEAT[heat];
  const rung = comboRung(run);
  const up = nextRung(run);
  const from = rung?.minRun ?? 0;
  const pips = up ? up.rung.minRun - from : 0;
  return (
    <View style={styles.row}>
      <Animated.View key={rung?.name ?? 'warm'} exiting={reduce ? FadeOut : drop} style={styles.flex}>
        <Animated.View style={[styles.strip, { backgroundColor: tone, borderColor: deep(tone, 74) }, strip]} accessible accessibilityLabel={`${run} right in a row. ${rung?.name ?? 'Warming up'}.`}>
          <Animated.View style={[styles.flame, burn]}>
            <Svg viewBox="0 0 120 120" width={50} height={50}>
              <Paint of={[fire, core]} />
              <FlameShape fire={fire} core={core} />
            </Svg>
          </Animated.View>
          <View style={styles.words}>
            <Txt size={18} weight="display" leading={1.05} color={color.white} numberOfLines={1} maxFontSizeMultiplier={1.05}>
              {rung ? `${rung.name}!` : 'Warming up'}
            </Txt>
            {up && (
              <View style={styles.pips}>
                {Array.from({ length: pips }, (_, i) => (
                  <Pip key={i} on={i < run - from} />
                ))}
              </View>
            )}
          </View>
          <Txt size={30} weight="display" leading={1.05} color={color.white} maxFontSizeMultiplier={1} style={{ textShadowColor: shade(tone, 60), textShadowOffset: { width: 0, height: 2.5 }, textShadowRadius: 0 }}>
            {`x${run}`}
          </Txt>
        </Animated.View>
      </Animated.View>
      {pot && <PotChip pot={pot} tone={tone} />}
    </View>
  );
}

function Pip({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    t.set(reduce ? (on ? 1 : 0) : withDelay(on ? 120 : 0, withSpring(on ? 1 : 0, WILD)));
  }, [on, reduce, t]);
  const fill = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 2), transform: [{ scaleX: t.get() }] }));
  return (
    <View style={styles.pip}>
      <Animated.View style={[styles.pipOn, fill]} />
    </View>
  );
}

/** What's in the pot: the loose part burns, the banked part sits under a lock. */
function PotChip({ pot, tone }: { pot: Pot; tone: string }) {
  const reduce = useReducedMotion();
  const [was, setWas] = useState(pot);
  const jolt = useSharedValue(0);
  const before = useRef(pot.loose + pot.banked);
  const now = pot.loose + pot.banked;
  useEffect(() => {
    const more = now > before.current;
    before.current = now;
    const t = setTimeout(
      () => {
        setWas(pot);
        if (!reduce) jolt.set(withSequence(withTiming(more ? 1 : -1, { duration: 80 }), withSpring(0, WILD)));
      },
      more ? 480 : 60,
    );
    return () => clearTimeout(t);
  }, [now, pot, reduce, jolt]);
  const move = useAnimatedStyle(() => ({ transform: [{ scale: 1 + jolt.get() * 0.22 }, { rotate: `${jolt.get() < 0 ? jolt.get() * 16 : 0}deg` }] }));
  return (
    <Animated.View style={[styles.pot, { borderColor: alpha(tone, 0.35) }, move]} accessible accessibilityLabel={`${was.loose} bonus XP in the pot${was.banked ? `, ${was.banked} banked` : ''}`}>
      {was.loose > 0 && (
        <>
          <Glyph name="flame" size={17} color={color.goldDark} strokeWidth={3.4} />
          <Txt size={19} weight="display" leading={1.1} color={color.goldDark} maxFontSizeMultiplier={1.05}>
            {`+${was.loose}`}
          </Txt>
        </>
      )}
      {was.banked > 0 && (
        <>
          <Glyph name="lock" size={15} color={color.correctInk} strokeWidth={3.4} />
          <Txt size={19} weight="display" leading={1.1} color={color.correctInk} maxFontSizeMultiplier={1.05}>
            {String(was.banked)}
          </Txt>
        </>
      )}
      {now === 0 && was.loose + was.banked === 0 && (
        <Txt size={15} weight="heavy" color={color.textMuted}>
          Empty
        </Txt>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 8, paddingHorizontal: 16, zIndex: 3 },
  strip: { height: 46, borderRadius: 18, borderBottomWidth: 4, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 46, paddingRight: 14 },
  flame: { position: 'absolute', left: -2, bottom: -2, transformOrigin: 'center bottom' },
  words: { flex: 1, gap: 3 },
  pips: { flexDirection: 'row', gap: 3 },
  pip: { flex: 1, maxWidth: 34, height: 6, borderRadius: 3, backgroundColor: color.gloss, overflow: 'hidden' },
  pipOn: { flex: 1, borderRadius: 3, backgroundColor: color.white, transformOrigin: 'left center' },
  pot: { height: 46, minWidth: 58, borderRadius: 18, borderWidth: 2, backgroundColor: color.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 11 },
});
