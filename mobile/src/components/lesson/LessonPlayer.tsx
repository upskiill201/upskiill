/**
 * The lesson: Learn → Apply → Reflect → finish. All native, and all
 * already on the phone by the time it opens; the server hears about each
 * step in the background and has the final say on hearts, XP and Coins.
 */
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSWRConfig } from 'swr';
import { gradeExercise, isResponseComplete, type Exercise, type ExerciseResponse } from '@/lib/lesson/blocks';
import { countWords, lessonPhases, lessonProgress, nextPhase, PHASE_LABEL, readLessonContent, REFLECT_STEPS, type LessonPhase as WebPhase } from '@/lib/lesson/content';
import { HINTS_PER_LESSON, nextHint, NO_HINTS, type HintMemory } from '@/lib/lesson/hints';
import { PERFECT_BONUS_XP, type ComboRung } from '@/lib/lesson/hype';
import { answerQuestion, currentQuestion, isFixing, nextQuestion, quizDone, reachedMistakes, startQuiz, type QuizQueue } from '@/lib/lesson/quizQueue';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { OnPodium, TeyLine, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Glyph } from '~/components/Glyph';
import { InlineText } from '~/components/RichText';
import { Sheet } from '~/components/Sheet';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { api, ApiError, OfflineError, tz } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { cardsFor, imagesIn, needsDoing, warmEngines } from '~/lib/lesson';
import { aim, beat, comboBonus, heatOf, minutesLeft, PERFECT_MIN, potXp, rungReached, stepNote, streakWaiting } from '~/lib/lessonRun';
import { useMusic } from '~/lib/music';
import { keepForLater } from '~/lib/outbox';
import { keys, useApplyCompletion, type RawLesson } from '~/lib/queries';
import { play, playCorrect, playStep } from '~/lib/sounds';
import { storage } from '~/lib/storage';
import type { LessonResult, Stats } from '~/shared/course-types';
import { say } from '~/lib/voice';
import { color, font, tint } from '~/theme/tokens';
import type { ShareCardRequest } from '@/lib/share/types';
import { LessonPlace } from '~/components/code/LessonNetwork';
import { Choice } from './Choice';
import { ExerciseView, TeyAsks } from './ExerciseView';
import { Finish, type SaveState } from './Finish';
import { LearnCardView } from './LearnCardView';
import { Embers } from './run/Embers';
import { FLIGHT_MS, Flights, type Spot } from './run/Flights';
import { Launch } from './run/Launch';
import { dealIn, dealOut, land } from './run/moves';
import { Over } from './run/Over';
import { Quit } from './run/Quit';
import { RunBar } from './run/RunBar';
import { RUN_MOMENT_MS, RunMoment } from './run/RunMoment';
import { Stops } from './run/Stops';
import { VerdictPanel, type Verdict } from './run/Verdict';

const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
const RIGHT = ['Nice!', 'Correct!', 'Great job!', 'You got it!', 'Nailed it!', 'Spot on!'] as const;
const FIXED = ['Fixed it!', 'Got it now!', "That's the one!"] as const;

/** The app has no Deepen step: a lesson ends after Reflect. */
type LessonPhase = Exclude<WebPhase, 'deepen'>;

const PHASE_INK: Record<LessonPhase, string> = { learn: color.brand, apply: color.correct, reflect: color.purple };
/** Cards that bring their own frame; the rest sit on a white page. */
const UNFRAMED = new Set(['intro', 'empty', 'callout', 'video', 'audio', 'check', 'chat', 'tryIt', 'statement']);
const GATE_LINE: Record<LessonPhase, string> = {
  learn: '',
  apply: 'Your turn. Use what you just learned!',
  reflect: 'A quick check-in, in your own words.',
};

const CONFIDENCE = [
  { id: 'solid', label: "I've got it" },
  { id: 'mostly', label: 'Mostly' },
  { id: 'fuzzy', label: 'Still a bit fuzzy' },
  { id: 'lost', label: "I'm lost" },
] as const;

/** The sparks land first, then a new rung takes the room. */
const MOMENT_WAIT_MS = 620;
const BEAT_MS = 1900;
/** The bar fills, and only then the score. */
const CLOSING_MS = 1250;

/** A run that just reached a rung, and the XP it's about to drop in the pot. */
interface Moment {
  run: number;
  rung: ComboRung;
  gain: number;
  on: boolean;
}

/** Where a learner was, kept on the phone so closing the app loses nothing. */
interface Place {
  at: number;
  phase: LessonPhase;
  card: number;
  quiz: QuizQueue;
  missed: string[];
  bestCombo: number;
  wrong: number;
  hintsUsed: number;
  skipped: number;
  seconds: number;
}
const PLACE_LASTS_MS = 24 * 3600_000;
const placeKey = (lessonId: string) => `place:${lessonId}`;

function readPlace(lessonId: string, exercises: number): Place | null {
  try {
    const p = JSON.parse(storage.get(placeKey(lessonId)) ?? 'null') as Place | null;
    // An edited lesson may have a different number of questions: start over.
    return p && Date.now() - p.at < PLACE_LASTS_MS && p.quiz.firstPass === exercises && p.phase in PHASE_INK ? p : null;
  } catch {
    return null;
  }
}

export interface LessonPlayerProps {
  courseId: string;
  lesson: RawLesson;
  isReview: boolean;
  /** A learner's very first lesson costs no hearts. */
  firstEver: boolean;
  /** This course never stops a learner for hearts. */
  forgivingHearts: boolean;
  stats: Stats | undefined;
  /** The server has the result. */
  onSaved?: (result: LessonResult) => void;
  /** Done with the score and the streak. Left out, the lesson just closes. */
  onFinished?: () => void;
  /** A round number of lessons: something to show a friend, on the score. */
  share?: ShareCardRequest | null;
  /** Played before signing up: nothing is sent, and these hear how it went. */
  taste?: { onDone: (r: TasteResult) => void; onQuit: () => void };
}

export interface TasteResult {
  right: number;
  questions: number;
  bestCombo: number;
  seconds: number;
}

export function LessonPlayer({ courseId, lesson, isReview, firstEver, forgivingHearts, stats, onSaved, onFinished, share, taste }: LessonPlayerProps) {
  const isTaste = taste !== undefined;
  const insets = useSafeAreaInsets();
  const { mutate } = useSWRConfig();
  const applyCompletion = useApplyCompletion();
  const content = useMemo(() => readLessonContent(lesson), [lesson]);
  const cards = useMemo(() => cardsFor(content.learn), [content]);
  const exercises = content.apply.exercises;

  const [from] = useState(() => readPlace(lesson.id, exercises.length));
  const [phase, setPhase] = useState<LessonPhase>(from?.phase ?? 'learn');
  const { width, height } = useWindowDimensions();
  const gateHero = Math.round(Math.min(200, height * 0.22));
  const reduce = useReducedMotion();
  const [gate, setGate] = useState<{ to: LessonPhase; result: string | null; says: string } | null>(null);
  const [card, setCard] = useState(Math.min(from?.card ?? 0, cards.length - 1));
  const [doneCards, setDoneCards] = useState<number[]>([]);
  const [quiz, setQuiz] = useState(() => from?.quiz ?? startQuiz(exercises.length));
  const [fixIntro, setFixIntro] = useState(false);
  const [response, setResponse] = useState<ExerciseResponse | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [memory, setMemory] = useState<HintMemory>(NO_HINTS);
  const [hintLine, setHintLine] = useState<string | null>(null);
  const [combo, setCombo] = useState(0);
  const [moment, setMoment] = useState<Moment | null>(null);
  const [flight, setFlight] = useState<{ id: number; from: Spot; to: Spot; count: number } | null>(null);
  const [place, setPlace] = useState<{ x: number; y: number; width: number } | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [launching, setLaunching] = useState(!isTaste);
  const [closing, setClosing] = useState(false);
  const [tally, setTally] = useState({ missed: from?.missed ?? [], bestCombo: from?.bestCombo ?? 0, wrong: from?.wrong ?? 0, hintsUsed: from?.hintsUsed ?? 0, skipped: from?.skipped ?? 0 });
  const [reflectStep, setReflectStep] = useState(0);
  const [writing, setWriting] = useState<string[]>([]);
  /** Seconds in, when they asked to leave. */
  const [leaving, setLeaving] = useState<number | null>(null);
  const [save, setSave] = useState<SaveState | null>(null);
  const seconds = useRef(from?.seconds ?? 0);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const grown = useRef({ step: '', height: 0 });
  const touched = useRef<Spot | null>(null);
  const flights = useRef(0);
  const shake = useSharedValue(0);
  const shaken = useAnimatedStyle(() => ({ transform: [{ translateX: shake.get() }] }));

  const heartsAtRisk = !isReview && !firstEver && !stats?.unlimitedHearts;
  const lives = stats?.lives;
  const outOfHearts = heartsAtRisk && !forgivingHearts && phase === 'apply' && lives === 0 && verdict === null && !save;

  // Active minutes: counts only while the lesson is on screen.
  useEffect(() => {
    const t = setInterval(() => {
      seconds.current += 1;
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    play('start');
    haptic.press();
    if (isTaste) return;
    void api(`${keys.lesson(courseId, lesson.id)}/open`, { method: 'POST' }).catch(() => undefined);
  }, [courseId, lesson.id, isTaste]);

  // Pictures and the code engine load while the first cards are being read.
  useEffect(() => {
    const urls = imagesIn(cards);
    if (urls.length) void Image.prefetch(urls);
    warmEngines(cards, exercises);
  }, [cards, exercises]);

  // A new rung waits for the sparks, celebrates, then gets out of the way.
  const momentOn = moment?.on ?? null;
  const momentRun = moment?.run ?? 0;
  useEffect(() => {
    if (momentOn === null) return;
    const t = setTimeout(
      () => {
        if (momentOn) return setMoment(null);
        play(momentRun >= 10 ? 'comboBig' : 'combo');
        haptic.heavy();
        setTimeout(haptic.heavy, 130);
        setMoment((m) => m && { ...m, on: true });
      },
      momentOn ? RUN_MOMENT_MS : MOMENT_WAIT_MS,
    );
    return () => clearTimeout(t);
  }, [momentOn, momentRun]);

  useEffect(() => {
    if (!flight) return;
    const t = setTimeout(() => setFlight(null), 900);
    return () => clearTimeout(t);
  }, [flight]);
  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setBanner(null), BEAT_MS);
    return () => clearTimeout(t);
  }, [banner]);

  const isSaved = save !== null;
  useEffect(() => {
    if (isSaved) return;
    const place: Place = { at: Date.now(), phase, card, quiz, ...tally, seconds: seconds.current };
    storage.set(placeKey(lesson.id), JSON.stringify(place));
  }, [isSaved, phase, card, quiz, tally, lesson.id]);

  const top = () => scroll.current?.scrollTo({ y: 0, animated: false });

  const current = cards[card];
  const index = currentQuestion(quiz);
  const exercise: Exercise | undefined = index === null ? undefined : exercises[index];
  const firstTry = exercises.length - tally.missed.length;
  const perfect = exercises.length >= PERFECT_MIN && tally.missed.length === 0 && tally.skipped === 0 && tally.hintsUsed === 0;

  const bar = { learnCards: cards.length, learnDone: cards.length, reflectDone: REFLECT_STEPS };
  // The shared rule leaves room for Deepen; here the bar fills at the end of Reflect.
  const whole = lessonProgress(content, { phase: 'deepen', questionsDone: exercises.length, ...bar });
  const at = lessonProgress(content, {
    phase: gate?.to ?? phase,
    questionsDone: quiz.solved.length,
    learnCards: cards.length,
    learnDone: card,
    reflectDone: reflectStep,
  });
  const progress = isSaved || closing ? 1 : Math.min(1, at / whole);

  // The road: where each part ends, and how many steps are left on it.
  const parts = lessonPhases(content).filter((p): p is LessonPhase => p !== 'deepen');
  const sizes = parts.map((p) => (p === 'learn' ? Math.max(1, cards.length) : p === 'apply' ? exercises.length : REFLECT_STEPS));
  const steps = sizes.reduce((n, s) => n + s, 0);
  const stations = sizes.map((_, i) => sizes.slice(0, i + 1).reduce((n, s) => n + s, 0) / steps);
  const stepsLeft = Math.max(1, Math.round((1 - progress) * steps));

  // The pot: only XP the server will really pay (lib/lessonRun).
  const base = typeof lesson.xpReward === 'number' ? lesson.xpReward : 10;
  const pays = !isReview && !isTaste;
  const here = useMemo(() => ({ courseId, lessonId: lesson.id, lessonTitle: lesson.title ?? '', shareable: pays }), [courseId, lesson.id, lesson.title, pays]);
  const rightFirst = quiz.solved.filter((i) => !tally.missed.includes(exercises[i]?.id)).length;
  const pot = pays ? potXp({ base, progress, bestRun: tally.bestCombo, rightFirstTime: rightFirst }) : null;
  const questionsLeft = exercises.length - rightFirst - tally.missed.length;
  const run = phase === 'apply' ? combo : 0;

  // Every step forward is the next note of one rising tune.
  const flying = verdict?.kind === 'right' && !reduce;
  const was = useRef(progress);
  useEffect(() => {
    const before = was.current;
    was.current = progress;
    if (progress <= before || isSaved || closing) return;
    const said = beat({ before, now: progress, questionsLeft: phase === 'apply' ? questionsLeft : null, questions: exercises.length, spotless: perfect });
    const t = setTimeout(() => {
      playStep(stepNote(progress, 1));
      if (said) setBanner(said);
    }, flying ? FLIGHT_MS : 60);
    return () => clearTimeout(t);
  }, [progress, isSaved, closing, flying, phase, questionsLeft, exercises.length, perfect]);

  // Watching and listening come first; a winning run lifts the music.
  const listening = phase === 'learn' && !gate && (current.kind === 'video' || current.kind === 'audio');
  useMusic(isSaved ? 'glow' : listening ? null : phase === 'apply' && combo >= 5 ? 'roll' : 'lesson');

  // ── Moving through the lesson ─────────────────────────────────────────

  const send = async () => {
    setSave({ status: 'saving' });
    const body = {
      lessonId: lesson.id,
      timezoneOffset: tz(),
      timeSpentSeconds: seconds.current,
      ...(exercises.length > 0 && {
        correctAnswers: firstTry,
        attemptsCount: tally.wrong + 1,
        quizScorePct: Math.round((firstTry / exercises.length) * 100),
        missedBlockIds: tally.missed,
        bestCombo: tally.bestCombo,
        hintsUsed: tally.hintsUsed,
        skipped: tally.skipped,
      }),
    };
    try {
      const result = await api<LessonResult>(`/api/courses/${courseId}/complete-lesson`, { method: 'POST', body });
      setSave({ status: 'saved', result });
      applyCompletion(courseId, lesson.id, result);
      onSaved?.(result);
      storage.remove(placeKey(lesson.id));
    } catch (err) {
      if (err instanceof OfflineError) {
        keepForLater({ courseId, body });
        applyCompletion(courseId, lesson.id, null);
        storage.remove(placeKey(lesson.id));
        setSave({ status: 'later' });
      } else {
        setSave({ status: 'failed', message: err instanceof ApiError && err.status === 403 ? "This lesson isn't open on your account, so it couldn't be saved." : "Your progress didn't save. Try again in a moment." });
      }
    }
  };

  const launchSparks = (from: Spot, at: number, count: number) => {
    if (!place || reduce) return;
    flights.current += 1;
    setFlight({ id: flights.current, from, to: { x: place.x + place.width * at, y: place.y }, count });
  };

  /** The bar runs all the way home before anything else happens. */
  const close = (then: () => void) => {
    setClosing(true);
    setBanner(null);
    play('fill');
    haptic.heavy();
    launchSparks({ x: width / 2, y: height * 0.46 }, 1, 7);
    setTimeout(() => {
      setClosing(false);
      then();
    }, reduce ? 500 : CLOSING_MS);
  };

  const goOn = (result: string | null = null) => {
    if (closing) return;
    top();
    if (taste && phase === 'apply') {
      storage.remove(placeKey(lesson.id));
      const score = { right: firstTry, questions: exercises.length, bestCombo: tally.bestCombo, seconds: seconds.current };
      close(() => taste.onDone(score));
      return;
    }
    const to = nextPhase(content, phase);
    if (!to || to === 'deepen') {
      // Saved while the bar fills, so the score is usually here already.
      close(() => undefined);
      void send();
      return;
    }
    play('gate');
    haptic.success();
    setGate({ to, result, says: say.phase(to === 'apply' ? 'apply' : 'reflect', phase === 'apply' && exercises.length > 0 && firstTry === exercises.length ? firstTry : undefined) });
  };

  const enter = (to: LessonPhase) => {
    haptic.press();
    setGate(null);
    setPhase(to);
    top();
  };

  const nextCard = () => {
    haptic.tap();
    if (card + 1 >= cards.length) return goOn();
    setCard(card + 1);
    top();
  };

  const cardDone = useCallback(() => setDoneCards((d) => (d.includes(card) ? d : [...d, card])), [card]);

  useEffect(() => {
    if (outOfHearts) play('noHearts');
  }, [outOfHearts]);

  // ── Practice ──────────────────────────────────────────────────────────

  const miss = (id: string) => (tally.missed.includes(id) ? tally.missed : [...tally.missed, id]);

  const check = () => {
    if (!exercise || verdict) return;
    const right = gradeExercise(exercise, response);
    const fixing = isFixing(quiz);
    setQuiz(answerQuestion(quiz, right));
    setHintLine(null);
    if (right) {
      // A shown solution or a fixed mistake is progress, not a streak.
      const run = response?.kind === 'writeCode' && response.usedSolution ? 0 : combo + 1;
      setCombo(run);
      setTally({ ...tally, bestCombo: Math.max(tally.bestCombo, run) });
      playCorrect(run);
      haptic.success();
      const rightNow = rightFirst + (tally.missed.includes(exercise.id) ? 0 : 1);
      const reached = rungReached(run, tally.bestCombo, rightNow);
      if (reached) setMoment({ run, rung: reached.rung, gain: pays ? reached.gain : 0, on: false });
      else if (run === 2) setTimeout(() => play('ignite'), FLIGHT_MS);
      if (place && !reduce) {
        play('fly');
        setTimeout(haptic.tap, FLIGHT_MS);
        const tip = lessonProgress(content, { phase, questionsDone: quiz.solved.length + 1, learnCards: cards.length, learnDone: cards.length }) / whole;
        launchSparks(touched.current ?? { x: width / 2, y: height * 0.6 }, tip, Math.min(7, 3 + heatOf(run)));
      }
      const next = reached || fixing ? null : aim(run, questionsLeft - 1);
      setVerdict({ kind: 'right', title: pick(fixing ? FIXED : RIGHT), body: exercise.explanation ?? null, aim: next && { run, ...next } });
      return;
    }
    if (combo >= 2) setTimeout(() => play('fizzle'), 260);
    if (!reduce) shake.set(withSequence(withTiming(-8, { duration: 45 }), withTiming(7, { duration: 60 }), withTiming(-4, { duration: 60 }), withTiming(0, { duration: 70 })));
    setCombo(0);
    setTally({ ...tally, missed: miss(exercise.id), wrong: tally.wrong + (heartsAtRisk ? 1 : 0) });
    play('wrong');
    haptic.error();
    let body = exercise.explanation ?? null;
    if (exercise.kind === 'mcq' && response?.kind === 'mcq') {
      body = exercise.options.find((o) => o.id === response.optionId)?.misconception ?? body;
    }
    const safe = pays ? comboBonus(tally.bestCombo, rightFirst) : 0;
    setVerdict({ kind: 'wrong', title: firstEver ? 'Not quite, and no heart lost' : 'Not quite', body, note: `You'll get another go at the end.${combo >= 3 && safe > 0 ? ` Your +${safe} XP is safe.` : ''}` });
    if (heartsAtRisk) {
      void api<{ lives?: number; shieldAbsorbed?: boolean }>('/api/gamification/lose-life', { method: 'POST' })
        .then((r) => {
          if (!r.shieldAbsorbed) play('heartLost');
          if (typeof r.lives === 'number') void mutate<Stats>(keys.stats(), (s) => s && { ...s, lives: r.lives! }, { revalidate: false });
        })
        .catch(() => undefined);
    }
  };

  const skip = () => {
    if (!exercise || verdict) return;
    setQuiz(answerQuestion(quiz, true));
    setCombo(0);
    setHintLine(null);
    setTally({ ...tally, missed: miss(exercise.id), skipped: tally.skipped + 1 });
    haptic.tap();
    play('skip');
    setVerdict({ kind: 'skip', title: "No problem. Here's the answer.", body: exercise.explanation ?? null });
  };

  const hint = () => {
    if (!exercise || verdict || tally.hintsUsed >= HINTS_PER_LESSON) return;
    const h = nextHint(exercise, response, memory);
    haptic.tap();
    play('hint');
    if (!h) {
      setHintLine("That's all the help I can give on this one. Trust yourself!");
      return;
    }
    if (h.response !== undefined) setResponse(h.response);
    setMemory(h.memory);
    setHintLine(h.line);
    setTally({ ...tally, hintsUsed: tally.hintsUsed + 1 });
  };

  const afterAnswer = () => {
    haptic.tap();
    const next = nextQuestion(quiz);
    setQuiz(next);
    setResponse(null);
    setVerdict(null);
    setMoment(null);
    setMemory(NO_HINTS);
    top();
    if (quizDone(next)) goOn(`${firstTry} of ${exercises.length} right first time`);
    else if (reachedMistakes(next)) {
      play('fixMistakes');
      setFixIntro(true);
    } else play('next');
  };

  // ── Leaving ───────────────────────────────────────────────────────────

  const leave = () => (taste ? taste.onQuit() : router.back());
  const askToLeave = () => {
    haptic.press();
    play('sheetOpen');
    setLeaving(seconds.current);
  };
  const stay = () => {
    haptic.success();
    play('stay');
    setLeaving(null);
  };
  const quit = () => {
    if (!taste) void api(`${keys.lesson(courseId, lesson.id)}/quit`, { method: 'POST', body: { step: phase, progress: Math.round(progress * 100) } }).catch(() => undefined);
    leave();
  };

  if (save && !closing) {
    return (
      <Finish bestCombo={tally.bestCombo}
        save={save}
        expectedXp={base}
        accuracy={exercises.length > 0 ? Math.round((firstTry / exercises.length) * 100) : null}
        perfect={perfect}
        isReview={isReview}
        share={share ?? null}
        onRetry={() => void send()}
        onExit={save.status === 'saved' && onFinished ? onFinished : leave}
      />
    );
  }

  // ── What's on screen, and what its button does ────────────────────────

  let body: ReactNode;
  let stepKey: string;
  let button: { label: string; onPress: () => void; disabled?: boolean; tone?: string };
  const prompts = content.reflect.type === 'guided' ? content.reflect.guidedQuestions : [content.reflect.prompt];
  const enough = (i: number) => countWords(writing[i] ?? '') >= 1;

  if (closing) {
    stepKey = 'closing';
    body = (
      <View style={styles.fix}>
        <Animated.View entering={ZoomIn.springify().damping(8)}>
          <Art name="xp" size={150} />
        </Animated.View>
        <Txt size={42} weight="display" center leading={1.1}>
          All the way!
        </Txt>
      </View>
    );
    button = { label: 'Continue', onPress: () => undefined, disabled: true };
  } else if (phase === 'learn') {
    const ready = !needsDoing(current) || doneCards.includes(card);
    stepKey = `learn-${card}`;
    const view = <LearnCardView key={card} card={current} title={lesson.title ?? ''} goals={content.learn.whatYouWillLearn} onDone={cardDone} />;
    body = UNFRAMED.has(current.kind) ? view : <View style={styles.paper}>{view}</View>;
    button = { label: 'Continue', onPress: nextCard, disabled: !ready };
  } else if (phase === 'apply' && fixIntro) {
    stepKey = 'fix';
    body = (
      <View style={styles.fix}>
        <Tey pose="pointing" size={170} />
        <Txt size={30} weight="display" center leading={1.12}>
          Let&apos;s fix the ones you missed
        </Txt>
        <Txt center color={color.textSecondary}>
          You know more now than you did then.
        </Txt>
      </View>
    );
    button = {
      label: "Let's go",
      onPress: () => {
        haptic.tap();
        setFixIntro(false);
      },
    };
  } else if (phase === 'apply' && exercise) {
    stepKey = `apply-${quiz.pos}`;
    body = (
      <View style={styles.question}>
        {quiz.pos === 0 && content.apply.scenario !== '' && (
          <View style={styles.scenario}>
            <InlineText text={content.apply.scenario} size={16} weight="medium" />
          </View>
        )}
        <LessonPlace.Provider value={here}>
          <ExerciseView key={quiz.pos} ex={exercise} response={response} onChange={setResponse} checked={verdict !== null} memory={memory} />
        </LessonPlace.Provider>
        {hintLine && <TeySays pose="thinking" line={hintLine} lineKey={`${tally.hintsUsed}-${hintLine}`} />}
      </View>
    );
    button = { label: 'Check', onPress: check, disabled: !isResponseComplete(exercise, response) };
  } else if (phase === 'apply') {
    // Reopened right after the last answer: nothing left to practice.
    stepKey = 'apply-done';
    body = <TeySays pose="cheering" line="Practice done. Nice work!" lineKey="done" />;
    button = { label: 'Continue', onPress: () => goOn() };
  } else if (phase === 'reflect' && reflectStep === 0) {
    stepKey = 'reflect-0';
    body = (
      <View style={styles.gap}>
        <TeyAsks pose="waving" text="How does it feel?" />
        <View style={styles.options}>
          {CONFIDENCE.map((c, i) => (
            <Animated.View key={c.id} entering={land(i)}>
              <Choice
                text={c.label}
                onPress={() => {
                  storage.set(`confidence:${lesson.id}`, c.id);
                  setReflectStep(1);
                  top();
                }}
              />
            </Animated.View>
          ))}
        </View>
      </View>
    );
    button = { label: 'Skip', onPress: () => setReflectStep(1) };
  } else {
    stepKey = 'reflect-1';
    body = (
      <View style={styles.gap}>
        {prompts.map((q, i) => (
          <View key={i} style={styles.options}>
            <TeyAsks pose={enough(i) ? 'cheering' : 'thinking'} text={q} />
            <TextInput
              style={[styles.write, enough(i) && styles.written]}
              multiline
              value={writing[i] ?? ''}
              onChangeText={(t) => setWriting(Object.assign([...writing], { [i]: t }))}
              placeholder="Write it like you'd say it to a friend"
              accessibilityLabel={q}
              placeholderTextColor={color.textMuted}
            />
          </View>
        ))}
        {content.reflect.type === 'open' && !enough(0) && content.reflect.starters.length > 0 && (
          <View style={styles.starters}>
            {content.reflect.starters.slice(0, 3).map((s) => (
              <Choice key={s} compact text={s} onPress={() => setWriting([`${s.replace(/[.…\s]+$/, '')} `])} />
            ))}
          </View>
        )}
      </View>
    );
    button = {
      label: prompts.some((_, i) => enough(i)) ? 'Continue' : 'Skip',
      onPress: () => {
        if (writing.some((w) => w?.trim())) storage.set(`reflection:${lesson.id}`, JSON.stringify(writing));
        goOn();
      },
    };
  }

  // Replies, next steps and hints appear below what's on screen: follow them.
  const follows = hintLine !== null || (phase === 'learn' && needsDoing(current) && current.kind !== 'tryIt');
  const onGrow = (height: number) => {
    const was = grown.current;
    grown.current = { step: stepKey, height };
    if (was.step === stepKey && height > was.height + 8 && follows) scroll.current?.scrollToEnd({ animated: true });
  };

  const hintsLeft = HINTS_PER_LESSON - tally.hintsUsed;
  const asking = phase === 'apply' && exercise !== undefined && !fixIntro && verdict === null;

  const tone = PHASE_INK[phase];
  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={[styles.page, { paddingTop: insets.top, backgroundColor: tint(tone, 9) }]}
      onStartShouldSetResponderCapture={(e) => {
        touched.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
        return false;
      }}
    >
      <Embers heat={heatOf(run)} />
      <View style={styles.bar}>
        <Pressable accessibilityRole="button" accessibilityLabel="Leave the lesson" hitSlop={6} disabled={closing} onPress={askToLeave} style={styles.close}>
          <Glyph name="close" size={26} color={color.textMuted} />
        </Pressable>
        <RunBar value={progress} tone={tone} stations={stations} run={run} xp={pot === null ? null : pot - (moment?.gain ?? 0)} wait={flying ? FLIGHT_MS : 0} onPlace={setPlace} />
        {heartsAtRisk && lives !== undefined && <Hearts lives={lives} />}
      </View>

      <ScrollView ref={scroll} style={styles.flex} contentContainerStyle={[styles.content, (phase === 'learn' || closing) && styles.contentMiddle]} onContentSizeChange={(_, h) => onGrow(h)} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
        <Animated.View style={[phase === 'apply' && !closing && styles.grow, shaken]}>
          {!launching && (
            <Animated.View key={stepKey} entering={dealIn} exiting={dealOut} style={phase === 'apply' && !closing && styles.grow}>
              {body}
            </Animated.View>
          )}
        </Animated.View>
      </ScrollView>

      {banner && (
        <Animated.View entering={FadeInUp.springify().damping(12)} exiting={FadeOutUp.duration(180)} style={[styles.banner, { top: insets.top + 54, backgroundColor: tone }]} accessibilityLiveRegion="polite">
          <Txt size={17} weight="display" leading={1.2} color={color.white} maxFontSizeMultiplier={1.15}>
            {banner}
          </Txt>
        </Animated.View>
      )}

      {closing ? null : verdict ? (
        <VerdictPanel verdict={verdict} bottom={insets.bottom} onNext={afterAnswer} />
      ) : (
        <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
          {asking && (
            <View style={styles.helpRow}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Hint, ${hintsLeft} left`} disabled={hintsLeft <= 0} onPress={hint} style={styles.help}>
                <Glyph name="bulb" size={22} color={hintsLeft > 0 ? color.amber : color.borderStrong} />
                <Txt size={15} weight="heavy" color={hintsLeft > 0 ? color.ink : color.textMuted}>
                  {hintsLeft}
                </Txt>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={skip} style={styles.help}>
                <Txt size={15} weight="heavy" color={color.textSecondary}>
                  Skip
                </Txt>
              </Pressable>
            </View>
          )}
          <Button tone={phase === 'apply' ? color.correct : color.brand} {...button} />
        </View>
      )}

      {flight && <Flights key={flight.id} from={flight.from} to={flight.to} count={flight.count} />}
      {moment?.on && <RunMoment run={moment.run} rung={moment.rung} gain={moment.gain} />}

      {launching && (
        <Launch
          title={lesson.title ?? 'Your lesson'}
          names={parts.map((p) => PHASE_LABEL[p])}
          at={parts.indexOf(phase)}
          tone={tone}
          back={from && progress > 0.08 ? Math.round(progress * 100) : null}
          upTo={pays ? base + comboBonus(exercises.length, exercises.length) + (exercises.length >= PERFECT_MIN ? PERFECT_BONUS_XP : 0) : null}
          onDone={() => setLaunching(false)}
        />
      )}

      {gate && (
        <Over tone={PHASE_INK[gate.to]} from={{ x: 0.5, y: 0.92 }}>
          <Stage tone={PHASE_INK[gate.to]} footer={<Button kind="inverted" tone={PHASE_INK[gate.to]} label="Continue" onPress={() => enter(gate.to)} />}>
            <View style={styles.gate}>
              <TeyLine over line={gate.says} wait={900} />
              <Animated.View entering={ZoomIn.delay(160).springify().damping(11).stiffness(160)}>
                <OnPodium size={gateHero} tone={PHASE_INK[gate.to]} glow={color.white} still>
                  <Tey pose="cheering" size={gateHero} />
                </OnPodium>
              </Animated.View>
            </View>
            <Animated.View entering={FadeInDown.delay(260).springify().damping(13)} style={styles.gateWords}>
              <Title size={50} tone={PHASE_INK[gate.to]}>
                {PHASE_LABEL[gate.to]}
              </Title>
              <Txt size={18} weight="bold" center color={color.white}>
                {gate.result ?? GATE_LINE[gate.to]}
              </Txt>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(380).springify().damping(14)} style={styles.stops}>
              <Stops names={parts.map((p) => PHASE_LABEL[p])} at={parts.indexOf(gate.to)} tone={PHASE_INK[gate.to]} />
            </Animated.View>
          </Stage>
        </Over>
      )}

      {leaving !== null && (
        <Quit
          tone={tone}
          progress={progress}
          stepsLeft={stepsLeft}
          minutes={minutesLeft({ planned: lesson.durationMinutes, progress, seconds: leaving })}
          xp={pot}
          run={run}
          streak={pays ? streakWaiting(stats?.streakDays, stats?.lastLessonCompletedAt) : 0}
          spotless={pays && perfect && phase !== 'learn'}
          kept={!isTaste}
          onStay={stay}
          onLeave={quit}
        />
      )}

      <Sheet open={outOfHearts} label="Out of hearts">
        <View style={styles.sheet}>
          <Art name="heart" size={92} />
          <Txt size={24} weight="heavy" center leading={1.2}>
            You ran out of hearts
          </Txt>
          <Txt center color={color.textSecondary}>
            They come back by themselves{stats?.livesRefillAt ? `, the next one at ${new Date(stats.livesRefillAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : ''}. I&apos;ll keep your place.
          </Txt>
          <View style={styles.sheetButtons}>
            <Button label="Back to my path" onPress={quit} />
          </View>
        </View>
      </Sheet>
    </KeyboardAvoidingView>
  );
}

function Hearts({ lives }: { lives: number }) {
  const reduce = useReducedMotion();
  const scale = useSharedValue(1);
  const before = useRef(lives);
  useEffect(() => {
    if (lives < before.current && !reduce) scale.value = withSequence(withTiming(1.35, { duration: 90 }), withSpring(1, { damping: 8 }));
    before.current = lives;
  }, [lives, reduce, scale]);
  const beat = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[styles.hearts, beat]} accessible accessibilityLabel={`${lives} hearts`}>
      <Art name="heart" size={28} />
      <Txt weight="heavy" color={color.wrong}>
        {lives}
      </Txt>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  gap: { gap: 20 },
  options: { gap: 10 },
  bar: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  close: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -6 },
  hearts: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32, flexGrow: 1 },
  contentMiddle: { justifyContent: 'center' },
  grow: { flexGrow: 1 },
  question: { flexGrow: 1, gap: 18 },
  paper: { borderRadius: 28, backgroundColor: color.white, padding: 22, shadowColor: color.ink, shadowOpacity: 0.07, shadowRadius: 20, shadowOffset: { width: 0, height: 8 } },
  fix: { alignItems: 'center', gap: 12, paddingTop: 72 },
  scenario: { borderRadius: 20, backgroundColor: color.white, padding: 16 },
  foot: { paddingHorizontal: 20, paddingTop: 14, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: color.white },
  helpRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -6, marginBottom: 4 },
  help: { minHeight: 44, minWidth: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  banner: { position: 'absolute', alignSelf: 'center', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8, zIndex: 4, pointerEvents: 'none' },
  stops: { alignSelf: 'stretch', marginTop: 8 },
  gate: { alignItems: 'center' },
  gateWords: { gap: 6 },
  write: { minHeight: 130, borderWidth: 2, borderColor: color.border, borderRadius: 20, backgroundColor: color.white, padding: 18, paddingTop: 16, fontFamily: font.semibold, fontSize: 17, lineHeight: 25, color: color.ink, textAlignVertical: 'top' },
  written: { borderColor: color.purple },
  starters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sheet: { alignItems: 'center', gap: 12, paddingTop: 8 },
  sheetButtons: { alignSelf: 'stretch', marginTop: 8 },
  leave: { minHeight: 52, alignItems: 'center', justifyContent: 'center' },
});
