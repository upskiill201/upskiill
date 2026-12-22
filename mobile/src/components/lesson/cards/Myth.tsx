/** Myth or fact: a deck you throw. Left for myth, right for fact. */
import { useMemo, useState } from 'react';
import { PanResponder, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { InlineText } from '~/components/RichText';
import { TeyBadge } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { play, playCorrect } from '~/lib/sounds';
import { calm, LIVELY, lively, wild } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';
import { Choice } from '../Choice';
import { Parts, useCue, useSparks } from './stage';

const FAR = 90;

export function Myth({ card, onDone }: { card: Extract<Card, { kind: 'myth' }>; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState<boolean[]>([]);
  const { width } = useWindowDimensions();
  const reduce = useReducedMotion();
  const sparks = useSparks();
  const x = useSharedValue(0);
  const s = card.statements[at];
  const mine = said[at];
  const right = mine === s.isFact;
  const hits = said.filter((a, i) => a === card.statements[i].isFact).length;
  let run = 0;
  while (run < said.length && said[said.length - 1 - run] === card.statements[said.length - 1 - run].isFact) run += 1;
  const last = at + 1 >= card.statements.length;

  const answer = (fact: boolean) => {
    if (said.length > at) return;
    x.set(withSpring(0, LIVELY));
    const good = fact === s.isFact;
    setSaid([...said, fact]);
    if (good) {
      playCorrect(run + 1);
      haptic.success();
      sparks(run >= 4 ? 3 : run >= 2 ? 2 : 1);
    } else {
      play('wrong');
      haptic.error();
    }
    if (last) onDone();
  };
  useCue(mine === undefined || last ? null : 'Next card', () => {
    play('deal');
    if (reduce) return setAt(at + 1);
    x.set(withTiming(mine ? width : -width, { duration: 190 }));
    setTimeout(() => {
      x.set(0);
      setAt(at + 1);
    }, 190);
  });
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => mine === undefined && Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: (_, g) => x.set(g.dx),
        onPanResponderRelease: (_, g) => {
          if (g.dx > FAR || g.vx > 0.7) answer(true);
          else if (g.dx < -FAR || g.vx < -0.7) answer(false);
          else x.set(withSpring(0, LIVELY));
        },
        onPanResponderTerminate: () => x.set(withSpring(0, LIVELY)),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one per card on top
    [at, mine],
  );
  const held = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }, { rotate: `${x.get() / 18}deg` }] }));
  const myth = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.max(0, -x.get() / FAR)) }));
  const fact = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.max(0, x.get() / FAR)) }));
  return (
    <View style={styles.stack}>
      <Parts at={at} of={card.statements.length} tone={color.purple} />
      <View style={styles.top}>
        <Txt size={26} weight="display" leading={1.14} accessibilityRole="header">
          Myth or fact?
        </Txt>
        {run >= 2 && (
          <Animated.View key={run} entering={wild(ZoomIn)} style={styles.run}>
            <Txt size={15} weight="heavy" color={color.white}>
              {run} in a row
            </Txt>
          </Animated.View>
        )}
      </View>
      <View>
        {!last && <View style={[styles.under, styles.card]} />}
        <Animated.View {...pan.panHandlers} key={at} entering={at ? lively(ZoomIn) : undefined} style={[styles.card, mine !== undefined && (right ? styles.right : styles.wrong), held]}>
          <InlineText text={s.text} size={mine === undefined ? 24 : 19} weight="heavy" />
          {mine === undefined ? (
            <>
              <Animated.View style={[styles.stamp, styles.stampMyth, myth]}>
                <Txt size={24} weight="display" color={color.wrong}>
                  MYTH
                </Txt>
              </Animated.View>
              <Animated.View style={[styles.stamp, styles.stampFact, fact]}>
                <Txt size={24} weight="display" color={color.correct}>
                  FACT
                </Txt>
              </Animated.View>
            </>
          ) : (
            <Animated.View entering={calm(FadeInDown)} style={styles.why}>
              <Txt size={18} weight="display" color={right ? color.correctInk : color.wrongInk}>
                {right ? 'Right!' : 'Not quite.'} It&apos;s a {s.isFact ? 'fact' : 'myth'}.
              </Txt>
              <InlineText text={s.explain} size={17} />
            </Animated.View>
          )}
        </Animated.View>
      </View>
      {mine === undefined ? (
        <View style={styles.pair}>
          <View style={styles.flex}>
            <Choice text="Myth" sound={null} onPress={() => answer(false)} />
          </View>
          <View style={styles.flex}>
            <Choice text="Fact" sound={null} onPress={() => answer(true)} />
          </View>
        </View>
      ) : (
        last && (
          <Animated.View entering={lively(FadeInDown.delay(200))} style={styles.end}>
            <TeyBadge size={56} act={hits === card.statements.length ? 'yes' : 'nice'} cue={1} />
            <Txt size={18} weight="heavy" style={styles.flex}>
              {hits} of {card.statements.length} right.{hits === card.statements.length ? ' Nothing gets past you!' : ''}
            </Txt>
          </Animated.View>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: 18 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  run: { borderRadius: 14, backgroundColor: color.amber, paddingHorizontal: 12, paddingVertical: 5 },
  card: { minHeight: 230, justifyContent: 'center', gap: 14, borderRadius: 28, borderWidth: 3, borderBottomWidth: 7, borderColor: color.border, backgroundColor: color.white, padding: 22, ...shadow(color.ink, 0.08, 16, 6) },
  under: { ...StyleSheet.absoluteFill, transform: [{ rotate: '3deg' }, { translateY: 6 }], backgroundColor: color.section },
  right: { backgroundColor: color.correctBg, borderColor: color.correct },
  wrong: { backgroundColor: color.wrongBg, borderColor: color.wrong },
  stamp: { position: 'absolute', top: 16, borderWidth: 4, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 2, backgroundColor: color.white },
  stampMyth: { right: 16, borderColor: color.wrong, transform: [{ rotate: '12deg' }] },
  stampFact: { left: 16, borderColor: color.correct, transform: [{ rotate: '-12deg' }] },
  why: { gap: 6 },
  pair: { flexDirection: 'row', gap: 12 },
  end: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
