/**
 * Asked once, on the way out of the app: what's waiting, and what leaving
 * really costs. All of it true, and leaving is always one tap.
 */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withTiming, ZoomIn } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { wild } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { Art, type ArtName } from './Art';
import { Button } from './Button';
import { Sheet } from './Sheet';
import { Tey } from './Tey';
import { Txt } from './Txt';

export function Stay({ open, art, title, line, stay, leave, onStay, onLeave, onClose }: { open: boolean; /** What's at stake, trembling beside him. */ art: ArtName; title: string; line: string; stay: string; leave: string; onStay: () => void; onLeave: () => void; /** Dragged away or tapped outside: neither. */ onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} label={title}>
      <View style={styles.all}>
        <View style={styles.pair}>
          <Tey size={148} act="guilt" says={line} wait={350} />
          <Animated.View entering={wild(ZoomIn.delay(160))}>
            <Tremble>
              <Art name={art} size={86} />
            </Tremble>
          </Animated.View>
        </View>
        <Txt size={27} weight="display" center leading={1.12}>
          {title}
        </Txt>
        <Txt weight="bold" center color={color.textSecondary}>
          {line}
        </Txt>
        <View style={styles.doors}>
          <Button label={stay} sound="stay" onPress={onStay} />
          <Button kind="quiet" tone={color.textSecondary} label={leave} onPress={onLeave} />
        </View>
      </View>
    </Sheet>
  );
}

/** Shivers, stops, shivers again. */
export function Tremble({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    const shiver = () => {
      const to = (v: number) => withTiming(v, { duration: 55 });
      t.set(withDelay(420, withSequence(to(1), to(-1), to(1), to(-1), to(0.7), to(-0.5), to(0))));
      setTimeout(haptic.tap, 440);
    };
    shiver();
    const again = setInterval(shiver, 1900);
    return () => clearInterval(again);
  }, [reduce, t]);
  const look = useAnimatedStyle(() => ({ transform: [{ rotate: `${t.get() * 9}deg` }, { translateX: t.get() * 2 }] }));
  return <Animated.View style={look}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  all: { gap: 12, paddingTop: 4 },
  pair: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  doors: { alignSelf: 'stretch', gap: 10, marginTop: 6 },
});
