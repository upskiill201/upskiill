/** Two seconds before a lesson: what it is, where it goes, and what's up for grabs. Tap to skip. */
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Chunky, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Txt } from '~/components/Txt';
import { color } from '~/theme/tokens';
import { Over } from './Over';
import { Stops } from './Stops';

const STAY_MS = 2300;

export function Launch({ title, names, at, tone, back, upTo, onDone }: { title: string; names: string[]; at: number; tone: string; /** How far they were when they left, 1–100; null for a fresh start. */ back: number | null; /** The most this lesson can pay; null when it pays nothing new. */ upTo: number | null; onDone: () => void }) {
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const t = setTimeout(() => done.current(), STAY_MS);
    return () => clearTimeout(t);
  }, []);
  return (
    <Over tone={tone}>
      <Pressable style={styles.fill} accessibilityRole="button" accessibilityLabel="Start now" onPress={onDone}>
        <Stage tone={tone} at={0.42}>
          <Animated.View entering={FadeInDown.delay(80).springify().damping(13)} style={styles.words}>
            <Txt size={17} weight="heavy" center color={color.onColorSoft}>
              {back ? `Welcome back! You're ${back}% through` : "Let's go!"}
            </Txt>
            <Title size={title.length > 34 ? 32 : 40} tone={tone}>
              {title}
            </Title>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(260).springify().damping(14)} style={styles.stops}>
            <Stops names={names} at={at} tone={tone} />
          </Animated.View>
          {upTo !== null && (
            <Animated.View entering={ZoomIn.delay(560).springify().damping(9)} style={styles.prize} accessible accessibilityLabel={`Up to ${upTo} XP`}>
              <Txt size={19} weight="heavy" color={color.white}>
                Up to
              </Txt>
              <Art name="xp" size={52} />
              <Chunky size={44}>{`${upTo} XP`}</Chunky>
            </Animated.View>
          )}
        </Stage>
      </Pressable>
    </Over>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  words: { gap: 6 },
  stops: { alignSelf: 'stretch', marginTop: 20 },
  prize: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 20 },
});
