/**
 * The header of the chapter you're in. In the map it scrolls like everything
 * else; at the top it stays, until the next chapter's pushes it off. This is
 * the one that stays: it lies exactly over the map's own copy, so the
 * hand-over can't be seen.
 */
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

const AWAY = -400;

export function Sticky({ scroll, from, until, height, children }: { scroll: SharedValue<number>; /** Its place in the map, and the next header's. */ from: number; until: number | null; height: number; children: ReactNode }) {
  const stick = useAnimatedStyle(() => {
    const y = scroll.get();
    if (y < from || (until !== null && y >= until)) return { transform: [{ translateY: AWAY }] };
    return { transform: [{ translateY: until === null ? 0 : Math.min(0, until - y - height) }] };
  });
  return (
    <Animated.View pointerEvents="box-none" style={[styles.pin, stick]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({ pin: { position: 'absolute', left: 0, right: 0, top: 0 } });
