/** A duel: the same questions for both, one at a time, then whose score stood. */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { SlideInRight, useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Chunky, Title } from '~/components/celebrate/Glory';
import { Impact } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Face } from '~/components/Face';
import { Problem } from '~/components/friends/Bits';
import { DuelPick } from '~/components/friends/BuddySheet';
import { Choice, type Mark } from '~/components/lesson/Choice';
import { LoadFailed } from '~/components/LoadFailed';
import { CodeBlock, InlineText } from '~/components/RichText';
import { Sheet } from '~/components/Sheet';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { answerDuel, duelEnd, first, useDuel, useFriendActions, useTry } from '~/lib/network';
import { useMusic } from '~/lib/music';
import { useMe } from '~/lib/queries';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import type { Duel, DuelQuestion, Person } from '~/shared/network-types';
import { wild } from '~/theme/motion';
import { color } from '~/theme/tokens';

export default function DuelPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate } = useDuel(id);
  const { refresh } = useFriendActions();
  const [view, setView] = useState<'front' | 'play' | 'answers'>('front');
  if (!data)
    return (
      <View style={[styles.page, styles.wait, { paddingTop: insets.top + 70 }]}>
        {error ? (
          <LoadFailed line="I couldn't find that duel. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
        ) : (
          <View style={styles.list} accessible accessibilityLabel="Opening the duel">
            <Skeleton height={130} radius={30} />
            <Skeleton height={62} radius={20} />
            <Skeleton height={62} radius={20} />
          </View>
        )}
        <BackButton close />
      </View>
    );
  if (!data.myTurn) return view === 'answers' ? <Answers duel={data} onClose={() => setView('front')} /> : <Result duel={data} onAnswers={() => setView('answers')} />;
  if (view !== 'play') return <Ready duel={data} onStart={() => setView('play')} />;
  return (
    <Play
      duel={data}
      onDone={async (answers) => {
        const after = await answerDuel(id, answers);
        setView('front');
        await mutate(after, { revalidate: false });
        refresh();
      }}
    />
  );
}

function Side({ who, score, won, order }: { who: Person; /** Left out before the duel. */ score?: number | null; won: boolean; order: number }) {
  const reduce = useReducedMotion();
  return (
    <Animated.View entering={reduce ? undefined : wild(ZoomIn.delay(120 + order * 160))} style={styles.side}>
      <View style={[styles.frame, won && styles.gold]}>
        <Face userId={who.id} url={who.avatar} size={104} />
      </View>
      <Txt size={18} weight="heavy" center color={color.white} numberOfLines={1}>
        {who.name}
      </Txt>
      {score === null ? (
        <Txt size={58} weight="display" center leading={1.2} color={color.onColorSoft} accessibilityLabel="Not played yet">
          ?
        </Txt>
      ) : (
        score !== undefined && <Chunky size={64}>{String(score)}</Chunky>
      )}
    </Animated.View>
  );
}

/** Both of them, and the score under each. */
function Versus({ duel: d, scored }: { duel: Duel; scored: boolean }) {
  const { data: me } = useMe();
  const end = duelEnd(d);
  return (
    <View style={styles.versus}>
      <Side who={{ id: me?.id ?? 'me', name: 'You', avatar: me?.avatarUrl ?? null }} score={scored ? d.myScore : undefined} won={end === 'won'} order={0} />
      <View style={styles.swords}>
        <Art name="duel" size={64} />
      </View>
      <Side who={{ ...d.opponent, name: first(d.opponent.name) }} score={scored ? d.theirScore : undefined} won={end === 'lost'} order={1} />
    </View>
  );
}

const Lesson = ({ children }: { children: string }) => (
  <Txt size={17} weight="bold" center color={color.onColorSoft}>
    {children}
  </Txt>
);

function Ready({ duel: d, onStart }: { duel: Duel; onStart: () => void }) {
  useMusic('duel');
  useEffect(() => play('duelStart'), []);
  return (
    <Stage
      tone={color.purple}
      says={{ line: `The same ${d.total} questions for you both. Take your time!`, act: 'point' }}
      footer={
        <View>
          <Button kind="inverted" tone={color.purple} label="Start" onPress={onStart} />
          <Button kind="plain" label="Later" onPress={() => router.back()} />
        </View>
      }
    >
      <Versus duel={d} scored={false} />
      <View>
        <Title tone={color.purple}>{`You and ${first(d.opponent.name)}`}</Title>
        <Lesson>{d.lessonTitle}</Lesson>
      </View>
    </Stage>
  );
}

function Play({ duel: d, onDone }: { duel: Duel; onDone: (answers: Record<string, string>) => Promise<void> }) {
  useMusic('duel');
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const { busy, problem, run } = useTry();
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [leaving, setLeaving] = useState(false);
  const q = d.questions[at];
  const picked = answers[q.id];
  const last = at === d.questions.length - 1;
  const next = () => {
    if (last) return void run('send', () => onDone(answers));
    play('next');
    setAt(at + 1);
  };
  return (
    <View style={[styles.page, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 14 }]}>
      <View style={styles.progress}>
        <Bar value={(at + (picked ? 1 : 0)) / d.questions.length} tone={color.purple} label={`Question ${at + 1} of ${d.questions.length}`} />
      </View>
      <Animated.View key={q.id} entering={reduce || at === 0 ? undefined : SlideInRight.duration(220)} style={styles.flex}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.question}>
          <Prompt q={q} />
          <View style={styles.options} accessibilityRole="radiogroup">
            {q.options.map((o) => (
              <Choice key={o.id} text={o.text} mark={picked === o.id ? 'picked' : 'idle'} disabled={busy !== null} onPress={() => setAnswers({ ...answers, [q.id]: o.id })} />
            ))}
          </View>
        </ScrollView>
      </Animated.View>
      <View style={styles.foot}>
        <Problem>{problem}</Problem>
        <Button tone={color.purple} label={last ? 'Lock it in' : 'Next'} disabled={!picked} busy={busy !== null} onPress={next} />
      </View>
      <BackButton close onPress={() => setLeaving(true)} />
      <Sheet open={leaving} onClose={() => setLeaving(false)} label="Leave the duel?">
        <View style={styles.list}>
          <Txt size={26} weight="display" center leading={1.12} accessibilityRole="header">
            Leave the duel?
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            These answers aren&apos;t kept. You can start again from Friends.
          </Txt>
          <Button label="Keep playing" onPress={() => setLeaving(false)} />
          <Button
            kind="quiet"
            tone={color.wrongInk}
            label="Leave"
            onPress={() => {
              setLeaving(false);
              router.back();
            }}
          />
        </View>
      </Sheet>
    </View>
  );
}

const Prompt = ({ q }: { q: DuelQuestion }) => (
  <>
    <InlineText text={q.prompt} size={21} weight="heavy" />
    {q.message && (
      <View style={styles.message}>
        <InlineText text={q.message} size={16} />
      </View>
    )}
    {q.code && <CodeBlock code={q.code} />}
  </>
);

const LOOK = {
  won: { tone: color.amber, act: 'yes', sound: 'duelWin' },
  tied: { tone: color.purple, act: 'yes', sound: 'duelTie' },
  lost: { tone: color.indigo, act: 'nice', sound: 'duelLose' },
  waiting: { tone: color.purple, act: 'scheme', sound: 'sent' },
  over: { tone: color.textSecondary, act: 'sleep', sound: 'weekDone' },
} as const;

/** Results already cheered, so coming back from the answers stays quiet. */
const told = new Set<string>();

function Result({ duel: d, onAnswers }: { duel: Duel; onAnswers: () => void }) {
  const end = duelEnd(d);
  const name = first(d.opponent.name);
  const { tone, act, sound } = LOOK[end];
  useMusic(end === 'over' ? null : 'glow');
  const [spoken] = useState(() => say.duel(end, name));
  const [again, setAgain] = useState(false);
  const title = { won: 'You won!', lost: `${name} won this one`, tied: "It's a tie!", waiting: 'Your score is in!', over: 'Time ran out' }[end];
  useEffect(() => {
    if (told.has(`${d.id}:${end}`)) return;
    told.add(`${d.id}:${end}`);
    play(sound);
    haptic[end === 'won' ? 'success' : 'tap']();
  }, [d.id, end, sound]);
  return (
    <View style={styles.page}>
      <Stage
        tone={tone}
        says={{ line: spoken, act }}
        footer={
          end === 'waiting' ? (
            <Button kind="inverted" tone={tone} label="Done" onPress={() => router.back()} />
          ) : (
            <View>
              <Button kind="inverted" tone={tone} label="Play again" onPress={() => setAgain(true)} />
              {end === 'over' ? <Button kind="plain" label="Close" onPress={() => router.back()} /> : <Button kind="plain" label="See the answers" onPress={onAnswers} />}
            </View>
          )
        }
      >
        {end === 'won' && <Impact at={0.36} big />}
        {end === 'won' && <Confetti pieces={44} top={0.3} />}
        <Versus duel={d} scored={end !== 'over'} />
        <View>
          <Title tone={tone}>{title}</Title>
          <Lesson>{d.lessonTitle}</Lesson>
        </View>
      </Stage>
      {end !== 'waiting' && <BackButton close tone={color.chip} />}
      <Sheet open={again} onClose={() => setAgain(false)} label={`Duel ${name}`}>
        {again && <DuelPick who={d.opponent} onClose={() => setAgain(false)} />}
      </Sheet>
    </View>
  );
}

/** Every question, what each of you said, and why. */
function Answers({ duel: d, onClose }: { duel: Duel; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const name = first(d.opponent.name);
  return (
    <View style={styles.page}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.answers, { paddingTop: insets.top + 10, paddingBottom: insets.bottom + 30 }]}>
        <Txt size={26} weight="display" center leading={1.5} accessibilityRole="header">
          The answers
        </Txt>
        {d.questions.every((q) => q.mine === q.correct) && <TeySays act="nice" lineKey="all" line="Every single one right. Show-off!" />}
        {d.questions.map((q, i) => (
          <View key={q.id} style={[styles.one, i > 0 && styles.line]}>
            <Prompt q={q} />
            <View style={styles.options}>
              {q.options.map((o) => {
                const mine = q.mine === o.id;
                const theirs = q.theirs === o.id;
                const mark: Mark = o.id === q.correct ? 'right' : mine ? 'wrong' : 'out';
                return (
                  <View key={o.id}>
                    <Choice text={o.text} mark={mark} disabled />
                    {(mine || theirs) && (
                      <Txt size={13.5} weight="heavy" color={color.textSecondary} style={styles.said}>
                        {mine && theirs ? `You and ${name}` : mine ? 'You' : name}
                      </Txt>
                    )}
                  </View>
                );
              })}
            </View>
            {q.explanation && <InlineText text={q.explanation} size={15.5} tone={color.inkSoft} />}
          </View>
        ))}
      </ScrollView>
      <BackButton onPress={onClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flex: 1, backgroundColor: color.white },
  wait: { paddingHorizontal: 20 },
  list: { gap: 12 },
  versus: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', marginBottom: 12 },
  side: { width: 124, alignItems: 'center', gap: 6 },
  frame: { borderRadius: 62, borderWidth: 5, borderColor: color.onColorSoft },
  gold: { borderColor: color.gold },
  swords: { marginTop: 26, marginHorizontal: -4, zIndex: 1 },
  progress: { minHeight: 32, justifyContent: 'center', paddingLeft: 68, paddingRight: 20 },
  question: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 20, gap: 14 },
  message: { borderRadius: 20, backgroundColor: color.section, padding: 16 },
  options: { gap: 10 },
  foot: { gap: 8, paddingHorizontal: 20, paddingTop: 8 },
  answers: { paddingHorizontal: 20, gap: 14 },
  one: { gap: 12, paddingVertical: 14 },
  line: { borderTopWidth: 1.5, borderTopColor: color.section, paddingTop: 24 },
  said: { marginTop: 3, marginLeft: 14 },
});
