/** The squad's camp: one chest, filled by everyone's lessons, every week. */
import { router , useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Heading, PersonRow, Problem, Switch } from '~/components/friends/Bits';
import { campSky } from '~/components/friends/Campfire';
import { squadLeft } from '~/components/friends/SquadCard';
import { Choice } from '~/components/lesson/Choice';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { ChestArt } from '~/components/prize/Honors';
import { page, Scene } from '~/components/Scene';
import { Sheet } from '~/components/Sheet';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { inviteToSquad, shareSquad, squadCode, useBuddies, useFriendActions, useSquad, useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Squad } from '~/shared/network-types';
import { color } from '~/theme/tokens';

const GOALS = [
  { lessons: 10, label: 'Easy' },
  { lessons: 15, label: 'Steady' },
  { lessons: 30, label: 'Serious' },
  { lessons: 50, label: 'Wild' },
];

export default function SquadPage() {
  const { data, error, isValidating, mutate } = useSquad();
  const s = data?.squad;
  return (
    <KeyboardAvoidingView behavior="padding" enabled={Platform.OS === 'android'} style={page.root}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Scene height={214} time={campSky()}>
          <View style={styles.camp}>
            <Art name="tent" size={168} />
            {s && (
              <View style={styles.chest}>
                <ChestArt state={s.goalMet ? 'ready' : 'locked'} size={96} />
              </View>
            )}
          </View>
        </Scene>
        <View style={page.body}>
          {s ? (
            <Ours squad={s} />
          ) : data ? (
            <Start />
          ) : error ? (
            <LoadFailed line="I couldn't find your squad. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : (
            <View style={styles.list} accessible accessibilityLabel="Loading your squad">
              <Skeleton height={36} width="60%" radius={12} />
              <Skeleton height={24} radius={12} />
              <Skeleton height={60} radius={20} />
              <Skeleton height={60} radius={20} />
            </View>
          )}
        </View>
      </ScrollView>
      <BackButton />
    </KeyboardAvoidingView>
  );
}

function Ours({ squad: s }: { squad: Squad }) {
  const { data: b } = useBuddies();
  const { squad } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [asked, setAsked] = useState<ReadonlySet<string>>(new Set());
  const [leaving, setLeaving] = useState(false);
  const members = [...s.members].sort((x, y) => y.lessonsThisWeek - x.lessonsThisWeek);
  const most = Math.max(1, ...members.map((m) => m.lessonsThisWeek));
  const room = s.members.length < s.max;
  const inside = new Set(s.members.map((m) => m.id));
  const could = room ? (b?.buddies.filter((x) => !inside.has(x.id)) ?? []) : [];
  return (
    <>
      <View>
        <Txt size={32} weight="display" center leading={1.1} accessibilityRole="header">
          {s.name}
        </Txt>
        <Txt size={17} weight="heavy" center color={s.goalMet ? color.correctInk : color.inkSoft}>
          {squadLeft(s)}
        </Txt>
      </View>
      <Bar value={s.lessonsThisWeek / s.weeklyGoal} tone={color.gold} height={26} label={`${s.lessonsThisWeek} of ${s.weeklyGoal} lessons this week`} />
      <Txt size={14.5} weight="bold" center color={color.textSecondary}>
        It starts again on Monday.
      </Txt>
      {s.goalMet && <Button tone={color.amber} label="Go to the chest" onPress={() => router.navigate('/quests')} />}

      <View>
        {members.map((m) => (
          <PersonRow key={m.id} who={{ ...m, name: m.isMe ? 'You' : m.name }} line={m.live ? 'In a lesson right now' : m.learnedToday ? 'Learned today' : 'Not yet today'} badge={null}>
            <View style={styles.tally} accessible accessibilityLabel={`${m.lessonsThisWeek} lessons this week`}>
              <Txt size={20} weight="display" center leading={1.2} color={m.lessonsThisWeek > 0 ? color.ink : color.textMuted}>
                {m.lessonsThisWeek}
              </Txt>
              <Bar value={m.lessonsThisWeek / most} tone={color.green} height={9} />
            </View>
          </PersonRow>
        ))}
      </View>

      {room && <Button label="Bring someone in" onPress={() => shareSquad(s)} />}
      {could.length > 0 && (
        <View>
          <Heading>Ask a friend</Heading>
          {could.map((x) => (
            <PersonRow key={x.id} who={x} line={asked.has(x.id) ? 'Asked. They get a message.' : null}>
              <Pill
                quiet
                label={asked.has(x.id) ? 'Asked' : 'Ask'}
                says={`Ask ${x.name} to join`}
                busy={busy === x.id}
                disabled={asked.has(x.id)}
                onPress={() =>
                  void run(x.id, async () => {
                    await inviteToSquad(x.id);
                    setAsked((a) => new Set([...a, x.id]));
                    haptic.success();
                  })
                }
              />
            </PersonRow>
          ))}
        </View>
      )}
      <Problem>{problem}</Problem>
      <Button kind="plain" label="Leave this squad" onPress={() => setLeaving(true)} />
      <Sheet open={leaving} onClose={() => setLeaving(false)} label="Leave this squad">
        <View style={styles.list}>
          <Txt size={26} weight="display" center leading={1.12}>
            Leave {s.name}?
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            {s.members.length === 1 ? 'You are the last one, so the squad closes.' : 'They keep going without your lessons.'}
          </Txt>
          <Button tone={color.wrong} label="Leave" busy={busy === 'leave'} onPress={() => void run('leave', () => squad('leave')).then(() => setLeaving(false))} />
          <Button kind="quiet" label="Stay" onPress={() => setLeaving(false)} />
        </View>
      </Sheet>
    </>
  );
}

function Start() {
  // An invitation from a friend arrives with its code already in.
  const { code: invited } = useLocalSearchParams<{ code?: string }>();
  const { squad } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [way, setWay] = useState<'new' | 'join'>(invited ? 'join' : 'new');
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(15);
  const [code, setCode] = useState(invited ?? '');
  const go = (change: Parameters<typeof squad>[0]) =>
    void run('go', async () => {
      await squad(change);
      haptic.success();
      play('friend');
    });
  return (
    <>
      <View>
        <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
          Better as a squad
        </Txt>
        <Txt weight="bold" center color={color.inkSoft}>
          Up to six people. Everyone&apos;s lessons fill one chest, and you all open it.
        </Txt>
      </View>
      <Switch
        options={[
          { id: 'new', label: 'Start one' },
          { id: 'join', label: 'I have a code' },
        ]}
        value={way}
        onChange={setWay}
      />
      {way === 'new' ? (
        <>
          <Field label="Name your squad" value={name} onChangeText={setName} maxLength={40} autoCapitalize="words" />
          <Txt size={18} weight="display">
            Lessons a week, all together
          </Txt>
          <View style={styles.goals} accessibilityRole="radiogroup">
            {GOALS.map((g) => (
              <View key={g.lessons} style={styles.goal}>
                <Choice compact text={`${g.lessons}  ${g.label}`} mark={goal === g.lessons ? 'picked' : 'idle'} onPress={() => setGoal(g.lessons)} />
              </View>
            ))}
          </View>
          <Problem>{problem}</Problem>
          <Button label="Start the squad" disabled={name.trim().length < 2} busy={busy !== null} onPress={() => go({ create: { name: name.trim(), weeklyGoal: goal } })} />
        </>
      ) : (
        <>
          <Field label="Paste the link or the code" value={code} onChangeText={setCode} />
          <Problem>{problem}</Problem>
          <Button label="Join" disabled={squadCode(code).length < 4} busy={busy !== null} onPress={() => go({ join: squadCode(code) })} />
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  camp: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 24 },
  chest: { marginLeft: -22, marginBottom: -6 },
  tally: { width: 74 },
  goals: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  goal: { width: '48%', flexGrow: 1 },
});
