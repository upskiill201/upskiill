/** Right or wrong, and what the next right answer would bring. */
import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, SlideInDown, SlideOutDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import type { ComboRung } from '@/lib/lesson/hype';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import { InlineText } from '~/components/RichText';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { heatOf } from '~/lib/lessonRun';
import { lively, wild, CALM, WILD } from '~/theme/motion';
import { color, mix } from '~/theme/tokens';
import { HEAT } from './heat';

export interface Verdict {
  kind: 'right' | 'wrong' | 'skip';
  title: string;
  body: string | null;
  /** Said under a miss: what's safe, what comes next. */
  note?: string | null;
  /** A run worth something just ended. */
  lost?: boolean;
  /** A bolt is about to come through here. */
  struck?: boolean;
  /** The next rung, when there are questions left to reach it. */
  aim?: { run: number; away: number; rung: ComboRung } | null;
}

export function VerdictPanel({ verdict, bottom, onNext }: { verdict: Verdict; bottom: number; onNext: () => void }) {
  const right = verdict.kind === 'right';
  const ink = right ? color.correctInk : verdict.kind === 'wrong' ? color.wrongInk : color.ink;
  const tone = right ? color.correct : verdict.kind === 'wrong' ? color.wrong : color.brand;
  return (
    <Animated.View
      entering={lively(SlideInDown)}
      exiting={SlideOutDown.duration(150)}
      style={[styles.panel, { paddingBottom: bottom + 12, backgroundColor: right ? color.correctBg : verdict.kind === 'wrong' ? color.wrongBg : color.band }]}
      accessibilityLiveRegion="assertive"
    >
      <View style={styles.head}>
        <Mark tone={tone} glyph={right ? 'check' : verdict.kind === 'wrong' ? 'close' : 'bulb'} party={right} />
        <Txt size={26} weight="display" leading={1.15} color={ink} style={styles.flex}>
          {verdict.title}
        </Txt>
        <Animated.View entering={wild(ZoomIn.delay(140))} style={styles.tey}>
          <Tey act={!right ? (verdict.kind === 'skip' || verdict.lost ? 'sulk' : 'oops') : verdict.struck ? 'wow' : verdict.aim && verdict.aim.run >= 3 ? 'fire' : 'nice'} size={84} />
        </Animated.View>
      </View>
      {verdict.body && (
        <ScrollView style={styles.body}>
          <InlineText text={verdict.body} size={16} tone={ink} />
        </ScrollView>
      )}
      {verdict.note && (
        <Txt size={15} weight="heavy" leading={1.35} color={ink}>
          {verdict.note}
        </Txt>
      )}
      {verdict.aim && <Aim {...verdict.aim} />}
      <Button tone={tone} label={verdict.kind === 'wrong' ? 'Got it' : 'Continue'} onPress={onNext} />
    </Animated.View>
  );
}

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
function Mark({ tone, glyph, party }: { tone: string; glyph: 'check' | 'close' | 'bulb'; party: boolean }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  const s = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce) return;
    s.set(withDelay(60, withSpring(1, CALM)));
    t.set(withDelay(110, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) })));
  }, [reduce, s, t]);
  const pop = useAnimatedStyle(() => ({ transform: [{ scale: s.get() }, { rotate: `${(1 - s.get()) * -50}deg` }] }));
  const burst = useAnimatedStyle(() => ({ opacity: t.get() === 0 ? 0 : 1 - t.get(), transform: [{ scale: 0.7 + t.get() * 0.9 }] }));
  return (
    <View style={styles.mark}>
      {party && !reduce && (
        <Animated.View style={[styles.burst, burst]}>
          {RAYS.map((a) => (
            <View key={a} style={[styles.ray, { backgroundColor: tone, transform: [{ rotate: `${a}deg` }, { translateY: -27 }] }]} />
          ))}
        </Animated.View>
      )}
      <Animated.View style={[styles.dot, { backgroundColor: tone }, pop]}>
        <Glyph name={glyph} size={23} strokeWidth={4.4} color={color.white} />
      </Animated.View>
    </View>
  );
}

/** Flames lit so far, and how many more to the next rung. */
function Aim({ run, away, rung }: { run: number; away: number; rung: ComboRung }) {
  const from = run >= 10 ? 10 : run >= 7 ? 7 : run >= 5 ? 5 : run >= 3 ? 3 : 0;
  const total = rung.minRun - from;
  const lit = run - from;
  return (
    <View style={styles.aim} accessible>
      <View style={styles.pips}>
        {Array.from({ length: total }, (_, i) => (
          <Pip key={i} on={i < lit} fresh={i === lit - 1} heat={heatOf(rung.minRun) || 1} />
        ))}
      </View>
      <Txt size={15} weight="heavy" leading={1.25} color={color.correctInk} style={styles.flex}>
        {away === 1 ? 'One more' : `${away} more`} in a row: {rung.name}!
      </Txt>
    </View>
  );
}

function Pip({ on, fresh, heat }: { on: boolean; fresh: boolean; heat: 1 | 2 | 3 | 4 | 5 }) {
  const reduce = useReducedMotion();
  const s = useSharedValue(1);
  useEffect(() => {
    if (fresh && !reduce) s.set(withDelay(330, withSequence(withTiming(1.6, { duration: 110 }), withSpring(1, WILD))));
  }, [fresh, reduce, s]);
  const pop = useAnimatedStyle(() => ({ transform: [{ scale: s.get() }] }));
  const { fire, core } = HEAT[heat];
  return on ? (
    <Animated.View style={pop}>
      <Svg viewBox="0 0 120 120" width={24} height={24}>
        <Paint of={[fire, core]} />
        <FlameShape fire={fire} core={core} />
      </Svg>
    </Animated.View>
  ) : (
    <View style={styles.unlit} />
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  panel: { gap: 12, paddingHorizontal: 20, paddingTop: 16, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 13, minHeight: 46 },
  mark: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  burst: { position: 'absolute', width: 4, height: 12 },
  ray: { position: 'absolute', width: 4, height: 12, borderRadius: 2 },
  // He leans over the top edge.
  tey: { marginTop: -52, marginBottom: -12 },
  body: { maxHeight: 170, flexGrow: 0 },
  aim: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pips: { flexDirection: 'row', gap: 3 },
  unlit: { width: 16, height: 16, margin: 4, borderRadius: 8, borderWidth: 2.5, borderColor: mix(color.correct, 45, color.correctBg) },
});
