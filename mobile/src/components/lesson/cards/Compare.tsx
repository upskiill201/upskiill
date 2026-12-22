/** Two versions on two sides of one card. You turn it over, then see what changed, one thing at a time. */
import { useRef, useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { Glyph } from '~/components/Glyph';
import { InlineText } from '~/components/RichText';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { play, playStep } from '~/lib/sounds';
import { LIVELY, lively, wild } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { Parts, useCue, useNth, useSparks } from './stage';

export function Compare({ card }: { card: Extract<Card, { kind: 'compare' }> }) {
  // Turned like a card, or swept aside.
  const way = (['turn', 'sweep'] as const)[useNth('compare') % 2];
  const reduce = useReducedMotion();
  const [after, setAfter] = useState(false);
  const [notes, setNotes] = useState(-1);
  const sparks = useSparks();
  const t = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flip = (to: boolean) => {
    if (to === after) return;
    play('deal');
    haptic.press();
    if (reduce) return setAfter(to);
    t.set(withSequence(withTiming(1, { duration: 140, easing: Easing.in(Easing.quad) }), withTiming(-1, { duration: 0 }), withSpring(0, LIVELY)));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAfter(to), 140);
  };
  const more = notes + 1 < card.notes.length;
  useCue(notes < 0 ? 'Flip it' : more ? 'What changed?' : null, () => {
    if (notes < 0) {
      flip(true);
      return setNotes(0);
    }
    playStep(notes + 2);
    haptic.tap();
    if (notes + 2 >= card.notes.length) sparks(1);
    setNotes(notes + 1);
  });
  const move = useAnimatedStyle(() => ({
    opacity: way === 'sweep' ? 1 - Math.abs(t.get()) : 1,
    transform: way === 'turn' ? [{ perspective: 1000 }, { translateX: 0 }, { rotateY: `${t.get() * 90}deg` }] : [{ perspective: 1000 }, { translateX: t.get() * -230 }, { rotateY: '0deg' }],
  }));
  const side = after ? card.after : card.before;
  const tabs = [
    { to: false, label: card.before.label ?? 'Before' },
    { to: true, label: card.after.label ?? 'After' },
  ];
  return (
    <View style={styles.stack}>
      <Parts at={notes + 1} of={card.notes.length + 1} tone={color.correct} />
      {card.title && (
        <Txt size={notes < 0 ? 26 : 19} weight="display" leading={1.14} accessibilityRole="header">
          {card.title}
        </Txt>
      )}
      <Animated.View style={[styles.side, after ? styles.good : styles.bad, move]}>
        <Txt size={14} weight="heavy" color={after ? color.correctInk : color.wrongInk}>
          {side.label ?? (after ? 'After' : 'Before')}
        </Txt>
        <InlineText text={side.text} size={18} weight="bold" />
      </Animated.View>
      {notes >= 0 && (
        <Animated.View entering={lively(FadeInDown.delay(260))} style={styles.tabs}>
          {tabs.map((tab, i) => (
            <Tap key={i} sound={null} accessibilityRole="button" accessibilityLabel={`See: ${tab.label}`} accessibilityState={{ selected: after === tab.to }} onPress={() => flip(tab.to)} style={[styles.tab, after === tab.to && styles.tabOn]}>
              <Txt size={14} weight="heavy" center color={after === tab.to ? color.white : color.textSecondary} numberOfLines={1}>
                {i ? 'Side 2' : 'Side 1'}
              </Txt>
            </Tap>
          ))}
        </Animated.View>
      )}
      {card.notes.slice(0, notes + 1).map((n, i) => (
        <Animated.View key={i} entering={lively(FadeInDown.delay(i ? 0 : 380))} style={styles.note}>
          <Animated.View entering={wild(ZoomIn.delay(i ? 120 : 500))} style={styles.tick}>
            <Glyph name="check" size={16} strokeWidth={4} color={color.white} />
          </Animated.View>
          <View style={styles.flex}>
            <InlineText text={n} size={17} weight="bold" />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: 16 },
  side: { minHeight: 150, gap: 10, borderRadius: 22, borderWidth: 3, borderBottomWidth: 7, padding: 18 },
  bad: { backgroundColor: color.wrongBg, borderColor: color.wrong },
  good: { backgroundColor: color.correctBg, borderColor: color.correct },
  tabs: { flexDirection: 'row', alignSelf: 'center', gap: 4, borderRadius: 22, backgroundColor: color.section, padding: 4 },
  tab: { minHeight: 44, minWidth: 96, justifyContent: 'center', borderRadius: 20, paddingHorizontal: 16 },
  tabOn: { backgroundColor: color.brand },
  note: { flexDirection: 'row', gap: 12 },
  tick: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: color.correct },
});
