/** A worked example you climb: each step opens on its own, and folds away when it's done. */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition, ZoomIn } from 'react-native-reanimated';
import { Glyph } from '~/components/Glyph';
import { CodeBlock, InlineText } from '~/components/RichText';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { bites } from '~/lib/bites';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { playStep } from '~/lib/sounds';
import { calm, wild } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { dealIn, dealOut } from '../run/moves';
import { Parts, useCue, useNth, useSparks } from './stage';

export function Steps({ card, onDone }: { card: Extract<Card, { kind: 'steps' }>; onDone: () => void }) {
  const way = (['climb', 'pages'] as const)[useNth('steps') % 2];
  const [at, setAt] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);
  const sparks = useSparks();
  const more = at + 1 < card.steps.length;
  useCue(more ? `Step ${at + 2} of ${card.steps.length}` : null, () => {
    playStep(at + 2);
    haptic.press();
    setPeek(null);
    setAt(at + 1);
    if (at + 2 >= card.steps.length) {
      sparks(1);
      onDone();
    }
  });
  const inside = (i: number, big: boolean) => {
    const s = card.steps[i];
    return (
      <View style={styles.body}>
        {bites(s.body, 120).map((b, k) => (
          <Animated.View key={k} entering={calm(FadeInDown.delay(k * 200))}>
            <InlineText text={b} size={big ? 20 : 17} weight={big ? 'bold' : 'semibold'} />
          </Animated.View>
        ))}
        {s.code && <CodeBlock code={s.code} />}
      </View>
    );
  };
  // Some steps were written with their number in the title.
  const title = (i: number) => card.steps[i].title.replace(/^\s*(?:step\s+)?\d+[.):]\s+/i, '');
  return (
    <View style={styles.stack}>
      <Parts at={at} of={card.steps.length} tone={color.correct} />
      {card.title && (
        <Txt size={at ? 17 : 26} weight="display" leading={1.14} accessibilityRole="header">
          {card.title}
        </Txt>
      )}
      {way === 'pages' ? (
        <Animated.View key={at} entering={at ? dealIn : undefined} exiting={dealOut} style={styles.page}>
          <Animated.View entering={wild(ZoomIn.delay(90))} style={styles.huge}>
            <Txt size={40} weight="display" leading={1.1} color={color.white}>
              {at + 1}
            </Txt>
          </Animated.View>
          <InlineText text={title(at)} size={25} weight="heavy" />
          {inside(at, true)}
        </Animated.View>
      ) : (
        card.steps.slice(0, at + 1).map((s, i) => {
          const now = i === at;
          const open = now || peek === i;
          return (
            <Animated.View key={i} entering={i ? calm(FadeInDown) : undefined} layout={calm(LinearTransition)} style={styles.step}>
              <View style={styles.rail}>
                <Animated.View key={now ? 'now' : 'done'} entering={wild(ZoomIn)} style={[styles.dot, now ? styles.dotNow : styles.dotDone]}>
                  {now ? (
                    <Txt size={18} weight="heavy" color={color.white}>
                      {i + 1}
                    </Txt>
                  ) : (
                    <Glyph name="check" size={18} strokeWidth={4} color={color.white} />
                  )}
                </Animated.View>
                {!now && <View style={styles.line} />}
              </View>
              <View style={styles.flex}>
                <Tap disabled={now} accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setPeek(open ? null : i)} style={styles.head}>
                  <InlineText text={title(i)} size={now ? 20 : 16.5} weight="heavy" tone={now ? color.ink : color.textSecondary} />
                </Tap>
                {open && inside(i, false)}
              </View>
            </Animated.View>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: 14 },
  page: { minHeight: 280, justifyContent: 'center', gap: 14 },
  huge: { width: 76, height: 76, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: color.brand, borderBottomWidth: 6, borderBottomColor: color.brandDeep },
  body: { gap: 9, paddingBottom: 6 },
  step: { flexDirection: 'row', gap: 14 },
  rail: { alignItems: 'center' },
  dot: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  dotNow: { backgroundColor: color.brand },
  dotDone: { backgroundColor: color.correct },
  line: { flex: 1, width: 4, minHeight: 10, marginTop: 4, borderRadius: 2, backgroundColor: color.correct },
  head: { minHeight: 38, justifyContent: 'center', paddingBottom: 4 },
});
