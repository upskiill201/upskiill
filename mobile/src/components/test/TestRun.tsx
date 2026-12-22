/**
 * Jumping ahead, and finding a level. The lesson's own questions with nothing
 * at stake: no hearts, no XP. A jump allows a few misses and stops once they're
 * spent; finding a level walks up the chapters and stops where it gets hard.
 */
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { gradeExercise, isResponseComplete, type ExerciseResponse } from '@/lib/lesson/blocks';
import { NO_HINTS } from '@/lib/lesson/hints';
import { Art, type ArtName } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Tap } from '~/components/Tap';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Glyph } from '~/components/Glyph';
import { ExerciseView } from '~/components/lesson/ExerciseView';
import { dealIn, dealOut } from '~/components/lesson/run/moves';
import { RunBar } from '~/components/lesson/run/RunBar';
import { VerdictPanel, type Verdict } from '~/components/lesson/run/Verdict';
import { Sheet } from '~/components/Sheet';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { useBack } from '~/lib/back';
import { haptic } from '~/lib/haptics';
import { warmEngines } from '~/lib/lesson';
import { moodForLesson } from '~/lib/lessonMood';
import { useMusic, useSong } from '~/lib/music';
import { loadLessonSounds, play, playCorrect, soundsLike } from '~/lib/sounds';
import { chaptersOf, landing, missesAllowed, START, step, type Outcome, type Test } from '~/lib/testOut';
import { say } from '~/lib/voice';
import { wild, lively } from '~/theme/motion';
import { color, tint } from '~/theme/tokens';

const TONE = color.indigo;
const BANNER_MS = 1900;

export interface TestRunProps {
  test: Test;
  /** The course's name. */
  course: string;
  /** Leaves with nothing changed. */
  onExit: () => void;
  /** Saves a result. Throwing offers another go. */
  onRecord: (o: Outcome) => Promise<void>;
  onContinue: (o: Outcome) => void;
  /** Instead of "Start Chapter 3". */
  continueLabel?: string;
}

export function TestRun({ test: given, course, onExit, onRecord, onContinue, continueLabel }: TestRunProps) {
  // Fixed on arrival, so a refresh can't change the questions halfway.
  const [test] = useState(given);
  const [started, setStarted] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  if (outcome) return <Result test={test} course={course} outcome={outcome} onRecord={onRecord} onContinue={onContinue} onExit={onExit} continueLabel={continueLabel} />;
  if (!started) return <Intro test={test} course={course} onExit={onExit} onStart={() => setStarted(true)} />;
  return <Questions test={test} onExit={onExit} onOver={setOutcome} />;
}

function Intro({ test, course, onStart, onExit }: { test: Test; course: string; onStart: () => void; onExit: () => void }) {
  useMusic('glow');
  const { height } = useWindowDimensions();
  const jump = test.mode === 'jump';
  const total = chaptersOf(test).reduce((n, c) => n + c.count, 0);
  const size = Math.round(Math.max(104, Math.min(190, height * 0.21)));
  useEffect(() => {
    play('gate');
    haptic.press();
    warmEngines([], chaptersOf(test).flatMap((c) => c.exercises));
  }, [test]);
  const facts: { art: ArtName; line: string }[] = jump
    ? [
        { art: 'question', line: `${total} questions on ${test.covers.length === 1 ? 'Chapter 1' : `Chapters 1 to ${test.covers.length}`}` },
        { art: 'target', line: `Up to ${missesAllowed(total, test.passMark)} can go wrong` },
        { art: 'books', line: 'Lessons you jump over stay open, with their XP still to earn' },
      ]
    : [
        { art: 'sprout', line: 'It starts easy and climbs, chapter by chapter' },
        { art: 'signpost', line: 'Where it gets hard is where you start' },
        { art: 'books', line: 'Everything before that stays open, with its XP still to earn' },
      ];
  return (
    <Stage tone={TONE} at={0.3} says={{ line: say.testStart(jump), act: 'scheme' }} footer={<Button kind="inverted" tone={TONE} label="Start the test" onPress={onStart} />}>
      <StatusBar style="light" />
      <Animated.View entering={wild(ZoomIn)}>
        <OnPodium size={size} tone={TONE} glow={color.white}>
          <Art name={jump ? 'rocket' : 'compass'} size={size} />
        </OnPodium>
      </Animated.View>
      <Title size={34} tone={TONE}>
        {jump ? `Jump to ${test.targetTitle}` : `Find your level in ${course}`}
      </Title>
      <View style={styles.facts}>
        {facts.map((f, i) => (
          <Animated.View key={f.line} entering={lively(FadeInDown.delay(220 + i * 90))} style={styles.fact}>
            <Art name={f.art} size={38} />
            <Txt size={16} weight="bold" leading={1.3} color={color.white} style={styles.flex}>
              {f.line}
            </Txt>
          </Animated.View>
        ))}
      </View>
      <BackButton close tone={color.chip} onPress={onExit} />
    </Stage>
  );
}

function Questions({ test, onOver, onExit }: { test: Test; onOver: (o: Outcome) => void; onExit: () => void }) {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const chapters = chaptersOf(test);
  const jump = test.mode === 'jump';
  const total = chapters.reduce((n, c) => n + c.count, 0);
  const [walk, setWalk] = useState(START);
  const [response, setResponse] = useState<ExerciseResponse | null>(null);
  const [answer, setAnswer] = useState<{ right: boolean; verdict: Verdict } | null>(null);
  const [run, setRun] = useState(0);
  const [banner, setBanner] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const shake = useSharedValue(0);
  const shaken = useAnimatedStyle(() => ({ transform: [{ translateX: shake.get() }] }));
  const [mood] = useState(() => moodForLesson(total, false));
  useMusic(null);
  useEffect(() => {
    loadLessonSounds();
    soundsLike('apply');
    return () => soundsLike('learn');
  }, []);
  const askToLeave = () => {
    setLeaving(true);
  };
  useBack(askToLeave);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setBanner(null), BANNER_MS);
    return () => clearTimeout(t);
  }, [banner]);

  const exercise = chapters[walk.chapter].exercises[walk.pos];
  const misses = jump ? missesAllowed(total, test.passMark) - (walk.asked - walk.right) - (answer && !answer.right ? 1 : 0) : 0;
  useSong(mood.song, { part: 'apply', run, tense: jump && misses === 0 });
  const stations = chapters.map((_, i) => chapters.slice(0, i + 1).reduce((n, c) => n + c.count, 0) / total);

  const check = (skipped: boolean) => {
    if (answer) return;
    // Looking at the solution is learning it, not knowing it.
    const shown = response?.kind === 'writeCode' && response.usedSolution;
    const right = !skipped && !shown && gradeExercise(exercise, response);
    const left = misses - 1;
    const note = !jump ? null : left > 0 ? `${left} more can go wrong.` : left === 0 ? 'That was the last one to spare.' : null;
    if (right) {
      setRun(run + 1);
      playCorrect(run + 1);
      haptic.success();
    } else {
      setRun(0);
      play(skipped ? 'skip' : 'wrong');
      haptic[skipped ? 'tap' : 'error']();
      if (!skipped && !reduce) shake.set(withSequence(withTiming(-8, { duration: 45 }), withTiming(7, { duration: 60 }), withTiming(-4, { duration: 60 }), withTiming(0, { duration: 70 })));
    }
    const body = exercise.explanation ?? null;
    setAnswer({ right, verdict: right ? { kind: 'right', title: run >= 2 ? 'You know this!' : 'Correct!', body } : skipped ? { kind: 'skip', title: "That's fine. Here's the answer.", body, note } : { kind: 'wrong', title: 'Not quite', body, note } });
  };

  const next = () => {
    if (!answer) return;
    const { walk: to, outcome, passedChapter } = step(test, walk, answer.right);
    if (outcome) return onOver(outcome);
    setWalk(to);
    setResponse(null);
    setAnswer(null);
    scroll.current?.scrollTo({ y: 0, animated: false });
    if (passedChapter) {
      setBanner(`Chapter ${to.chapter}: you know it!`);
      play('quest');
      haptic.heavy();
    } else play('next');
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.page, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.bar}>
        <Tap
          accessibilityRole="button"
          accessibilityLabel="Leave the test"
          hitSlop={6}
          onPress={askToLeave}
          style={styles.close}
        >
          <Glyph name="close" size={26} color={color.textMuted} />
        </Tap>
        <RunBar value={(walk.asked + (answer ? 1 : 0)) / total} tone={TONE} stations={stations} run={run} xp={null} />
        {jump && (
          <View style={styles.spare} accessible accessibilityLabel={`${Math.max(0, misses)} more can go wrong`}>
            <Art name="shield" size={28} />
            <Txt size={17} weight="display" leading={1.2} maxFontSizeMultiplier={1.15}>
              {Math.max(0, misses)}
            </Txt>
          </View>
        )}
      </View>

      <ScrollView ref={scroll} style={styles.flex} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
        <Animated.View style={[styles.grow, shaken]}>
          <Animated.View key={walk.asked} entering={dealIn} exiting={dealOut} style={[styles.grow, styles.question]}>
            <Txt size={14} weight="heavy" color={TONE} maxFontSizeMultiplier={1.15}>
              {jump ? `Question ${walk.asked + 1} of ${total}` : `Chapter ${walk.chapter + 1}${chapters[walk.chapter].title ? `: ${chapters[walk.chapter].title}` : ''}`}
            </Txt>
            <ExerciseView ex={exercise} response={response} onChange={(r) => !answer && setResponse(r)} checked={answer !== null} memory={NO_HINTS} />
          </Animated.View>
        </Animated.View>
      </ScrollView>

      {banner && (
        <Animated.View entering={lively(FadeInUp)} exiting={FadeOutUp.duration(180)} style={[styles.banner, { top: insets.top + 54 }]} accessibilityLiveRegion="polite">
          <Txt size={17} weight="display" leading={1.2} color={color.white} maxFontSizeMultiplier={1.15}>
            {banner}
          </Txt>
        </Animated.View>
      )}

      {answer ? (
        <VerdictPanel verdict={answer.verdict} bottom={insets.bottom} onNext={next} />
      ) : (
        <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
          <Tap accessibilityRole="button" onPress={() => check(true)} style={styles.skip}>
            <Txt size={15} weight="heavy" color={color.textSecondary}>
              I don&apos;t know this one
            </Txt>
          </Tap>
          <Button tone={TONE} label="Check" disabled={!isResponseComplete(exercise, response)} onPress={() => check(false)} />
        </View>
      )}

      <Sheet open={leaving} onClose={() => setLeaving(false)} label="Leave the test?">
        <View style={styles.sheet}>
          <Txt size={26} weight="display" center leading={1.12} accessibilityRole="header">
            Leave the test?
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            These answers aren&apos;t kept. You can take it again any time.
          </Txt>
          <Button label="Keep going" tone={TONE} onPress={() => setLeaving(false)} />
          <Button
            kind="quiet"
            tone={color.wrongInk}
            label="Leave"
            onPress={() => {
              setLeaving(false);
              onExit();
            }}
          />
        </View>
      </Sheet>
    </KeyboardAvoidingView>
  );
}

function Result({ test, course, outcome: o, onRecord, onContinue, onExit, continueLabel }: { test: Test; course: string; outcome: Outcome } & Pick<TestRunProps, 'onRecord' | 'onContinue' | 'onExit' | 'continueLabel'>) {
  const { height } = useWindowDimensions();
  const [save, setSave] = useState<'saving' | 'saved' | 'failed'>('saving');
  const jump = test.mode === 'jump';
  const ahead = o.passed && o.targetSectionId !== null;
  const place = jump ? null : landing(test, o);
  const [line] = useState(() => say.testDone(jump ? (o.passed ? 'jumped' : 'missed') : ahead ? 'placed' : 'beginning'));
  useMusic('glow');
  // The result is being saved: its button is the way on.
  useBack(() => {
    if (save === 'failed') onExit();
  });

  const record = () => {
    setSave('saving');
    onRecord(o).then(
      () => setSave('saved'),
      () => setSave('failed'),
    );
  };
  useEffect(() => {
    play(ahead ? 'promoted' : 'weekDone');
    haptic[ahead ? 'success' : 'press']();
    // `saving` already: just send it.
    onRecord(o).then(
      () => setSave('saved'),
      () => setSave('failed'),
    );
    // Once, when the result arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tone = ahead ? color.correctDark : TONE;
  const score = `${o.correct} of ${o.total} right.`;
  const words = jump
    ? o.passed
      ? { title: `${test.targetTitle} is open!`, line: `${score} Everything before it is open too, whenever you want it.` }
      : { title: 'Not yet, and that’s okay', line: `${score} A few more lessons and you'll fly through it. Try again whenever you like.` }
    : ahead
      ? { title: `You start at Chapter\u00a0${place?.number}!`, line: `${place?.title ? `${place.title}. ` : ''}${score}` }
      : { title: 'From the very beginning', line: `Chapter 1 of ${course} is made for you. You'll fly through the parts you know.` };
  const size = Math.round(Math.max(120, Math.min(210, height * 0.24)));
  const button = save === 'failed' ? { label: 'Try again', onPress: record } : jump && !o.passed ? { label: 'Keep learning', onPress: onExit } : { label: continueLabel ?? (ahead ? (jump ? 'Start the chapter' : 'Start here') : 'Start lesson 1'), onPress: () => onContinue(o) };
  return (
    <Stage
      tone={tone}
      at={0.36}
      says={{ line: save === 'failed' ? "I couldn't save that. Check your connection and try again." : line, act: save === 'failed' ? 'oops' : 'yes', wait: 900 }}
      footer={
        <View>
          <Button kind="inverted" tone={tone} busy={save === 'saving'} {...button} />
          {save === 'failed' && <Button kind="plain" label="Leave" onPress={onExit} />}
        </View>
      }
    >
      <StatusBar style="light" />
      {ahead && <Confetti pieces={60} top={0.32} />}
      <Animated.View entering={wild(ZoomIn)}>
        <OnPodium size={size} tone={tone} glow={ahead ? color.gold : color.white} still={!ahead}>
          {ahead ? <Art name={jump ? 'rocket' : 'signpost'} size={size} /> : <Tey act={jump ? 'fire' : 'hey'} size={size} />}
        </OnPodium>
      </Animated.View>
      <Animated.View entering={lively(FadeInDown.delay(260))} style={styles.words}>
        <Title size={36} tone={tone}>
          {words.title}
        </Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {words.line}
        </Txt>
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  grow: { flexGrow: 1 },
  facts: { alignSelf: 'stretch', gap: 12, marginTop: 4, marginBottom: 10 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  page: { flex: 1, backgroundColor: tint(TONE, 9) },
  bar: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  close: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -6 },
  spare: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32, flexGrow: 1 },
  question: { gap: 12 },
  banner: { position: 'absolute', alignSelf: 'center', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8, zIndex: 4, pointerEvents: 'none', backgroundColor: color.correctDark },
  foot: { paddingHorizontal: 20, paddingTop: 10, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: color.white },
  skip: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  sheet: { gap: 12 },
  words: { gap: 8 },
});
