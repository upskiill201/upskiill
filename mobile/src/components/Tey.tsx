import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeIn, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import cheering from '~assets/tey/cheering.webp';
import flame from '~assets/tey/flame.webp';
import pointing from '~assets/tey/pointing.webp';
import thinking from '~assets/tey/thinking.webp';
import waving from '~assets/tey/waving.webp';
import welcome from '~assets/tey/welcome.webp';
import { color } from '~/theme/tokens';
import { Txt } from './Txt';

export const TEY_POSE = { cheering, flame, pointing, thinking, waving, welcome };
export type TeyPose = keyof typeof TEY_POSE;

/** Tey, gently bobbing. */
export function Tey({ pose, size, still = false }: { pose: TeyPose; size: number; still?: boolean }) {
  const reduce = useReducedMotion();
  const y = useSharedValue(0);
  useEffect(() => {
    if (reduce || still) return;
    y.value = withRepeat(withTiming(-6, { duration: 1100, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [reduce, still, y]);
  const bob = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Animated.View style={bob}>
      <Image source={TEY_POSE[pose]} style={{ width: size, height: size * 1.18 }} contentFit="contain" accessible={false} />
    </Animated.View>
  );
}

/** Tey with a speech bubble. A new `lineKey` brings the new line in. */
export function TeySays({ pose, line, lineKey }: { pose: TeyPose; line: string; lineKey: string | number }) {
  return (
    <View style={styles.row}>
      <Tey pose={pose} size={72} still />
      <Animated.View key={lineKey} entering={FadeIn.duration(180)} style={styles.bubble}>
        <Txt weight="bold" size={15.5}>
          {line}
        </Txt>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bubble: { flex: 1, borderWidth: 2, borderColor: color.border, borderRadius: 20, borderBottomLeftRadius: 6, backgroundColor: color.white, paddingHorizontal: 16, paddingVertical: 12 },
});
