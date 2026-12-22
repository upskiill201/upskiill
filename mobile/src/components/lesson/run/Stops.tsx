/** The lesson as a line with stops: the ones behind are stamped, the next one is waiting. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { WILD } from '~/theme/motion';
import { color } from '~/theme/tokens';

const DOT = 44;

export function Stops({ names, at, tone }: { names: string[]; /** The stop they're on their way to. */ at: number; tone: string }) {
  return (
    <View style={styles.row} accessible accessibilityLabel={`Part ${at + 1} of ${names.length}: ${names[at]}`}>
      {names.map((name, i) => (
        <Stop key={name} name={name} n={i + 1} state={i < at ? 'done' : i === at ? 'now' : 'later'} fresh={i === at - 1} line={i > 0} tone={tone} />
      ))}
    </View>
  );
}

function Stop({ name, n, state, fresh, line, tone }: { name: string; n: number; state: 'done' | 'now' | 'later'; fresh: boolean; line: boolean; tone: string }) {
  const reduce = useReducedMotion();
  const stamp = useSharedValue(fresh && !reduce ? 0 : 1);
  const road = useSharedValue(state === 'now' && line && !reduce ? 0 : 1);
  const beat = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    if (fresh) stamp.set(withDelay(480, withSpring(1, WILD)));
    if (state === 'now') {
      road.set(withDelay(760, withTiming(1, { duration: 380, easing: Easing.out(Easing.quad) })));
      beat.set(withDelay(1100, withRepeat(withSequence(withTiming(1, { duration: 620 }), withTiming(0, { duration: 620 })), -1)));
    }
  }, [reduce, fresh, state, stamp, road, beat]);
  const press = useAnimatedStyle(() => ({ opacity: Math.min(1, stamp.get() * 2), transform: [{ scale: Math.max(0.86, 2.4 - 1.4 * stamp.get()) }] }));
  const pave = useAnimatedStyle(() => ({ transform: [{ scaleX: road.get() }] }));
  const pulse = useAnimatedStyle(() => ({ transform: [{ scale: 1 + beat.get() * 0.1 }] }));
  const reached = state !== 'later';
  return (
    <View style={[styles.stop, { zIndex: 10 - n }]}>
      {line && (
        <View style={styles.road}>
          {reached && <Animated.View style={[styles.paved, pave]} />}
        </View>
      )}
      <Animated.View style={[styles.dot, state === 'now' && styles.next, pulse]}>
        {state === 'done' ? (
          <Animated.View style={[styles.stamp, press]}>
            <Glyph name="check" size={24} strokeWidth={4.6} color={color.white} />
          </Animated.View>
        ) : (
          <Txt size={21} weight="display" leading={1.1} color={state === 'now' ? tone : color.onColorSoft} maxFontSizeMultiplier={1}>
            {n}
          </Txt>
        )}
      </Animated.View>
      <Txt size={14} weight="heavy" center color={reached ? color.white : color.onColorSoft} maxFontSizeMultiplier={1.1}>
        {name}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignSelf: 'center', width: '100%', maxWidth: 340 },
  stop: { flex: 1, alignItems: 'center', gap: 6 },
  road: { position: 'absolute', top: DOT / 2 - 4, right: '50%', width: '100%', height: 8, borderRadius: 4, backgroundColor: color.chip },
  paved: { height: 8, borderRadius: 4, backgroundColor: color.white, transformOrigin: 'left center' },
  dot: { width: DOT, height: DOT, borderRadius: DOT / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: color.inkSoft },
  next: { backgroundColor: color.white },
  stamp: { width: DOT, height: DOT, borderRadius: DOT / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: color.correct, borderWidth: 3.5, borderColor: color.white },
});
