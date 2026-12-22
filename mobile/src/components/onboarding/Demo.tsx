/**
 * The welcome screen's picture: the app itself, playing. A finger answers
 * question after question, the run heats up and the XP climbs, with Tey
 * watching over the top. Three real kinds of question, round and round.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInRight, FadeOutLeft, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { ComboStrip } from '~/components/lesson/run/ComboStrip';
import { Burst } from '~/components/lesson/run/Burst';
import { Tey, TEY_RATIO } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { heatOf } from '~/lib/lessonRun';
import { useStill } from '~/lib/still';
import { calm } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';

const ROUNDS = [
  { ask: 'You just got paid. What comes first?', answers: ['Bills, then whatever is left', 'Move some to savings'], right: 1, run: 2 },
  { ask: 'What does print("Hi") show?', answers: ['Hi', 'print'], right: 0, run: 5 },
  { ask: '"Tell me about yourself." Start with…', answers: ['Where you grew up', 'What you do now'], right: 1, run: 7 },
] as const;
const ROUND_MS = 2900;
const TAP_AT = 1050;
const ROW = 62;

export function Demo({ width, height }: { width: number; height: number }) {
  const still = useStill();
  const [n, setN] = useState(0);
  const [hit, setHit] = useState(false);
  const tapped = hit || still;
  const round = ROUNDS[n % ROUNDS.length];
  const card = Math.min(width - 40, 350);
  const tey = Math.min(230, Math.max(120, height - 296));

  useEffect(() => {
    if (still) return;
    const tap = setTimeout(() => setHit(true), TAP_AT);
    const on = setTimeout(() => {
      setHit(false);
      setN((v) => v + 1);
    }, ROUND_MS);
    return () => {
      clearTimeout(tap);
      clearTimeout(on);
    };
  }, [n, still]);

  // The finger comes in from the corner, presses, and goes.
  const f = useSharedValue(0);
  const press = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    f.set(0);
    f.set(withDelay(420, withTiming(1, { duration: TAP_AT - 470, easing: Easing.inOut(Easing.cubic) })));
    press.set(0);
    press.set(withDelay(TAP_AT - 60, withSequence(withTiming(1, { duration: 70 }), withTiming(0, { duration: 150 }), withDelay(260, withTiming(-1, { duration: 200 })))));
  }, [n, still, f, press]);
  const target = { x: card * 0.68, y: 146 + round.right * (ROW + 10) + ROW * 0.55 };
  const finger = useAnimatedStyle(() => {
    const p = f.get();
    return { opacity: Math.min(1, p * 4) * (1 + Math.min(0, press.get())), transform: [{ translateX: card * 0.95 + (target.x - card * 0.95) * p }, { translateY: 330 + (target.y - 330) * p - Math.sin(p * Math.PI) * 26 }, { scale: 1 - Math.max(0, press.get()) * 0.24 }] };
  });
  const give = useAnimatedStyle(() => ({ transform: [{ scale: 1 - Math.max(0, press.get()) * 0.035 }] }));
  const xp = 10 + (n % ROUNDS.length) * 4 + (tapped ? 4 : 0);

  return (
    <View style={[styles.all, { width: card, height }]} accessible accessibilityLabel="The app: a question answered right, and the points going up." importantForAccessibility="yes">
      <View style={{ marginBottom: -tey * TEY_RATIO * 0.36 }}>
        <Tey size={tey} act={tapped ? 'yes' : 'hmm'} floating />
      </View>
      <View style={styles.card}>
        <View style={styles.bar}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${28 + (n % ROUNDS.length) * 24 + (tapped ? 20 : 0)}%` }]} />
          </View>
          <Art name="xp" size={22} />
          <Txt size={18} weight="display" leading={1.1} color={color.goldDark} maxFontSizeMultiplier={1}>
            {xp}
          </Txt>
        </View>
        <View style={styles.strip}>
          <ComboStrip run={tapped ? round.run : n % ROUNDS.length === 0 ? 0 : round.run - 1} pot={null} />
        </View>
        <Animated.View key={n} entering={calm(FadeInRight)} exiting={FadeOutLeft.duration(130)}>
          <View style={styles.ask}>
            <Txt size={19} weight="display" leading={1.15} maxFontSizeMultiplier={1} numberOfLines={2}>
              {round.ask}
            </Txt>
          </View>
          {round.answers.map((a, i) => {
            const on = tapped && i === round.right;
            return (
              <Animated.View key={a} style={[styles.answer, on && styles.right, i === round.right && give]}>
                <Txt size={16} weight="heavy" color={on ? color.correctInk : color.ink} numberOfLines={1} maxFontSizeMultiplier={1}>
                  {a}
                </Txt>
              </Animated.View>
            );
          })}
        </Animated.View>
        {hit && <Burst key={`b${n}`} at={target} heat={heatOf(round.run)} kind="star" tone={color.correct} worth={4} />}
        {!still && (
          <Animated.View pointerEvents="none" style={[styles.finger, finger]}>
            <View style={styles.tip} />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  all: { alignItems: 'center', justifyContent: 'flex-end' },
  card: { alignSelf: 'stretch', height: 302, borderRadius: 30, backgroundColor: color.white, borderBottomWidth: 7, borderBottomColor: color.border, paddingHorizontal: 16, paddingTop: 16, ...shadow(color.ink, 0.22, 26, 12) },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  track: { flex: 1, height: 13, borderRadius: 7, backgroundColor: color.border, marginRight: 6, overflow: 'hidden' },
  fill: { height: 13, borderRadius: 7, backgroundColor: color.correct },
  strip: { marginHorizontal: -16 },
  ask: { height: 52, justifyContent: 'center' },
  answer: { height: ROW - 6, justifyContent: 'center', borderRadius: 16, borderWidth: 2, borderBottomWidth: 5, borderColor: color.border, backgroundColor: color.white, paddingHorizontal: 16, marginTop: 10 },
  right: { borderColor: color.correct, backgroundColor: color.correctBg },
  finger: { position: 'absolute', left: -22, top: -22, width: 44, height: 44 },
  tip: { flex: 1, borderRadius: 22, backgroundColor: color.scrim, borderWidth: 3, borderColor: color.white },
});
