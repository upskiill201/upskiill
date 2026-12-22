/** Small pieces the friends and community pages share. */
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { Face } from '~/components/Face';
import { Burst } from '~/components/lesson/run/Burst';
import { Glyph } from '~/components/Glyph';
import { Pill } from '~/components/Pill';
import { Tap } from '~/components/Tap';
import { Popper } from '~/components/prize/Social';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { first, sorry, useFriendActions, useToggle } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Person, Relation } from '~/shared/network-types';
import { LIVELY, wild } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';

export const openLearner = (id: string) => {
  router.push({ pathname: '/u/[id]', params: { id } });
};

/** A cheer or a like: just the drawing, which jumps when it lights. */
export function Clap({ kind, on, count, send, about, wide }: { kind: 'cheer' | 'like'; on: boolean; count: number; send: (next: boolean) => Promise<unknown>; /** What it's for, read aloud. */ about: string; /** One of a row of equals. */ wide?: boolean }) {
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  const t = useToggle(on, count, send);
  const jump = useSharedValue(0);
  const pop = useAnimatedStyle(() => ({ transform: [{ translateY: -7 * jump.get() }, { scale: 1 + 0.35 * jump.get() }, { rotate: `${-12 * jump.get()}deg` }] }));
  return (
    <Tap
      accessibilityRole="button"
      accessibilityState={{ selected: t.on }}
      accessibilityLabel={`${kind === 'cheer' ? 'Cheer' : 'Like'} ${about}. ${t.count}`}
      hitSlop={6}
      sound={t.on ? 'tap' : kind}
      onPress={() => {
        if (!t.on) {
          haptic.success();
          if (!reduce) setBurst((n) => n + 1);
          if (!reduce) jump.set(withSequence(withTiming(1, { duration: 120 }), withSpring(0, LIVELY)));
        }
        t.toggle();
      }}
      style={[styles.react, wide && styles.wide]}
    >
      <Animated.View style={pop}>
        {burst > 0 && (
          <View style={styles.burst} pointerEvents="none">
            <Burst key={burst} at={{ x: 0, y: 0 }} heat={0} kind={kind === 'cheer' ? 'square' : 'dot'} tone={kind === 'cheer' ? color.gold : color.wrong} worth={0} />
          </View>
        )}
        {kind === 'cheer' ? <Popper on={t.on} size={30} /> : <Glyph name="heart" size={25} color={t.on ? color.wrong : color.borderStrong} />}
      </Animated.View>
      <Txt size={15} weight="heavy" color={t.on ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
        {t.count > 0 ? t.count : kind === 'cheer' ? 'Cheer' : 'Like'}
      </Txt>
    </Tap>
  );
}

/** Someone, and what there is to do about them. */
export function PersonRow({ who, line, size = 54, badge, children }: { who: Person; line?: string | null; size?: number; badge?: ReactNode; children?: ReactNode }) {
  return (
    <View style={styles.row}>
      <Tap sound="next" accessibilityRole="button" accessibilityLabel={`${who.name}. ${line ?? ''} See their profile.`} onPress={() => openLearner(who.id)} style={({ pressed }) => [styles.who, pressed && styles.pressed]}>
        <Face userId={who.id} url={who.avatar} size={size} />
        {badge}
        <View style={styles.flex}>
          <Txt size={17} weight="heavy" numberOfLines={1} leading={1.25} maxFontSizeMultiplier={1.2}>
            {who.name}
          </Txt>
          {line ? (
            <Txt size={14} weight="bold" numberOfLines={2} leading={1.3} color={color.textSecondary} maxFontSizeMultiplier={1.2}>
              {line}
            </Txt>
          ) : null}
        </View>
      </Tap>
      {children}
    </View>
  );
}

/** Someone who could be a friend, with the button that asks them. */
export function AskRow({ who, line, courseId, status = 'NONE', onPass }: { who: Person; line: string; courseId?: string; status?: Relation['status']; /** "Not now": they won't be suggested again. */ onPass?: () => void }) {
  const reduce = useReducedMotion();
  const { ask } = useFriendActions();
  const [problem, setProblem] = useState<string | null>(null);
  const [now, setNow] = useState(status);
  const [burst, setBurst] = useState(0);
  const add = () => {
    // It has happened, as far as the finger knows. The server catches up, or it's taken back.
    const was = now;
    setNow(was === 'INCOMING' ? 'BUDDIES' : 'OUTGOING');
    setBurst((n) => n + 1);
    setProblem(null);
    haptic.success();
    play(was === 'INCOMING' ? 'next' : 'friend');
    ask(who.id, courseId).then(
      (r) => setNow(r.status),
      (e: unknown) => {
        setNow(was);
        setProblem(sorry(e));
        haptic.error();
        play('error');
      },
    );
  };
  return (
    <PersonRow who={who} line={problem ?? (now === 'OUTGOING' ? `Waiting for ${first(who.name)} to say yes.` : now === 'BUDDIES' ? 'Sitting at your fire.' : line)}>
      {now === 'OUTGOING' || now === 'BUDDIES' ? (
        <Animated.View entering={wild(ZoomIn)} style={styles.done}>
          {burst > 0 && !reduce && <Burst key={burst} at={{ x: 32, y: 17 }} heat={1} kind="star" tone={color.correct} worth={0} />}
          <View style={styles.tick}>
            <Glyph name="check" size={20} strokeWidth={4.4} color={color.white} />
          </View>
        </Animated.View>
      ) : (
        <>
          {onPass && (
            <Tap accessibilityRole="button" accessibilityLabel={`Don't suggest ${who.name}`} hitSlop={4} onPress={onPass} style={styles.pass}>
              <Glyph name="close" size={17} color={color.textMuted} />
            </Tap>
          )}
          <Pill label={now === 'INCOMING' ? 'Yes!' : 'Add'} says={now === 'INCOMING' ? `Say yes to ${who.name}` : `Add ${who.name}`} onPress={add} />
        </>
      )}
    </PersonRow>
  );
}

export const Heading = ({ children, more, onMore }: { children: string; more?: string; onMore?: () => void }) => (
  <View style={styles.heading}>
    <Txt size={25} weight="display" leading={1.15} accessibilityRole="header" style={styles.flex}>
      {children}
    </Txt>
    {more && (
      <Tap
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => {
          onMore?.();
        }}
        style={styles.more}
      >
        <Txt size={15} weight="heavy" color={color.brandDeep}>
          {more}
        </Txt>
        <Glyph name="chevron" size={16} color={color.brandDeep} />
      </Tap>
    )}
  </View>
);

/** Why it didn't work, where it was pressed. */
export const Problem = ({ children }: { children: string | null }) =>
  children ? (
    <Txt size={14.5} weight="bold" center color={color.wrongInk} accessibilityLiveRegion="assertive">
      {children}
    </Txt>
  ) : null;

/** Two or three views of one page. */
export function Switch<K extends string>({ options, value, onChange, tone = color.brand }: { options: { id: K; label: string }[]; value: K; onChange: (id: K) => void; tone?: string }) {
  return (
    <View style={styles.switch} accessibilityRole="tablist">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <Tap
            key={o.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            feel="select"
            sound={on ? null : 'tab'}
            onPress={() => {
              if (on) return;
              onChange(o.id);
            }}
            style={[styles.option, on && styles.chosen]}
          >
            <Txt size={16} weight="heavy" color={on ? tone : color.textSecondary} maxFontSizeMultiplier={1.15}>
              {o.label}
            </Txt>
          </Tap>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  react: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, minWidth: 44 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 64 },
  who: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  pressed: { opacity: 0.65 },
  wide: { flex: 1, justifyContent: 'center' },
  burst: { position: 'absolute', left: '50%', top: '50%', transform: [{ scale: 0.42 }] },
  done: { width: 64, alignItems: 'center' },
  tick: { width: 34, height: 34, borderRadius: 17, backgroundColor: color.correct, alignItems: 'center', justifyContent: 'center' },
  pass: { width: 32, height: 44, alignItems: 'center', justifyContent: 'center' },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  more: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 36 },
  switch: { flexDirection: 'row', borderRadius: 20, backgroundColor: color.section, padding: 5 },
  option: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
  chosen: { backgroundColor: color.white, ...shadow(color.ink, 0.1, 8, 3) },
});
