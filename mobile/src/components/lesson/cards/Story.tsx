/** A scene that plays: one line at a time, with faces, on a stage, as comic panels or as people talking. */
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInLeft, FadeInRight, LinearTransition, ZoomIn } from 'react-native-reanimated';
import { SvgXml } from 'react-native-svg';
import { avatarSvg } from '@/lib/avatar/draw';
import { CAST_NAMES, type StorySpeaker } from '@/lib/lesson/blocks';
import { InlineText } from '~/components/RichText';
import { TeyBadge } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { bites } from '~/lib/bites';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { play } from '~/lib/sounds';
import { calm, lively, wild } from '~/theme/motion';
import { color, tint } from '~/theme/tokens';
import { Choice } from '../Choice';
import { land } from '../run/moves';
import { CAST_LOOKS } from './castLooks';
import { Parts, useCue, useNth, useSparks } from './stage';

export function CastFace({ who, size }: { who: Exclude<StorySpeaker, 'narrator'>; size: number }) {
  if (who === 'tey') return <TeyBadge size={size} act="chill" />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }} accessible={false}>
      <SvgXml xml={avatarSvg(CAST_LOOKS[who])} width={size} height={size} />
    </View>
  );
}
const nameOf = (s: StorySpeaker) => (s === 'narrator' ? null : s === 'tey' ? 'Tey' : CAST_NAMES[s]);
const PANELS = [tint(color.brand, 16), tint(color.amber, 24), tint(color.correct, 20), tint(color.purple, 18)];

interface Line {
  who: StorySpeaker;
  text: string;
  /** Someone else was talking just before. */
  enters: boolean;
}

export function Story({ card, onDone }: { card: Extract<Card, { kind: 'story' }>; onDone: () => void }) {
  const way = (['stage', 'comic', 'talk'] as const)[useNth('story') % 3];
  const lines = useMemo(() => card.beats.flatMap((b, i): Line[] => bites(b.text, 150).map((text, k) => ({ who: b.speaker, text, enters: k === 0 && card.beats[i - 1]?.speaker !== b.speaker }))), [card]);
  const cast = useMemo(() => [...new Set(card.beats.map((b) => b.speaker))].filter((s) => s !== 'narrator'), [card]);
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const sparks = useSparks();
  const asking = card.choice !== undefined && at >= lines.length;
  const chosen = pick === null ? null : card.choice?.options[pick];
  const last = card.choice ? lines.length : lines.length - 1;
  useCue(at < last ? (at === last - 1 && card.choice ? 'What now?' : 'Continue') : null, () => {
    const next = lines[at + 1];
    play(next?.who === 'narrator' || !next ? 'leap' : 'textIn', { rate: 0.94 + (at % 4) * 0.04 });
    haptic.tap();
    setAt(at + 1);
  });

  const one = (l: Line, key: number) => {
    const name = nameOf(l.who);
    return (
      <View key={key} style={styles.scene}>
        {name && l.who !== 'narrator' ? (
          <>
            <Animated.View key={`${l.who}-${l.enters ? key : 'same'}`} entering={l.enters ? wild(ZoomIn) : undefined} style={styles.actor}>
              <CastFace who={l.who} size={112} />
              <View style={styles.name}>
                <Txt size={14} weight="heavy" color={color.white}>
                  {name}
                </Txt>
              </View>
            </Animated.View>
            <Animated.View entering={lively(ZoomIn.delay(70))} style={styles.speech}>
              <View style={styles.point} />
              <InlineText text={l.text} size={21} weight="bold" />
            </Animated.View>
          </>
        ) : (
          <Animated.View entering={calm(FadeInDown)} style={styles.told}>
            <InlineText text={l.text} size={23} weight="bold" />
          </Animated.View>
        )}
      </View>
    );
  };
  const comic = (l: Line, i: number) => {
    const name = nameOf(l.who);
    return (
      <Animated.View key={i} entering={wild(ZoomIn)} layout={calm(LinearTransition)} style={[styles.panel, { backgroundColor: PANELS[i % PANELS.length], transform: [{ rotate: i % 2 ? '1.1deg' : '-1.1deg' }] }]}>
        {l.who !== 'narrator' && <CastFace who={l.who} size={58} />}
        <View style={styles.flex}>
          {name && (
            <Txt size={13} weight="heavy" color={color.textSecondary}>
              {name}
            </Txt>
          )}
          <InlineText text={l.text} size={18} weight={name ? 'heavy' : 'bold'} />
        </View>
      </Animated.View>
    );
  };
  const talk = (l: Line, i: number) => {
    if (l.who === 'narrator')
      return (
        <Animated.View key={i} entering={calm(FadeIn)} style={styles.aside}>
          <InlineText text={l.text} size={17} weight="medium" tone={color.textSecondary} />
        </Animated.View>
      );
    // The first two to speak take a side each.
    const right = cast.indexOf(l.who) % 2 === 1;
    return (
      <Animated.View key={i} entering={lively(right ? FadeInRight : FadeInLeft)} style={[styles.said, right && styles.saidRight]}>
        <CastFace who={l.who} size={44} />
        <View style={[styles.words, right ? styles.wordsRight : styles.wordsLeft]}>
          {l.enters && (
            <Txt size={13} weight="heavy" color={right ? color.purple : color.brand}>
              {nameOf(l.who)}
            </Txt>
          )}
          <InlineText text={l.text} size={17} />
        </View>
      </Animated.View>
    );
  };
  // Only the latest few stay on the page, so it never becomes a scroll.
  const keep = asking ? 1 : way === 'comic' ? 3 : 4;
  const from = Math.max(0, Math.min(at, lines.length - 1) - keep + 1);
  const shown = lines.slice(from, at + 1);
  return (
    <View style={styles.stack}>
      <Parts at={at} of={last + 1} />
      {card.title && (
        <Txt size={at ? 17 : 26} weight="display" leading={1.14} accessibilityRole="header">
          {card.title}
        </Txt>
      )}
      {way === 'stage' ? !asking && one(lines[at], at) : !(asking && way === 'comic') && <View style={styles.lines}>{shown.map((l, i) => (way === 'comic' ? comic(l, from + i) : talk(l, from + i)))}</View>}
      {asking && card.choice && (
        <Animated.View entering={calm(FadeInDown)} style={styles.options}>
          <InlineText text={card.choice.prompt} size={20} weight="heavy" />
          {card.choice.options.map((o, i) => (
            <Animated.View key={i} entering={land(i)}>
              <Choice
                text={o.text}
                mark={pick === null ? 'idle' : o.best ? 'right' : i === pick ? 'picked' : 'idle'}
                disabled={pick !== null}
                onPress={() => {
                  setPick(i);
                  play(o.best ? 'right3' : 'hopOut');
                  if (o.best) sparks(1);
                  onDone();
                }}
              />
            </Animated.View>
          ))}
          {chosen && (
            <Animated.View entering={lively(FadeInDown.delay(260))} style={styles.said}>
              <TeyBadge size={52} act={chosen.best ? 'nice' : 'oops'} cue={1} />
              <View style={[styles.words, styles.wordsLeft]}>
                <InlineText text={chosen.outcome} size={17} />
              </View>
            </Animated.View>
          )}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: 16 },
  lines: { gap: 12 },
  options: { gap: 10 },
  scene: { minHeight: 290, justifyContent: 'center', alignItems: 'center', gap: 20 },
  actor: { alignItems: 'center' },
  name: { marginTop: -12, borderRadius: 12, backgroundColor: color.brand, paddingHorizontal: 14, paddingVertical: 3 },
  speech: { alignSelf: 'stretch', borderRadius: 24, backgroundColor: color.band, padding: 20, transformOrigin: 'top' },
  point: { position: 'absolute', top: -8, alignSelf: 'center', left: '50%', marginLeft: -9, width: 18, height: 18, borderRadius: 4, backgroundColor: color.band, transform: [{ rotate: '45deg' }] },
  told: { alignSelf: 'stretch' },
  panel: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 20, borderWidth: 3, borderColor: color.ink, padding: 14 },
  aside: { paddingHorizontal: 6, paddingVertical: 2 },
  said: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  saidRight: { flexDirection: 'row-reverse' },
  words: { flexShrink: 1, gap: 2, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 11 },
  wordsLeft: { borderBottomLeftRadius: 5, backgroundColor: color.band },
  wordsRight: { borderBottomRightRadius: 5, backgroundColor: tint(color.purple, 14) },
});
