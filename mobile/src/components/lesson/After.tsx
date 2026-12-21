/**
 * What the lesson changed, after the score and the streak: quests that moved,
 * places gained in the league, then awards won, then the people on the same topic. Nothing changed, nothing shown.
 */
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition, useReducedMotion } from 'react-native-reanimated';
import { passedLine, type Climb } from '@/lib/leaderboard/leagueClimb';
import { getLeagueMeta } from '@/lib/leagues';
import { isClaimed, isDone, type DailyQuest } from '@/lib/quests/dailyQuests';
import { AwardsWon } from '~/components/awards/AwardsWon';
import { Button } from '~/components/Button';
import { OnPodium, TeyLine, Title, useSmall } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Welcome } from '~/components/community/Welcome';
import { Confetti } from '~/components/Confetti';
import { Row } from '~/components/league/Row';
import { QuestRow } from '~/components/quests/QuestRow';
import { useChests } from '~/components/quests/useChests';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { climbOf, movedQuests, type Snapshot } from '~/lib/afterLesson';
import type { NewAward } from '~/lib/awards';
import { openQuestChest, places, useQuests } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { leagueTone } from '~/lib/league';
import { play } from '~/lib/sounds';
import { useMusic } from '~/lib/music';
import { say } from '~/lib/voice';
import type { CommunityUnlock } from '~/shared/community-types';
import { color } from '~/theme/tokens';

export function After({ before, after, awards, room, onDone }: { before: Snapshot; after: Snapshot; /** Won, and not celebrated yet. */ awards: NewAward[]; /** Their topic's people, the first time. */ room?: CommunityUnlock | null; onDone: () => void }) {
  useMusic('glow');
  const climb = useMemo(() => climbOf(before, after), [before, after]);
  const [steps, setSteps] = useState(() => [movedQuests(before, after).length > 0 && 'quests', climb && 'climb', awards.length > 0 && 'awards', room && 'room'].filter(Boolean));
  const next = () => (steps.length > 1 ? setSteps(steps.slice(1)) : onDone());
  if (steps[0] === 'quests') return <QuestsMoved before={before.quests ?? []} after={after.quests ?? []} onDone={next} />;
  if (steps[0] === 'climb') return climb && <Climbed climb={climb} onDone={next} />;
  if (steps[0] === 'room') return room && <Welcome room={room} onDone={next} />;
  return steps[0] === 'awards' && <AwardsWon unseen={awards} onDone={next} />;
}

function QuestsMoved({ before, after, onDone }: { before: DailyQuest[]; after: DailyQuest[]; onDone: () => void }) {
  const { data } = useQuests();
  const { openChest, chestModal } = useChests();
  // The live list knows which chests have been opened since.
  const quests = after.map((q) => data?.missions?.find((m) => m.id === q.id) ?? q);
  const ready = quests.filter((q) => isDone(q) && !isClaimed(q));
  const open = (q: DailyQuest) => openChest({ id: q.id, title: q.title, claim: () => openQuestChest(q.id) });
  const won = after.some((q) => isDone(q) && !before.some((b) => b.id === q.id && isDone(b)));
  useEffect(() => {
    const t = setTimeout(() => {
      play(won ? 'quest' : 'stat');
      haptic[won ? 'success' : 'tap']();
    }, 900);
    return () => clearTimeout(t);
  }, [won]);
  const tone = won ? color.correctDark : color.brand;
  const [spoken] = useState(() => say.quests(quests.every(isDone)));
  // The top of the stage only has room for him on a taller phone.
  const { height } = useWindowDimensions();
  const roomy = height >= 720;
  const hero = Math.min(170, height * 0.185);
  const pose = won ? 'cheering' : 'pointing';
  return (
    <Stage
      tone={tone}
      at={0.3}
      says={roomy ? undefined : { line: spoken, pose }}
      footer={
        <View>
          <Button kind="inverted" tone={tone} label={ready.length > 0 ? 'Open my chest' : 'Continue'} onPress={ready.length > 0 ? () => open(ready[0]) : onDone} />
          {ready.length > 0 && <Button kind="plain" label="Continue" onPress={onDone} />}
        </View>
      }
    >
      {won && <Confetti pieces={38} top={0.3} />}
      {roomy && (
        <View style={styles.hero}>
          <TeyLine over line={spoken} />
          <OnPodium size={hero} tone={tone} glow={color.white} still>
            <Tey pose={pose} size={hero} />
          </OnPodium>
        </View>
      )}
      <Title size={36} tone={tone}>
        {won ? 'Quest done!' : 'Your quests moved'}
      </Title>
      <Animated.View entering={FadeInDown.delay(120).springify().damping(14)} style={styles.list}>
        {quests.map((q, i) => (
          <QuestRow glass key={q.id} quest={q} from={before.find((b) => b.id === q.id)?.currentProgress} last={i === quests.length - 1} onOpen={() => open(q)} />
        ))}
      </Animated.View>
      {chestModal}
    </Stage>
  );
}

function Climbed({ climb, onDone }: { climb: Climb; onDone: () => void }) {
  const reduce = useReducedMotion();
  // Shown as they stood, then everyone glides to where they are now.
  const [settled, setSettled] = useState(reduce);
  useEffect(() => {
    const t = setTimeout(() => {
      setSettled(true);
      play('rankUp');
      haptic.success();
    }, 800);
    return () => clearTimeout(t);
  }, []);
  const old = (id: string, rank: number) => climb.previousRank[id] ?? rank + 100;
  const small = useSmall();
  const me = climb.rows.findIndex((r) => r.isMe);
  const around = small ? climb.rows.filter((_, i) => Math.abs(i - me) <= 1) : climb.rows;
  const rows = settled ? around : [...around].sort((a, b) => old(a.userId, a.rank) - old(b.userId, b.rank));
  const [spoken] = useState(() => say.climb(climb));
  const tone = leagueTone(climb.league);
  const league = getLeagueMeta(climb.league).name;
  const up = climb.fromRank === null ? 0 : climb.fromRank - climb.toRank;
  const title = climb.kind === 'joined' ? `You're on the board` : climb.toRank === 1 ? "You're number 1!" : climb.kind === 'zone' ? 'Promotion zone!' : `Up ${places(up)}!`;
  const line = passedLine(climb.passed) ?? (climb.inPromotion ? 'Stay here until the week ends to move up.' : climb.nextUp ? `${climb.nextUp.xpToPass} XP to pass ${climb.nextUp.name.split(' ')[0]}.` : `Number ${climb.toRank} in the ${league}.`);
  return (
    <Stage tone={tone} at={0.36} says={{ line: spoken, pose: 'cheering', wait: 1300 }} footer={<Button kind="inverted" tone={tone} label="Continue" onPress={onDone} />}>
      {settled && <Confetti pieces={38} top={0.3} />}
      <View>
        <Title tone={tone}>{title}</Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {line}
        </Txt>
      </View>
      <View style={styles.board}>
        {rows.map((r) => (
          <Animated.View key={r.userId} layout={reduce ? undefined : LinearTransition.springify().damping(15).stiffness(120)} style={r.isMe && styles.front}>
            <Row
              glass
              row={settled ? r : { ...r, rank: climb.previousRank[r.userId] ?? r.rank, weeklyXp: r.isMe ? climb.myXpBefore : r.weeklyXp }}
              zone={null}
              showLeague={climb.shared}
            />
          </Animated.View>
        ))}
      </View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center' },
  list: { alignSelf: 'stretch' },
  board: { alignSelf: 'stretch', gap: 8, marginTop: 10 },
  front: { zIndex: 1 },
});
