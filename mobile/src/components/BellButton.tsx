/** The way to what's new, with how many. */
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withTiming, ZoomIn } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { useUnread } from '~/lib/notices';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { Art } from './Art';
import { Txt } from './Txt';

export function BellButton() {
  const count = useUnread();
  const reduce = useReducedMotion();
  const swing = useSharedValue(0);
  useEffect(() => {
    if (count === 0 || reduce) return;
    const to = (deg: number) => withTiming(deg, { duration: 90 });
    swing.set(withDelay(500, withSequence(to(16), to(-14), to(11), to(-8), to(4), to(0))));
  }, [count, reduce, swing]);
  const ring = useAnimatedStyle(() => ({ transformOrigin: '50% 8%', transform: [{ rotate: `${swing.get()}deg` }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={count > 0 ? `What's new. ${count} you haven't seen.` : "What's new"}
      onPress={() => {
        haptic.tap();
        play('next');
        router.push('/notifications');
      }}
      style={styles.round}
    >
      <Animated.View style={ring}>
        <Art name="bell" size={30} />
      </Animated.View>
      {count > 0 && (
        <Animated.View entering={ZoomIn.springify().damping(9)} style={styles.badge}>
          <View>
            <Txt size={11.5} weight="heavy" color={color.white} leading={1.2} maxFontSizeMultiplier={1}>
              {count > 9 ? '9+' : count}
            </Txt>
          </View>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -5, right: -5, minWidth: 23, height: 23, borderRadius: 12, borderWidth: 2.5, borderColor: color.white, backgroundColor: color.red, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
});
