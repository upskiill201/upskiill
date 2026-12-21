/** Another learner: who they are, how it's going, what you share, and what they've been up to. */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getLeagueMeta } from '@/lib/leagues';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { CourseCover } from '~/components/CourseCover';
import { Face } from '~/components/Face';
import { Heading, Problem } from '~/components/friends/Bits';
import { DuelPick } from '~/components/friends/BuddySheet';
import { ActivityCard } from '~/components/friends/Cards';
import { SafetySheet, type About } from '~/components/friends/SafetySheet';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { Trophy } from '~/components/prize/Trophy';
import { page, Scene } from '~/components/Scene';
import { Sheet } from '~/components/Sheet';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { countOf } from '~/lib/community';
import { daysWord } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { first, useFriendActions, useHidden, useLearner, useTimeline, useTry } from '~/lib/network';
import { sinceLine } from '~/lib/profile';
import { useWornBy } from '~/lib/shop';
import { play } from '~/lib/sounds';
import type { Learner, Person, Relation } from '~/shared/network-types';
import { color, mix } from '~/theme/tokens';

export default function LearnerPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const learner = useLearner(id);
  const timeline = useTimeline(id);
  const hidden = useHidden();
  const worn = useWornBy([id])[id] ?? {};
  const [about, setAbout] = useState<About | null>(null);
  const [dueling, setDueling] = useState(false);
  const p = learner.data;
  const who: Person = { id, name: p?.fullName ?? p?.username ?? 'Learner', avatar: p?.avatarUrl ?? null };
  const name = first(who.name);
  const blocked = hidden.has(id);

  return (
    <View style={page.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Scene height={236} backdrop={worn.BACKGROUND}>
          <View style={styles.portrait}>{p && <Face userId={id} url={p.avatarUrl} size={128} frame={worn.FRAME} turning />}</View>
          {p && !p.isMe && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="More"
              onPress={() => {
                haptic.tap();
                setAbout({ target: 'USER', id, thing: name, who });
              }}
              style={[styles.more, { top: insets.top + 6 }]}
            >
              <Glyph name="more" size={22} />
            </Pressable>
          )}
        </Scene>
        <View style={page.body}>
          {!p ? (
            learner.error ? (
              <LoadFailed line="I couldn't find this learner. Try again?" busy={learner.isValidating} onRetry={() => void learner.mutate()} />
            ) : (
              <View style={styles.bones} accessible accessibilityLabel="Loading their profile">
                <Skeleton height={34} width="60%" radius={12} />
                <Skeleton height={56} radius={20} />
                <Skeleton height={130} radius={26} />
              </View>
            )
          ) : blocked ? (
            <Blocked who={who} />
          ) : (
            <>
              <View style={styles.who}>
                <Txt size={31} weight="display" center leading={1.1} accessibilityRole="header">
                  {who.name}
                </Txt>
                <Txt size={15} weight="bold" center color={color.textSecondary}>
                  {p.username ? `@${p.username}  ·  ` : ''}
                  {sinceLine(p.joinedAt)}
                </Txt>
                {p.bio ? (
                  <Txt weight="bold" center leading={1.4} color={color.inkSoft} style={styles.bio}>
                    {p.bio}
                  </Txt>
                ) : null}
              </View>
              {!p.isMe && <Connect learner={p} relation={timeline.data?.relation} name={name} onDuel={() => setDueling(true)} />}
              <View style={styles.stats}>
                <Stat icon={<Art name={p.stats.streakDays > 0 ? 'flame' : 'pace5'} size={56} />} value={p.stats.streakDays} label={p.stats.streakDays === 1 ? 'day' : 'days'} />
                <Stat icon={<Trophy tier={p.stats.leagueTier} size={56} />} value={getLeagueMeta(p.stats.leagueTier).name.replace(/ League$/, '')} label="League" />
                <Stat icon={<Art name="badge" size={56} />} value={p.stats.achievementsUnlocked} label={p.stats.achievementsUnlocked === 1 ? 'Award' : 'Awards'} />
                <Stat icon={<Art name="xp" size={56} />} value={p.stats.xp} label="XP" />
              </View>
              {(timeline.data?.helped ?? 0) > 0 && (
                <View style={styles.helped}>
                  <Art name="lifebuoy" size={54} />
                  <Txt size={18} weight="display" leading={1.2} style={styles.flex}>
                    {name} has unstuck {countOf(timeline.data!.helped!, 'person', 'people')}.
                  </Txt>
                </View>
              )}
              {p.sharedCourses.length > 0 && (
                <View style={styles.list}>
                  <Heading>{p.isMe ? 'Your courses' : 'You both learn'}</Heading>
                  {p.sharedCourses.map((c) => (
                    <View key={c.id} style={styles.course}>
                      <CourseCover course={{ title: c.title, category: null }} url={c.thumbnailUrl} width={70} height={56} radius={16} />
                      <View style={[styles.flex, styles.tight]}>
                        <Txt size={16} weight="heavy" numberOfLines={1} leading={1.25}>
                          {c.title}
                        </Txt>
                        <Bar value={c.progress / 100} tone={color.green} height={18} label={`${Math.round(c.progress)}% done`} />
                      </View>
                    </View>
                  ))}
                </View>
              )}
              <View>
                <Heading>{p.isMe ? 'What friends see' : 'Lately'}</Heading>
                {timeline.data ? (
                  timeline.data.items.length ? (
                    timeline.data.items.map((a) => <ActivityCard key={a.id} card={a} bare onMore={(x) => setAbout({ target: 'ACTIVITY', id: x.id, thing: 'this card', who })} />)
                  ) : (
                    <TeySays pose="thinking" lineKey="none" line={p.isMe ? 'Finish a lesson, and it shows up here for your friends.' : `Nothing from ${name} yet. Maybe a little company would help.`} />
                  )
                ) : timeline.error ? (
                  <LoadFailed line="I couldn't load this part. Try again?" busy={timeline.isValidating} onRetry={() => void timeline.mutate()} />
                ) : (
                  <Skeleton height={150} radius={26} />
                )}
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <BackButton />
      <SafetySheet about={about} onClose={() => setAbout(null)} onGone={() => (router.canGoBack() ? router.back() : router.replace('/friends'))} />
      <Sheet open={dueling} onClose={() => setDueling(false)} label={`Duel ${name}`}>
        {dueling && <DuelPick who={who} onClose={() => setDueling(false)} />}
      </Sheet>
    </View>
  );
}

function Connect({ learner: p, relation, name, onDuel }: { learner: Learner; relation: Relation | undefined; name: string; onDuel: () => void }) {
  const { ask, remove, follow } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [ending, setEnding] = useState(false);
  if (!relation) return <Skeleton height={56} radius={20} />;
  const s = relation.status;
  const asking = () =>
    void run('ask', async () => {
      await ask(p.id, p.sharedCourses[0]?.id);
      haptic.success();
      play('friend');
    });
  return (
    <View style={styles.list}>
      {s === 'BUDDIES' ? (
        <>
          {relation.streakTogether > 0 && (
            <View style={styles.together}>
              <Art name="flame" size={38} />
              <Txt size={19} weight="display" leading={1.15}>
                {daysWord(relation.streakTogether)} in a row together
              </Txt>
            </View>
          )}
          <Button label={`Duel ${name}`} tone={color.purple} onPress={onDuel} />
        </>
      ) : s === 'INCOMING' ? (
        <Button label={`Say yes to ${name}`} busy={busy === 'ask'} onPress={asking} />
      ) : s === 'OUTGOING' ? (
        <Button kind="quiet" label="Asked. Take it back?" busy={busy === 'remove'} onPress={() => void run('remove', () => remove(p.id))} />
      ) : (
        <Button label="Add friend" busy={busy === 'ask'} onPress={asking} />
      )}
      <View style={styles.small}>
        <Small label={p.isFollowing ? 'Following' : p.followsYou ? 'Follow back' : 'Follow'} on={p.isFollowing} disabled={busy !== null} onPress={() => void run('follow', () => follow(p.id, !p.isFollowing))} />
        {s === 'BUDDIES' && <Small label="Remove friend" disabled={busy !== null} onPress={() => setEnding(true)} />}
      </View>
      <Txt size={14} weight="bold" center color={color.textSecondary}>
        {countOf(p.followersCount, 'follower')}
        {p.followsYou ? ', and you are one they follow' : ''}
      </Txt>
      <Problem>{problem}</Problem>
      <Sheet open={ending} onClose={() => setEnding(false)} label={`Remove ${name}`}>
        <View style={styles.list}>
          <Txt size={26} weight="display" center leading={1.12}>
            Remove {name}?
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            {relation.streakTogether > 0 ? `Your ${daysWord(relation.streakTogether)} together will end.` : 'They leave your fire. They are not told.'}
          </Txt>
          <Button
            tone={color.wrong}
            label="Remove"
            busy={busy === 'remove'}
            onPress={() => {
              void run('remove', () => remove(p.id)).then(() => setEnding(false));
            }}
          />
          <Button kind="quiet" label="Keep them" onPress={() => setEnding(false)} />
        </View>
      </Sheet>
    </View>
  );
}

function Blocked({ who }: { who: Person }) {
  const { unblock } = useFriendActions();
  const { busy, problem, run } = useTry();
  return (
    <>
      <Txt size={28} weight="display" center leading={1.12}>
        You blocked {first(who.name)}
      </Txt>
      <Txt weight="bold" center color={color.textSecondary}>
        You don&apos;t see what they post, and they can&apos;t add you.
      </Txt>
      <Button kind="quiet" label="Unblock" busy={busy !== null} onPress={() => void run('un', () => unblock(who.id))} />
      <Problem>{problem}</Problem>
    </>
  );
}

const Small = ({ label, on, disabled, onPress }: { label: string; on?: boolean; disabled?: boolean; onPress: () => void }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={{ selected: on }}
    disabled={disabled}
    hitSlop={6}
    onPress={() => {
      haptic.tap();
      onPress();
    }}
    style={[styles.textButton, disabled && styles.faint]}
  >
    {on && <Glyph name="check" size={16} strokeWidth={4} color={color.correct} />}
    <Txt size={15.5} weight="heavy" color={on ? color.correctInk : color.brandDeep}>
      {label}
    </Txt>
  </Pressable>
);

const Stat = ({ icon, value, label }: { icon: React.ReactNode; value: number | string; label: string }) => (
  <View style={styles.stat} accessible accessibilityLabel={`${value} ${label}`}>
    {icon}
    <Txt size={typeof value === 'string' || value > 99_999 ? 16 : 21} weight="display" center leading={1.25} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
      {value.toLocaleString()}
    </Txt>
    <Txt size={13} weight="bold" center color={color.textSecondary} maxFontSizeMultiplier={1.1}>
      {label}
    </Txt>
  </View>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tight: { gap: 7 },
  portrait: { marginBottom: 28 },
  more: { position: 'absolute', right: 12, width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  bones: { gap: 16, alignItems: 'center' },
  who: { gap: 2 },
  bio: { marginTop: 6 },
  stats: { flexDirection: 'row', gap: 4 },
  stat: { flex: 1, alignItems: 'center' },
  helped: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 24, backgroundColor: mix(color.green, 14, color.white), paddingHorizontal: 16, paddingVertical: 12 },
  list: { gap: 11 },
  course: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  together: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  small: { flexDirection: 'row', justifyContent: 'center', gap: 28 },
  textButton: { minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 5 },
  faint: { opacity: 0.5 },
});
