/** Something different is coming: a card spins in, turns over, and says what. */
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { WILD } from '~/theme/motion';
import { alpha, color, deep } from '~/theme/tokens';

export type SurpriseKind = 'double' | 'speed' | 'comeback';
const LOOK: Record<SurpriseKind, { art: ArtName; tone: string; title: string }> = {
  double: { art: 'xp', tone: color.amber, title: 'Double pot!' },
  speed: { art: 'hourglass', tone: color.indigo, title: 'Speed round!' },
  comeback: { art: 'rocket', tone: color.purple, title: 'Comeback!' },
};
const STAY_MS = 2100;

export function SurpriseCard({ kind, line, onDone }: { kind: SurpriseKind; line: string; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { art, tone, title } = LOOK[kind];
  const t = useSharedValue(reduce ? 1 : 0);
  const hit = useSharedValue(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    play(kind === 'comeback' ? 'comeback' : 'surprise');
    t.set(withTiming(1, { duration: 580, easing: Easing.out(Easing.cubic) }));
    const slam = setTimeout(() => {
      haptic.heavy();
      hit.set(withSequence(withTiming(1, { duration: 70 }), withSpring(0, WILD)));
    }, 580);
    const over = setTimeout(() => done.current(), STAY_MS);
    return () => {
      clearTimeout(slam);
      clearTimeout(over);
    };
  }, [kind, t, hit]);
  const spin = useAnimatedStyle(() => {
    const p = t.get();
    return { opacity: Math.min(1, p * 4), transform: [{ perspective: 900 }, { translateY: (1 - p) * -260 }, { rotateY: `${(1 - p) * 900}deg` }, { scale: 0.55 + p * 0.45 + hit.get() * 0.14 }] };
  });
  return (
    <Animated.View entering={FadeIn.duration(120)} exiting={FadeOut.duration(160)} style={styles.all}>
      <Pressable style={styles.fill} accessibilityRole="button" accessibilityLabel={`${title} ${line}`} onPress={onDone}>
        <Animated.View style={[styles.card, { backgroundColor: tone, borderColor: deep(tone, 70) }, spin]}>
          <View style={styles.pic}>
            <Art name={art} size={112} />
          </View>
          <Txt size={36} weight="display" leading={1.05} center color={color.white}>
            {title}
          </Txt>
          <Txt size={17} weight="bold" center color={color.white}>
            {line}
          </Txt>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { ...StyleSheet.absoluteFill, zIndex: 22, backgroundColor: alpha(color.ink, 0.86) },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  card: { width: '100%', maxWidth: 320, borderRadius: 34, borderBottomWidth: 9, alignItems: 'center', gap: 8, paddingHorizontal: 22, paddingTop: 22, paddingBottom: 26 },
  pic: { width: 144, height: 144, borderRadius: 72, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
});
