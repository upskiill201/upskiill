/** A friend, up close: how they're doing today, and the two things to do about it. */
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { Sheet } from '~/components/Sheet';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { buddyLine, first, startDuel, useDuelLessons, useFriendActions, useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Buddy, Person } from '~/shared/network-types';
import { color, tint } from '~/theme/tokens';
import { openLearner, Problem } from './Bits';

export function BuddySheet({ buddy, frame, onClose }: { buddy: Buddy | null; frame?: string | null; onClose: () => void }) {
  return (
    <Sheet open={buddy !== null} onClose={onClose} label={buddy?.name ?? 'Friend'}>
      {buddy && <Body key={buddy.id} buddy={buddy} frame={frame} onClose={onClose} />}
    </Sheet>
  );
}

function Body({ buddy: b, frame, onClose }: { buddy: Buddy; frame?: string | null; onClose: () => void }) {
  const { nudge } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [dueling, setDueling] = useState(false);
  if (dueling) return <DuelPick who={b} onClose={onClose} />;
  return (
    <View style={styles.box}>
      <View style={styles.top}>
        <Face userId={b.id} url={b.avatar} size={104} frame={frame} turning />
        {b.streakTogether > 0 && (
          <View style={styles.together} accessible accessibilityLabel={`${b.streakTogether} day streak together`}>
            <Art name="flame" size={40} />
            <Txt size={30} weight="display" leading={1.15} maxFontSizeMultiplier={1.1}>
              {b.streakTogether}
            </Txt>
          </View>
        )}
      </View>
      <View>
        <Txt size={28} weight="display" center leading={1.12} accessibilityRole="header">
          {b.name}
        </Txt>
        <Txt size={16} weight="bold" center color={color.inkSoft}>
          {buddyLine(b)}
        </Txt>
      </View>
      <Problem>{problem}</Problem>
      {b.canNudge ? (
        <Button
          tone={color.amber}
          label={`Nudge ${first(b.name)}`}
          busy={busy !== null}
          onPress={() =>
            void run('nudge', async () => {
              await nudge(b.id);
              haptic.success();
              play('nudge');
              onClose();
            })
          }
        />
      ) : null}
      <Button kind={b.canNudge ? 'quiet' : 'solid'} label="Challenge to a duel" onPress={() => setDueling(true)} />
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          onClose();
          openLearner(b.id);
        }}
        style={styles.link}
      >
        <Txt weight="heavy" color={color.brandDeep}>
          See their profile
        </Txt>
      </Pressable>
    </View>
  );
}

/** Which lesson to duel on: only ones both have finished. */
export function DuelPick({ who, onClose }: { who: Person; onClose: () => void }) {
  const { data, error, isValidating, mutate } = useDuelLessons(who.id);
  const { refresh } = useFriendActions();
  const { busy, problem, run } = useTry();
  const name = first(who.name);
  return (
    <View style={styles.box}>
      <View style={styles.duel}>
        <Art name="duel" size={76} />
        <View style={styles.flex}>
          <Txt size={25} weight="display" leading={1.12} accessibilityRole="header">
            Duel {name}
          </Txt>
          <Txt size={15} weight="bold" color={color.inkSoft}>
            Same questions for you both. Pick a lesson you&apos;ve both finished.
          </Txt>
        </View>
      </View>
      {!data && error ? (
        <LoadFailed line="I couldn't find your lessons. Try again?" busy={isValidating} onRetry={() => void mutate()} />
      ) : !data ? (
        <View style={styles.wait}>
          <ActivityIndicator size="large" color={color.brand} accessibilityLabel="Finding lessons you both finished" />
        </View>
      ) : data.lessons.length === 0 ? (
        <>
          <TeySays pose="thinking" lineKey="none" line={`You and ${name} haven't finished the same lesson yet. Once you have, you can duel on it.`} />
          <Button label="Got it" onPress={onClose} />
        </>
      ) : (
        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {data.lessons.map((l) => (
            <Pressable
              key={l.lessonId}
              accessibilityRole="button"
              accessibilityLabel={`${l.title}, from ${l.courseTitle}`}
              disabled={busy !== null}
              onPress={() =>
                void run(l.lessonId, async () => {
                  haptic.press();
                  const { id } = await startDuel(who.id, l.lessonId);
                  refresh();
                  onClose();
                  router.push({ pathname: '/duel/[id]', params: { id } });
                })
              }
              style={({ pressed }) => [styles.lesson, pressed && styles.pressed]}
            >
              <View style={styles.flex}>
                <Txt size={17} weight="heavy" leading={1.25} numberOfLines={2}>
                  {l.title}
                </Txt>
                <Txt size={13.5} weight="bold" numberOfLines={1} color={color.textSecondary}>
                  {l.courseTitle}
                </Txt>
              </View>
              {busy === l.lessonId ? <ActivityIndicator color={color.brand} /> : <Glyph name="chevron" size={18} color={color.brand} />}
            </Pressable>
          ))}
        </ScrollView>
      )}
      <Problem>{problem}</Problem>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  box: { gap: 14 },
  top: { alignItems: 'center', paddingTop: 10, paddingBottom: 6 },
  together: { position: 'absolute', top: 44, left: '62%', flexDirection: 'row', alignItems: 'center', borderRadius: 24, backgroundColor: tint(color.amber, 22), paddingLeft: 6, paddingRight: 14 },
  link: { minHeight: 46, alignItems: 'center', justifyContent: 'center' },
  duel: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  wait: { paddingVertical: 34 },
  list: { maxHeight: 330 },
  lesson: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 20, backgroundColor: color.band, paddingHorizontal: 18, paddingVertical: 10, marginBottom: 8 },
  pressed: { opacity: 0.65 },
});
