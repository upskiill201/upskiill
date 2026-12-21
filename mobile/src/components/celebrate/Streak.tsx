/** The streak: the flame catches, yesterday's number rolls away, today lights up on the week. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInDown, FadeInUp, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { isStreakMilestone } from '@/lib/share/types';
import { Button } from '~/components/Button';
import { Confetti } from '~/components/Confetti';
import { FIRE } from '~/components/prize/kit';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { color, mix } from '~/theme/tokens';
import { Chunky, Title } from './Glory';
import { Stage } from './Stage';

/** Night, so the flame is the brightest thing on screen. */
const NIGHT = mix(color.indigo, 62, color.ink);
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function Streak({ days, line, todayDone = true, onDone }: { days: number; /** What Tey says, when there's something particular to say. */ line?: string; /** A repaired streak runs up to yesterday; today is still to do. */ todayDone?: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { height } = useWindowDimensions();
  const [spoken] = useState(() => line ?? say.streak(days));
  const [n, setN] = useState(reduce ? days : days - 1);
  const grow = useSharedValue(reduce ? 1 : 0);
  const flick = useSharedValue(0);
  useEffect(() => {
    play('streak');
    grow.set(withDelay(120, withSpring(1, { damping: 8, stiffness: 120 })));
    if (!reduce) flick.set(withDelay(700, withRepeat(withSequence(withTiming(1, { duration: 420, easing: Easing.inOut(Easing.sin) }), withTiming(-1, { duration: 420, easing: Easing.inOut(Easing.sin) })), -1, true)));
    const t = setTimeout(() => {
      setN(days);
      haptic.heavy();
    }, 620);
    return () => clearTimeout(t);
  }, [days, reduce, grow, flick]);
  const flame = useAnimatedStyle(() => ({ transform: [{ scaleX: grow.get() * (1 - flick.get() * 0.025) }, { scaleY: grow.get() * (1 + flick.get() * 0.04) }, { skewX: `${flick.get() * 1.6}deg` }] }));
  const today = (new Date().getDay() + 6) % 7;
  const last = todayDone ? today : today - 1;
  const first = Math.max(0, last - days + 1);
  const size = Math.round(Math.max(130, Math.min(220, height * 0.26)));
  return (
    <Stage corner={todayDone && isStreakMilestone(days) && <ShareButton card={{ kind: 'STREAK' }} tone={NIGHT} />} tone={NIGHT} at={0.32} says={{ line: spoken, pose: 'flame', wait: 1300 }} footer={<Button kind="inverted" tone={NIGHT} label="Keep it going" onPress={onDone} />}>
      <Confetti pieces={30} top={0.3} />
      <View>
        <Animated.View style={[styles.flame, flame]}>
          <Art name="pace20" size={size} />
        </Animated.View>
      </View>
      <View style={[styles.number, { marginTop: -size * 0.3 }]}>
        <Animated.View key={n} entering={reduce ? undefined : FadeInDown.springify().damping(11).stiffness(170)} exiting={FadeOutUp.duration(160)}>
          <Chunky size={Math.min(112, size * 0.52)} s={FIRE}>{`${n}`}</Chunky>
        </Animated.View>
      </View>
      <View style={styles.title}>
        <Title size={32} tone={NIGHT}>
          day streak!
        </Title>
      </View>
      <Animated.View entering={FadeInUp.delay(700).springify().damping(15)} style={styles.week}>
        {DAYS.map((d, i) => {
          const lit = i <= last && i >= first;
          return (
            <View key={i} style={styles.day} accessible accessibilityLabel={`${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i]}${lit ? ', done' : ''}`}>
              {lit && i > first && <View style={styles.fuse} />}
              <View style={[styles.dot, i === today && styles.now]}>
                {lit && (
                  <Animated.View entering={reduce ? undefined : ZoomIn.delay(900 + (i - first) * 90).springify().damping(8)}>
                    <Art name="flame" size={i === last ? 40 : 31} />
                  </Animated.View>
                )}
              </View>
              <Txt size={14} weight="heavy" color={i === today ? color.gold : color.onColorSoft} maxFontSizeMultiplier={1.1}>
                {d}
              </Txt>
            </View>
          );
        })}
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  flame: { transformOrigin: 'center bottom' },
  number: { justifyContent: 'center' },
  title: { marginTop: -16 },
  week: { flexDirection: 'row', alignSelf: 'stretch', marginTop: 4 },
  day: { flex: 1, alignItems: 'center', gap: 4 },
  dot: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255, 255, 255, 0.12)', alignItems: 'center', justifyContent: 'center' },
  now: { borderWidth: 2.5, borderColor: color.gold },
  // Burns from one lit day to the next.
  fuse: { position: 'absolute', top: 17, left: '-50%', width: '100%', height: 8, backgroundColor: FIRE.m },
});
