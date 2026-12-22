/**
 * The way out of a lesson. It shows what's already theirs and how little is
 * left, and everything on it is true: leaving is one tap and nothing is lost
 * for a day except the run that's burning now.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { Chunky, OnPodium, TeyLine, Title, useSmall } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Glyph } from '~/components/Glyph';
import { Tremble } from '~/components/Stay';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { depthOf, heatOf, type Depth } from '~/lib/lessonRun';
import { say } from '~/lib/voice';
import { wild, lively, CALM } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { HEAT } from './heat';
import { Over } from './Over';

const TITLE: Record<Depth, string> = { start: 'Leaving already?', middle: "Don't stop now!", late: "You're nearly there!", last: 'So close!' };

export interface QuitProps {
  tone: string;
  progress: number;
  stepsLeft: number;
  minutes: number | null;
  /** XP in the pot; null when there's none to win. */
  xp: number | null;
  /** The run burning right now. */
  run: number;
  /** A streak that still needs a lesson today, or 0. */
  streak: number;
  /** Nothing missed, skipped or hinted, and perfect would pay. */
  spotless: boolean;
  /** Their place is kept when they leave. */
  kept: boolean;
  onStay: () => void;
  onLeave: () => void;
}

export function Quit({ tone, progress, stepsLeft, minutes, xp, run, streak, spotless, kept, onStay, onLeave }: QuitProps) {
  const { height } = useWindowDimensions();
  const depth = depthOf(progress, stepsLeft);
  const heat = heatOf(run);
  const light = heat >= 2 ? HEAT[heat as 2].tone : depth === 'start' ? tone : color.purple;
  const [line] = useState(() => say.quit(depth, { pot: (xp ?? 0) > 0, run }));
  const stakes: { art: ArtName; n: string; label: string }[] = [];
  if (run >= 2) stakes.push({ art: 'flame', n: String(run), label: 'in a row ends here' });
  if (xp) stakes.push({ art: 'xp', n: String(xp), label: 'XP, yours at the end' });
  if (streak > 0) stakes.push({ art: 'pace30', n: String(streak), label: 'day streak needs today' });
  if (spotless && stakes.length < 3) stakes.push({ art: 'perfect', n: '+5', label: 'XP for a perfect run' });
  const hero = Math.round(height < 640 ? 70 : Math.min(180, height * (height < 700 ? 0.17 : 0.21)));
  const left = `${stepsLeft === 1 ? 'One step' : `${stepsLeft} steps`} left${minutes ? `, about ${minutes === 1 ? 'a minute' : `${minutes} minutes`}` : ''}`;
  return (
    <Over tone={light} from={{ x: 0.08, y: 0.08 }}>
      <Stage
        tone={light}
        at={0.32}
        footer={
          <View>
            <Button kind="inverted" tone={light} label={depth === 'last' ? 'Finish it' : 'Keep going'} onPress={onStay} />
            <Button kind="plain" label={kept ? 'Leave, keep my place' : 'Leave for now'} onPress={onLeave} />
          </View>
        }
      >
        <View style={styles.hero}>
          <TeyLine over line={line} wait={420} />
          <Animated.View entering={wild(ZoomIn.delay(160))}>
            <OnPodium size={hero} tone={light} glow={color.white} still>
              <Tey act={depth === 'start' && heat < 2 ? 'sulk' : 'guilt'} size={hero} says={line} wait={420} floating />
            </OnPodium>
          </Animated.View>
        </View>
        <Animated.View entering={lively(FadeInDown.delay(240))}>
          <Title size={42} tone={light}>
            {TITLE[depth]}
          </Title>
        </Animated.View>
        <View style={styles.road}>
          <Gap value={progress} />
          <Txt size={17} weight="heavy" center color={color.white}>
            {left}
          </Txt>
        </View>
        {stakes.length > 0 && (
          <View style={styles.stakes}>
            {stakes.slice(0, 3).map((s, i) => (
              <Stake key={s.art} {...s} order={i} />
            ))}
          </View>
        )}
      </Stage>
    </Over>
  );
}

/** How far they've come, and the little that's missing, asking to be filled. */
function Gap({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [width, setWidth] = useState(0);
  const p = useSharedValue(reduce ? value : 0);
  const reach = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    p.set(withDelay(420, withSpring(value, CALM)));
    reach.set(withDelay(1300, withRepeat(withSequence(withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) }), withTiming(0, { duration: 500 }), withDelay(350, withTiming(0, { duration: 1 }))), -1)));
  }, [reduce, value, p, reach]);
  const fill = useAnimatedStyle(() => ({ width: Math.max(16, p.get() * width) }));
  const ghost = useAnimatedStyle(() => ({ width: (p.get() + (1 - p.get()) * reach.get()) * width, opacity: 0.2 + 0.35 * reach.get() }));
  const flag = useAnimatedStyle(() => ({ transform: [{ scale: 1 + reach.get() * 0.18 }] }));
  return (
    <View style={styles.track} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <Animated.View style={[styles.bar, styles.ghost, ghost]} />
      <Animated.View style={[styles.bar, fill]}>
        <View style={styles.shine} />
      </Animated.View>
      <Animated.View style={[styles.flag, flag]}>
        <Glyph name="flag" size={22} color={color.correctDark} />
      </Animated.View>
    </View>
  );
}

function Stake({ art, n, label, order }: { art: ArtName; n: string; label: string; order: number }) {
  const small = useSmall();
  const size = small ? 50 : 64;
  return (
    <Animated.View entering={wild(ZoomIn.delay(480 + order * 130))} style={styles.stake} accessible accessibilityLabel={`${n} ${label}`}>
      {order === 0 ? (
        <Tremble>
          <Art name={art} size={size} />
        </Tremble>
      ) : (
        <Art name={art} size={size} />
      )}
      <View style={styles.number}>
        <Chunky size={small ? 27 : 33}>{n}</Chunky>
      </View>
      <Txt size={13.5} weight="heavy" leading={1.25} center color={color.white} maxFontSizeMultiplier={1.1}>
        {label}
      </Txt>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center' },
  road: { alignSelf: 'stretch', gap: 10, marginTop: 2 },
  track: { height: 22, borderRadius: 11, backgroundColor: color.chip, marginRight: 22 },
  bar: { position: 'absolute', left: 0, top: 0, height: 22, borderRadius: 11, backgroundColor: color.gold },
  ghost: { backgroundColor: color.white },
  shine: { position: 'absolute', top: 4, left: 10, right: 10, height: 5, borderRadius: 3, backgroundColor: color.gloss },
  flag: { position: 'absolute', right: -22, top: -11, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: color.white },
  stakes: { flexDirection: 'row', justifyContent: 'center', alignSelf: 'stretch', gap: 10, marginTop: 4 },
  stake: { flex: 1, maxWidth: 112, alignItems: 'center' },
  number: { marginTop: -20 },
});
