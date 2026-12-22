/**
 * A live chat with Tey. He reads, types and sends; so do you. Which way it
 * opens, how you send and what it looks like change from chat to chat.
 */
import { useEffect, useId, useMemo, useRef, useState, type ComponentRef } from 'react';
import { PanResponder, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';
import { Glyph } from '~/components/Glyph';
import { InlineText } from '~/components/RichText';
import { TeyBadge, type Act } from '~/components/Tey';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { beatsBefore, chatStyle, LAST_BEATS, texts, type ChatStyle, type Sending } from '~/lib/chat';
import { haptic } from '~/lib/haptics';
import type { Card } from '~/lib/lesson';
import { play } from '~/lib/sounds';
import { calm, LIVELY, lively, wild } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { alpha, color, mix, tint } from '~/theme/tokens';
import { useNth, useSparks } from './stage';
import { TypingDots } from './Typing';

type ChatCard = Extract<Card, { kind: 'chat' }>;
const GO_ON = ['Go on', 'And then?', 'Tell me more', "I'm listening"];
const clock = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

function Paper({ kind }: { kind: ChatStyle['paper'] }) {
  const id = useId().replace(/\W/g, '');
  const ink = alpha(color.brand, 0.09);
  const line = { stroke: ink, strokeWidth: 3, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        <Pattern id={id} width={84} height={84} patternUnits="userSpaceOnUse">
          {kind === 0 && <Path {...line} d="M12 14h22a6 6 0 0 1 6 6v8a6 6 0 0 1 -6 6h-12l-8 7v-7h-2a6 6 0 0 1 -6 -6v-8a6 6 0 0 1 6 -6zM60 58l4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" />}
          {kind === 1 && <Path {...line} d="M20 10l12 7v14l-12 7 -12 -7v-14zM62 50l12 7v14l-12 7 -12 -7v-14z" />}
          {kind === 2 && <Path {...line} d="M0 21q10.5 -14 21 0t21 0 21 0 21 0M0 63q10.5 -14 21 0t21 0 21 0 21 0" />}
          {kind === 3 && (
            <>
              <Circle cx={20} cy={20} r={9} {...line} />
              <Path {...line} d="M56 14l14 14M70 14l-14 14M14 62h16M22 54v16" />
              <Circle cx={64} cy={64} r={4} fill={ink} />
            </>
          )}
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/** One: on its way. Two: arrived. Blue: read. */
function Ticks({ at }: { at: 'sent' | 'there' | 'read' }) {
  const ink = at === 'read' ? mix(color.green, 45, color.white) : color.onColorSoft;
  return (
    <Svg width={20} height={12} viewBox="0 0 20 12" accessibilityLabel={at === 'read' ? 'Read' : 'Sent'}>
      <Path d="M1.5 6.5L5 10L12 2" stroke={ink} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {at !== 'sent' && <Path d="M9.5 9.5L10 10L17.5 2" stroke={ink} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </Svg>
  );
}

function Heart() {
  return (
    <Animated.View entering={wild(ZoomIn)} style={styles.heart}>
      <Glyph name="heart" size={15} color={color.wrong} />
    </Animated.View>
  );
}

function FromTey({ text, last, time, fresh }: { text: string; /** The one with his tail on it. */ last: boolean; time: string; fresh: boolean }) {
  const [loved, setLoved] = useState(false);
  const sparks = useSparks();
  return (
    <Animated.View entering={lively(ZoomIn)} style={styles.fromTey} accessibilityLiveRegion={fresh ? 'polite' : 'none'}>
      <Tap
        sound={null}
        accessibilityRole="button"
        accessibilityLabel={text}
        accessibilityHint={loved ? 'Takes your heart off' : 'Puts a heart on it'}
        onPress={() => {
          setLoved(!loved);
          if (loved) return;
          play('like');
          sparks(0);
        }}
        style={[styles.bubble, styles.tey, last && styles.teyTail, loved && styles.lovedRoom]}
      >
        <InlineText text={text} size={17} />
        <Txt size={11.5} weight="bold" color={color.textMuted} style={styles.time}>
          {time}
        </Txt>
        {loved && <Heart />}
      </Tap>
    </Animated.View>
  );
}

function FromMe({ text, time, ticks, loved }: { text: string; time: string; ticks: 'sent' | 'there' | 'read'; loved: boolean }) {
  const reduce = useReducedMotion();
  const up = useSharedValue(reduce ? 0 : 1);
  useEffect(() => up.set(withSpring(0, LIVELY)), [up]);
  // Up from the bar, where the finger left it.
  const fly = useAnimatedStyle(() => ({ opacity: 1 - up.get() * 0.6, transform: [{ translateY: up.get() * 86 }, { scale: 1 - up.get() * 0.14 }] }));
  return (
    <Animated.View style={[styles.bubble, styles.me, loved && styles.lovedRoom, fly]}>
      <Txt size={17} weight="bold" color={color.white}>
        {text}
      </Txt>
      <View style={styles.meta}>
        <Txt size={11.5} weight="bold" color={color.onColorSoft}>
          {time}
        </Txt>
        <Ticks at={ticks} />
      </View>
      {loved && <Heart />}
    </Animated.View>
  );
}

/** Flicked up, or simply tapped. */
function Flick({ text, onSend }: { text: string; onSend: () => void }) {
  const y = useSharedValue(0);
  const hint = useSharedValue(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!reduce) hint.set(withRepeat(withSequence(withTiming(0, { duration: 900 }), withTiming(-7, { duration: 220 }), withSpring(0, LIVELY)), -1));
  }, [hint, reduce]);
  const pan = useMemo(
    () =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => haptic.select(),
      onPanResponderMove: (_, g) => y.set(Math.min(10, g.dy)),
      onPanResponderRelease: (_, g) => {
        if (g.dy < -34 || g.vy < -0.5 || (Math.abs(g.dx) < 8 && Math.abs(g.dy) < 8)) onSend();
        else y.set(withSpring(0, LIVELY));
      },
      onPanResponderTerminate: () => y.set(withSpring(0, LIVELY)),
    }),
    [onSend, y],
  );
  const move = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() + hint.get() }, { scale: 1 + Math.min(0.06, -Math.min(0, y.get()) / 900) }] }));
  return (
    <Animated.View {...pan.panHandlers} style={[styles.chip, styles.flick, move]} accessible accessibilityRole="button" accessibilityLabel={`Send: ${text}`} onAccessibilityTap={onSend}>
      <Glyph name="arrowUp" size={18} color={color.brand} />
      <Txt weight="heavy" color={color.brandDeep} style={styles.shrink}>
        {text}
      </Txt>
    </Animated.View>
  );
}

function Composer({ replies, how, onSend }: { replies: string[]; how: Sending; onSend: (text: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [typed, setTyped] = useState(0);
  const pulse = useSharedValue(1);
  const whole = draft !== null && typed >= draft.length;
  useEffect(() => {
    if (draft === null || typed >= draft.length) return;
    // Quick, whatever its length.
    const step = Math.max(1, Math.ceil(draft.length / 16));
    const t = setTimeout(() => {
      play('key', { rate: 0.94 + (typed % 5) * 0.03 });
      setTyped(typed + step);
    }, 34);
    return () => clearTimeout(t);
  }, [draft, typed]);
  useEffect(() => {
    if (whole) pulse.set(withSequence(withTiming(1.22, { duration: 110 }), withRepeat(withSequence(withTiming(1, { duration: 420 }), withTiming(1.09, { duration: 420 })), -1, true)));
  }, [whole, pulse]);
  const ready = useAnimatedStyle(() => ({ transform: [{ scale: pulse.get() }] }));
  if (how === 'flick')
    return (
      <View style={styles.chips}>
        {replies.map((r) => (
          <Flick key={r} text={r} onSend={() => onSend(r)} />
        ))}
        <Txt size={13} weight="bold" center color={color.textMuted} style={styles.wide}>
          Flick it up to send
        </Txt>
      </View>
    );
  const compose = how === 'compose';
  return (
    <View style={styles.composer}>
      {(!compose || draft === null || replies.length > 1) && (
        <View style={styles.chips}>
          {replies.map((r, i) =>
            r === draft ? null : (
              <Animated.View key={r} entering={lively(FadeInUp.delay(60 + i * 60))} style={styles.shrink}>
                <Tap
                  feel="select"
                  sound={compose ? 'tap' : null}
                  accessibilityRole="button"
                  onPress={() => {
                    if (!compose) return onSend(r);
                    setTyped(0);
                    setDraft(r);
                  }}
                  style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                >
                  <Txt weight="heavy" color={color.brandDeep}>
                    {r}
                  </Txt>
                </Tap>
              </Animated.View>
            ),
          )}
        </View>
      )}
      {compose && (
        <View style={styles.writing}>
          <View style={[styles.box, draft !== null && styles.boxOn]}>
            <Txt size={16} weight={draft === null ? 'semibold' : 'bold'} color={draft === null ? color.textMuted : color.ink}>
              {draft === null ? 'Pick a reply' : draft.slice(0, typed)}
            </Txt>
          </View>
          <Animated.View style={ready}>
            <Tap sound={null} feel="press" accessibilityRole="button" accessibilityLabel="Send" disabled={!whole} onPress={() => draft !== null && onSend(draft)} style={[styles.send, !whole && styles.sendOff]}>
              <Glyph name="send" size={22} color={color.white} />
            </Tap>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

/** How it opens one time in three: his message drops in from the top, and you open it. */
function Knock({ text, onOpen }: { text: string; onOpen: () => void }) {
  useEffect(() => {
    const t = setTimeout(() => {
      play('noteTey');
      haptic.press();
    }, 260);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={styles.knock}>
      <Animated.View entering={lively(FadeInUp.delay(220))} style={styles.wide}>
        <Tap accessibilityRole="button" accessibilityLabel={`New message from Tey: ${text}`} feel="press" onPress={onOpen} style={({ pressed }) => [styles.note, pressed && styles.pressed]}>
          <TeyBadge size={52} act="nice" cue={1} />
          <View style={styles.flex}>
            <View style={styles.noteTop}>
              <Txt weight="heavy">Tey</Txt>
              <Txt size={13} weight="bold" color={color.textMuted}>
                now
              </Txt>
            </View>
            <Txt size={15.5} color={color.textSecondary} numberOfLines={2}>
              {text.replace(/[*`]/g, '')}
            </Txt>
          </View>
        </Tap>
      </Animated.View>
      <Animated.View entering={calm(FadeIn.delay(900))}>
        <Txt size={15} weight="heavy" center color={color.brand}>
          Tap to open
        </Txt>
      </Animated.View>
    </View>
  );
}

interface At {
  turn: number;
  /** How many of this turn's texts have arrived. */
  shown: number;
  beat: number;
  times: string[][];
}

export function Chat({ card, onDone }: { card: ChatCard; onDone: () => void }) {
  const insets = useSafeAreaInsets();
  const style = chatStyle(useNth('chat'));
  const script = useMemo(() => card.turns.map((t) => texts(t.tey)), [card]);
  const [open, setOpen] = useState(style.opening !== 'knock');
  const [said, setSaid] = useState<{ text: string; time: string }[]>([]);
  const [at, setAt] = useState<At>({ turn: 0, shown: 0, beat: 0, times: [] });
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const over = at.turn >= script.length;
  const coming = over ? undefined : script[at.turn][at.shown];
  const beats = over ? LAST_BEATS : coming === undefined ? [] : beatsBefore({ text: coming, first: at.shown === 0, turn: at.turn, style });
  const busy = open && at.beat < beats.length;
  const typing = busy && beats[at.beat].typing;
  const replies = over || busy || !open ? [] : (card.turns[at.turn].replies ?? []);
  const ended = !busy && open && (over || (at.turn === script.length - 1 && replies.length === 0));

  /** The next beat, or straight to his text. */
  const step = (hurry: boolean) => {
    if (!busy) return;
    if (!hurry && at.beat + 1 < beats.length) return setAt({ ...at, beat: at.beat + 1 });
    if (coming === undefined) return setAt({ ...at, beat: beats.length });
    play('textIn', { rate: at.shown ? 1.06 : 1 });
    haptic.tap();
    const times = at.times.map((t) => [...t]);
    (times[at.turn] ??= []).push(clock());
    setAt({ turn: at.turn, shown: at.shown + 1, beat: 0, times });
  };
  const next = useRef(step);
  useEffect(() => {
    next.current = step;
  });
  const wait = busy ? beats[at.beat].ms : null;
  useEffect(() => {
    if (wait === null) return;
    const t = setTimeout(() => next.current(false), wait);
    return () => clearTimeout(t);
  }, [wait, at]);
  useEffect(() => {
    if (ended) onDone();
  }, [ended, onDone]);

  const send = (text: string) => {
    play('textOut');
    haptic.press();
    setSaid([...said, { text, time: clock() }]);
    setAt({ ...at, turn: at.turn + 1, shown: 0, beat: 0 });
  };
  const read = (i: number) => at.turn > i + 1 || at.shown > 0 || at.beat >= 2 || (at.beat >= 1 && !typing);
  const loves = (i: number) => (i === style.love || i === script.length - 1) && read(i);
  const face: Act = typing ? 'busy' : ended ? 'nice' : said.length && at.shown === 0 ? 'wow' : 'chill';
  const missed = style.opening === 'missed' && script[0].length > 1;

  if (!open) return <Knock text={script[0][0]} onOpen={() => setOpen(true)} />;
  return (
    <View style={styles.room}>
      <View style={styles.head}>
        <TeyBadge size={46} act={face} cue={said.length} says={at.shown ? `${at.turn}, ${at.shown}` : undefined} />
        <View style={styles.flex}>
          <Txt size={18} weight="heavy" leading={1.2}>
            Tey
          </Txt>
          <Txt size={13.5} weight="bold" color={typing ? color.brand : color.textSecondary} leading={1.25}>
            {typing ? 'typing…' : 'online'}
          </Txt>
        </View>
      </View>
      <View style={styles.flex}>
        <Paper kind={style.paper} />
        <ScrollView ref={scroll} style={styles.flex} contentContainerStyle={styles.thread} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })} onLayout={() => scroll.current?.scrollToEnd({ animated: true })} showsVerticalScrollIndicator={false}>
          {/* Anywhere quiet hurries him up. */}
          <Pressable accessible={false} style={styles.quiet} onPress={() => step(true)}>
            {missed && (
              <View style={styles.unread}>
                <Txt size={13} weight="heavy" color={color.brandDeep}>
                  {script[0].length} new messages
                </Txt>
              </View>
            )}
            {script.slice(0, at.turn + 1).map((sent, t) => (
              <View key={t} style={styles.turn}>
                {(t < at.turn ? sent : sent.slice(0, at.shown)).map((text, i, all) => (
                  <FromTey key={i} text={text} time={at.times[t]?.[i] ?? ''} last={i === all.length - 1} fresh={t === at.turn} />
                ))}
                {said[t] && <FromMe text={said[t].text} time={said[t].time} ticks={read(t) ? 'read' : at.turn === t + 1 && at.beat === 0 ? 'sent' : 'there'} loved={loves(t)} />}
              </View>
            ))}
            {typing && (
              <Animated.View entering={lively(ZoomIn)} style={[styles.bubble, styles.tey, styles.teyTail, styles.fromTey]} accessibilityLabel="Tey is typing">
                <TypingDots />
              </Animated.View>
            )}
          </Pressable>
        </ScrollView>
      </View>
      {!ended && (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
          {!busy && (
            <Animated.View key={at.turn} entering={calm(FadeInDown)}>
              <Composer replies={replies.length ? replies : [GO_ON[at.turn % GO_ON.length]]} how={style.sending} onSend={send} />
            </Animated.View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  shrink: { flexShrink: 1 },
  wide: { alignSelf: 'stretch', width: '100%' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  room: { flex: 1, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: color.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomWidth: 2, borderBottomColor: color.border },
  thread: { flexGrow: 1 },
  quiet: { flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 16, paddingVertical: 18, gap: 14 },
  turn: { gap: 5 },
  unread: { alignSelf: 'center', borderRadius: 12, backgroundColor: tint(color.brand, 22), paddingHorizontal: 14, paddingVertical: 5 },
  fromTey: { alignSelf: 'flex-start', maxWidth: '84%', transformOrigin: 'left bottom' },
  bubble: { borderRadius: 20, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 8, ...shadow(color.ink, 0.06, 6, 2) },
  tey: { backgroundColor: color.white },
  teyTail: { borderBottomLeftRadius: 5 },
  me: { alignSelf: 'flex-end', maxWidth: '80%', marginTop: 9, borderBottomRightRadius: 5, backgroundColor: color.brand, transformOrigin: 'right bottom' },
  meta: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end', gap: 5, marginTop: 1 },
  time: { alignSelf: 'flex-end', marginTop: 1 },
  heart: { position: 'absolute', bottom: -12, right: 12, width: 28, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: color.white, borderWidth: 2, borderColor: color.border },
  lovedRoom: { marginBottom: 10 },
  bar: { minHeight: 92, justifyContent: 'center', backgroundColor: color.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 16, paddingTop: 14 },
  composer: { gap: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  chip: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 24, borderWidth: 2, borderColor: color.brand, backgroundColor: color.selectBg, paddingHorizontal: 18, paddingVertical: 10 },
  flick: { maxWidth: '100%', cursor: 'pointer' },
  writing: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  box: { flex: 1, minHeight: 48, justifyContent: 'center', borderRadius: 24, borderWidth: 2, borderColor: color.border, backgroundColor: color.section, paddingHorizontal: 18, paddingVertical: 10 },
  boxOn: { borderColor: color.brand, backgroundColor: color.white },
  send: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: color.brand },
  sendOff: { backgroundColor: color.borderStrong },
  knock: { flex: 1, alignItems: 'center', gap: 18, paddingHorizontal: 16, paddingTop: 28 },
  note: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 26, backgroundColor: color.white, padding: 16, ...shadow(color.ink, 0.14, 22, 10) },
  noteTop: { flexDirection: 'row', justifyContent: 'space-between' },
});
