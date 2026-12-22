/** Find someone to learn with: let Tey match you, bring a friend, or pick somebody you've seen. */
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeOut, LinearTransition, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Face } from '~/components/Face';
import { AskRow, Heading, PersonRow, Problem } from '~/components/friends/Bits';
import { Inviter } from '~/components/friends/Inviter';
import { campSky } from '~/components/friends/Campfire';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { page, Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { daysWord } from '~/lib/habits';
import { first, passedOver, passOver, shareInvite, useBuddies, useCohort, useFriendActions, useHidden, useSuggestions, useTry } from '~/lib/network';
import { useChosenCourse, useMe } from '~/lib/queries';
import { play } from '~/lib/sounds';
import type { Match } from '~/shared/network-types';
import { calm, lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

export default function People() {
  const { data: me } = useMe();
  const { enrollment } = useChosenCourse();
  const { data: b } = useBuddies();
  const some = useSuggestions();
  const { data: cohort } = useCohort();
  const hidden = useHidden();
  const { match, remove } = useFriendActions();
  const { busy, problem, run } = useTry();
  const [found, setFound] = useState<Match | null>(null);

  const full = b !== undefined && b.buddies.length >= b.max;
  // Who they knew when the page opened: someone just added stays put, with their tick.
  const [known, setKnown] = useState<ReadonlySet<string> | null>(null);
  if (b && !known) setKnown(new Set([...b.buddies, ...b.incoming, ...b.outgoing].map((p) => p.id)));
  const [passed, setPassed] = useState(passedOver);
  const pass = (id: string) => {
    passOver(id);
    setPassed([id, ...passed]);
  };
  const out = (id: string) => hidden.has(id) || known?.has(id) || passed.includes(id);
  const asking = b?.outgoing.filter((p) => known?.has(p.id)) ?? [];
  const people = some.data?.people.filter((p) => !out(p.id));
  const shown = new Set(people?.map((p) => p.id));
  const others = cohort?.members.filter((m) => !m.isMe && !out(m.id) && !shown.has(m.id)).slice(0, 10) ?? [];

  return (
    <View style={page.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Scene height={196} time={campSky()}>
          <View style={styles.art}>
            <Art name="friends" size={148} />
          </View>
        </Scene>
        <View style={page.body}>
          <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
            Who&apos;s joining you?
          </Txt>
          {full ? (
            <TeySays act="nice" lineKey="full" line={`All ${b.max} seats are taken. What a fire!`} />
          ) : (
            <>
              <Button
                label="Find me a friend"
                busy={busy === 'match'}
                onPress={() =>
                  void run('match', async () => {
                    setFound(await match());
                    haptic.success();
                    play('friend');
                  })
                }
              />
              <Problem>{problem}</Problem>
            </>
          )}
          <Button kind="quiet" label="Invite someone I know" disabled={!me} onPress={() => me && shareInvite(me.id, enrollment?.courseId)} />

          <Inviter />

          {asking.length > 0 && (
            <View>
              <Heading>Asked</Heading>
              {asking.map((p) => (
                <PersonRow key={p.id} who={p} line="Hasn't answered yet">
                  <Pill quiet label="Undo" says={`Take back asking ${p.name}`} busy={busy === p.id} tone={color.textSecondary} onPress={() => void run(p.id, () => remove(p.id))} />
                </PersonRow>
              ))}
            </View>
          )}

          <View>
            <Heading>People like you</Heading>
            {!people && some.error ? (
              <LoadFailed line="I couldn't look around. Check your connection?" busy={some.isValidating} onRetry={() => void some.mutate()} />
            ) : !people ? (
              <View style={styles.bones} accessible accessibilityLabel="Looking for people">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} height={60} radius={20} />
                ))}
              </View>
            ) : people.length === 0 ? (
              <Txt weight="bold" color={color.textSecondary}>
                Nobody new right now. Invite someone you know, or look again tomorrow.
              </Txt>
            ) : (
              people.map((p) => (
                <Animated.View key={p.id} exiting={FadeOut.duration(140)} layout={calm(LinearTransition)}>
                  <AskRow who={p} courseId={p.courseId} line={p.streak > 1 ? `${p.reason}. ${daysWord(p.streak)} in a row.` : p.reason} onPass={() => pass(p.id)} />
                </Animated.View>
              ))
            )}
          </View>

          {others.length > 0 && (
            <View>
              <Heading>New this week, like you</Heading>
              {others.map((m) => (
                <AskRow key={m.id} who={m} line={m.learning ? `Learning ${m.learning}` : `${m.lessonsThisWeek} ${m.lessonsThisWeek === 1 ? 'lesson' : 'lessons'} this week`} onPass={() => pass(m.id)} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      <BackButton />
      <Modal visible={found !== null} animationType="fade" onRequestClose={() => setFound(null)} statusBarTranslucent>
        {found && (
          <Stage
            tone={color.purple}
            at={0.36}
            says={{ line: `Meet ${first(found.person.name)}. I have a good feeling about you two.`, act: 'hey', wait: 700 }}
            footer={<Button kind="inverted" tone={color.purple} label="Lovely" onPress={() => setFound(null)} />}
          >
            <OnPodium size={170} tone={color.purple}>
              <Animated.View entering={lively(ZoomIn)} style={styles.met}>
                <Face userId={found.person.id} url={found.person.avatar} size={160} turning />
              </Animated.View>
            </OnPodium>
            <Title tone={color.purple}>{found.relation.status === 'BUDDIES' ? `You and ${first(found.person.name)}!` : `We asked ${first(found.person.name)}!`}</Title>
            <View style={styles.why}>
              {found.reasons.map((r) => (
                <Txt key={r} size={17} weight="bold" center color={color.white}>
                  {r}
                </Txt>
              ))}
            </View>
          </Stage>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  art: { marginBottom: 22 },
  bones: { gap: 12, marginTop: 8 },
  met: { borderRadius: 90, borderWidth: 5, borderColor: color.white, backgroundColor: color.white },
  why: { gap: 2 },
});
