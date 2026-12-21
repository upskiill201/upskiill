/** Small pieces the friends and community pages share. */
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { Pill } from '~/components/Pill';
import { Popper } from '~/components/prize/Social';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { first, useFriendActions, useToggle, useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Person, Relation } from '~/shared/network-types';
import { color } from '~/theme/tokens';

export const openLearner = (id: string) => {
  haptic.tap();
  play('next');
  router.push({ pathname: '/u/[id]', params: { id } });
};

/** A cheer or a like: just the drawing, which jumps when it lights. */
export function Clap({ kind, on, count, send, about }: { kind: 'cheer' | 'like'; on: boolean; count: number; send: (next: boolean) => Promise<unknown>; /** What it's for, read aloud. */ about: string }) {
  const reduce = useReducedMotion();
  const t = useToggle(on, count, send);
  const jump = useSharedValue(0);
  const pop = useAnimatedStyle(() => ({ transform: [{ translateY: -7 * jump.get() }, { scale: 1 + 0.35 * jump.get() }, { rotate: `${-12 * jump.get()}deg` }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: t.on }}
      accessibilityLabel={`${kind === 'cheer' ? 'Cheer' : 'Like'} ${about}. ${t.count}`}
      hitSlop={6}
      onPress={() => {
        if (!t.on) {
          haptic.success();
          play(kind);
          if (!reduce) jump.set(withSequence(withTiming(1, { duration: 120 }), withSpring(0, { damping: 6, stiffness: 220 })));
        } else haptic.tap();
        t.toggle();
      }}
      style={styles.react}
    >
      <Animated.View style={pop}>{kind === 'cheer' ? <Popper on={t.on} size={30} /> : <Glyph name="heart" size={25} color={t.on ? color.wrong : color.borderStrong} />}</Animated.View>
      <Txt size={15} weight="heavy" color={t.on ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
        {t.count > 0 ? t.count : kind === 'cheer' ? 'Cheer' : 'Like'}
      </Txt>
    </Pressable>
  );
}

/** Someone, and what there is to do about them. */
export function PersonRow({ who, line, size = 54, badge, children }: { who: Person; line?: string | null; size?: number; badge?: ReactNode; children?: ReactNode }) {
  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${who.name}. ${line ?? ''} See their profile.`} onPress={() => openLearner(who.id)} style={({ pressed }) => [styles.who, pressed && styles.pressed]}>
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
      </Pressable>
      {children}
    </View>
  );
}

/** Someone who could be a friend, with the button that asks them. */
export function AskRow({ who, line, courseId, status = 'NONE' }: { who: Person; line: string; courseId?: string; status?: Relation['status'] }) {
  const { ask } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [now, setNow] = useState(status);
  return (
    <PersonRow who={who} line={problem ?? (now === 'OUTGOING' ? `Waiting for ${first(who.name)} to say yes.` : now === 'BUDDIES' ? 'Sitting at your fire.' : line)}>
      {now === 'OUTGOING' || now === 'BUDDIES' ? (
        <View style={styles.done}>
          <Glyph name="check" size={22} strokeWidth={4} color={color.correct} />
        </View>
      ) : (
        <Pill
          label="Add"
          says={`Add ${who.name}`}
          busy={busy !== null}
          onPress={() =>
            void run('ask', async () => {
              setNow((await ask(who.id, courseId)).status);
              haptic.success();
              play('friend');
            })
          }
        />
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
      <Pressable
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => {
          haptic.tap();
          onMore?.();
        }}
        style={styles.more}
      >
        <Txt size={15} weight="heavy" color={color.brandDeep}>
          {more}
        </Txt>
        <Glyph name="chevron" size={16} color={color.brandDeep} />
      </Pressable>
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
          <Pressable
            key={o.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => {
              if (on) return;
              haptic.select();
              play('tab');
              onChange(o.id);
            }}
            style={[styles.option, on && styles.chosen]}
          >
            <Txt size={16} weight="heavy" color={on ? tone : color.textSecondary} maxFontSizeMultiplier={1.15}>
              {o.label}
            </Txt>
          </Pressable>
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
  done: { width: 64, alignItems: 'center' },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  more: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 36 },
  switch: { flexDirection: 'row', borderRadius: 20, backgroundColor: color.section, padding: 5 },
  option: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
  chosen: { backgroundColor: color.white, shadowColor: color.ink, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
});
