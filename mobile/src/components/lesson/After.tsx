/**
 * What the lesson changed, after the score and the streak: quests that moved,
 * places gained in the league, then awards won, then the people on the same topic. Nothing changed, nothing shown.
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition, useReducedMotion } from 'react-native-reanimated';
import { passedLine, type Climb } from '@/lib/leaderboard/leagueClimb';
import { getLeagueMeta } from '@/lib/leagues';
import { isClaimed, isDone, type DailyQuest } from '@/lib/quests/dailyQuests';
import { AwardsWon } from '~/components/awards/AwardsWon';
import { Button } from '~/components/Button';
import { OnPodium, TeyLine, Title, useSmall } from '~/components/celebrate/Glory';
import { hitMs, Impact, Quake, Slam } from '~/components/celebrate/Reveal';
import { LevelUp } from '~/components/celebrate/LevelUp';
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
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

export function After({ before, after, awards, level, room, onDone }: { before: Snapshot; after: Snapshot; /** Won, and not celebrated yet. */ awards: NewAward[]; /** The XP that took them to a new level. */ level?: { xp: number; gained: number } | null; /** Their topic's people, the first time. */ room?: CommunityUnlock | null; onDone: () => void }) {
  useMusic('glow');
  const climb = useMemo(() => climbOf(before, after), [before, after]);
  const [steps, setSteps] = useState(() => [level && 'level', movedQuests(before, after).length > 0 && 'quests', climb && 'climb', awards.length > 0 && 'awards', room && 'room'].filter(Boolean));
  const next = () => (steps.length > 1 ? setSteps(steps.slice(1)) : onDone());
  if (steps[0] === 'level') return level && <LevelUp {...level} onDone={next} />;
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
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    // The bars fill first; the fanfare's hit lands as the last one gets there.
    play(won ? 'quest' : 'stat', { wait: won ? 0.35 : 0.9 });
    const t = setTimeout(() => {
      setLanded(true);
      haptic[won ? 'success' : 'tap']();
    }, won ? 350 + hitMs('quest') : 900);
    return () => clearTimeout(t);
  }, [won]);
  const tone = won ? color.correctDark : color.brand;
  const [spoken] = useState(() => say.quests(quests.every(isDone)));
  // The top of the stage only has room for him on a taller phone.
  const { height } = useWindowDimensions();
  const roomy = height >= 720;
  const hero = Math.min(170, height * 0.185);
  const act = won ? 'floss' : 'point';
  return (
    <Stage
      tone={tone}
      at={0.3}
      says={roomy ? undefined : { line: spoken, act }}
      footer={
        <View>
          <Button kind="inverted" tone={tone} label={ready.length > 0 ? 'Open my chest' : 'Continue'} onPress={ready.length > 0 ? () => open(ready[0]) : onDone} />
          {ready.length > 0 && <Button kind="plain" label="Continue" onPress={onDone} />}
        </View>
      }
    >
      {won && landed && <Impact at={0.3} />}
      {won && landed && <Confetti pieces={50} top={0.3} />}
      {roomy && (
        <View style={styles.hero}>
          <TeyLine over line={spoken} />
          <OnPodium size={hero} tone={tone} still>
            <Tey act={act} size={hero} floating />
          </OnPodium>
        </View>
      )}
      <Title size={36} tone={tone}>
        {won ? 'Quest done!' : 'Your quests moved'}
      </Title>
      <Animated.View entering={lively(FadeInDown.delay(120))} style={styles.list}>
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
    // The board waits, the drum rolls, and they drop onto it on the beat.
    const name = climb.kind === 'joined' ? 'joinBoard' : 'rankUp';
    const wait = climb.kind === 'joined' ? 250 : 700;
    play(name, { wait: wait / 1000 });
    if (climb.kind !== 'joined') climb.passed.slice(0, 4).forEach((_, i) => play('climb', { wait: (wait + hitMs(name) + i * 110) / 1000, rate: 1 + i * 0.12 }));
    const t = setTimeout(() => {
      setSettled(true);
      play('slam');
      haptic.success();
      setTimeout(haptic.heavy, 110);
    }, wait + hitMs(name));
    return () => clearTimeout(t);
  }, [climb]);
  const old = (id: string, rank: number) => climb.previousRank[id] ?? rank + 100;
  const small = useSmall();
  const me = climb.rows.findIndex((r) => r.isMe);
  const joining = climb.kind === 'joined';
  const around = small ? climb.rows.filter((_, i) => Math.abs(i - me) <= 1) : climb.rows;
  // Someone new isn't on the board until they land on it.
  const rows = settled ? around : [...around].filter((r) => !(joining && r.isMe)).sort((a, b) => old(a.userId, a.rank) - old(b.userId, b.rank));
  const [spoken] = useState(() => say.climb(climb));
  const tone = leagueTone(climb.league);
  const league = getLeagueMeta(climb.league).name;
  const up = climb.fromRank === null ? 0 : climb.fromRank - climb.toRank;
  const title = climb.kind === 'joined' ? `You're on the board` : climb.toRank === 1 ? "You're number 1!" : climb.kind === 'zone' ? 'Promotion zone!' : `Up ${places(up)}!`;
  const line = passedLine(climb.passed) ?? (climb.inPromotion ? 'Stay here until the week ends to move up.' : climb.nextUp ? `${climb.nextUp.xpToPass} XP to pass ${climb.nextUp.name.split(' ')[0]}.` : `Number ${climb.toRank} in the ${league}.`);
  return (
    <Quake tone={tone} on={settled} big={joining || climb.toRank === 1}>
    <Stage tone={tone} at={0.36} says={{ line: spoken, act: 'yes', wait: joining ? 2100 : 1700 }} footer={<Button kind="inverted" tone={tone} label="Continue" onPress={onDone} />}>
      {settled && <Impact at={0.55} big={joining || climb.toRank === 1} />}
      {settled && <Confetti pieces={joining || climb.toRank === 1 ? 80 : 50} top={0.3} />}
      <View>
        <Title tone={tone}>{settled ? title : joining ? 'Making room…' : 'Moving up…'}</Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {settled ? line : ' '}
        </Txt>
      </View>
      <View style={styles.board}>
        {rows.map((r) => (
          <Animated.View key={r.userId} layout={reduce ? undefined : lively(LinearTransition)} style={r.isMe && styles.front}>
            <Dropped on={joining && r.isMe}>
              <Row
                glass
                row={settled ? r : { ...r, rank: climb.previousRank[r.userId] ?? r.rank, weeklyXp: r.isMe ? climb.myXpBefore : r.weeklyXp }}
                zone={null}
                showLeague={climb.shared}
              />
            </Dropped>
          </Animated.View>
        ))}
      </View>
    </Stage>
    </Quake>
  );
}

/** Thrown onto the board from in front of the screen. */
const Dropped = ({ on, children }: { on: boolean; children: ReactNode }) => (on ? <Slam from={2.4}>{children}</Slam> : children);

const styles = StyleSheet.create({
  hero: { alignItems: 'center' },
  list: { alignSelf: 'stretch' },
  board: { alignSelf: 'stretch', gap: 8, marginTop: 10 },
  front: { zIndex: 1 },
});
