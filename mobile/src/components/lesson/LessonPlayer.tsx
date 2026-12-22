/**
 * The lesson: Learn → Apply → Reflect → finish. All native, and all
 * already on the phone by the time it opens; the server hears about each
 * step in the background and has the final say on hearts, XP and Coins.
 */
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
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
import { Tap } from '~/components/Tap';
import { OnPodium, TeyLine, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Glyph } from '~/components/Glyph';
import { InlineText } from '~/components/RichText';
import { Sheet } from '~/components/Sheet';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { api, ApiError, OfflineError, tz } from '~/lib/api';
import { useBack } from '~/lib/back';
import { inLesson } from '~/lib/reminders';
import { haptic } from '~/lib/haptics';
import { cardsFor, imagesIn, needsDoing, warmEngines } from '~/lib/lesson';
import { aim, beat, cheer, comboBonus, heatOf, minutesLeft, PERFECT_MIN, potXp, rungReached, stepNote, streakWaiting, type Heat } from '~/lib/lessonRun';
import { bestRunSoFar, keepBestRun, moodForLesson, SPEED_MS } from '~/lib/lessonMood';
import { useMusic, useSong } from '~/lib/music';
import { offerDue, POT_VERSION, potOf, total } from '~/lib/pot';
import { keepForLater } from '~/lib/outbox';
import { keys, useApplyCompletion, type RawLesson } from '~/lib/queries';
import { loadLessonSounds, play, playCorrect, playStep, soundsLike } from '~/lib/sounds';
import { storage } from '~/lib/storage';
import type { LessonResult, Stats } from '~/shared/course-types';
import { say } from '~/lib/voice';
import { wild, lively, WILD } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color, dusk, font, tint } from '~/theme/tokens';
import type { ShareCardRequest } from '@/lib/share/types';
import { LessonPlace } from '~/components/code/LessonNetwork';
import { Choice } from './Choice';
import { ExerciseView, TeyAsks } from './ExerciseView';
import { Finish, type SaveState } from './Finish';
import { CardStage, type Cue } from './cards/stage';
import { LearnCardView } from './LearnCardView';
import { Burst, Spill } from './run/Burst';
import { ComboStrip } from './run/ComboStrip';
import { Countdown } from './run/Countdown';
import { Embers } from './run/Embers';
import { FireLine } from './run/FireLine';
import { FLIGHT_MS, Flights, type Spot } from './run/Flights';
import { Fuse } from './run/Fuse';
import { Launch } from './run/Launch';
import { dealIn, dealOut, land } from './run/moves';
import { Offer } from './run/Offer';
import { Over } from './run/Over';
import { Quit } from './run/Quit';
import { RunBar } from './run/RunBar';
import { Stops } from './run/Stops';
import { Storm } from './run/Storm';
import { Strike, type Power } from './run/Strike';
import { SurpriseCard, type SurpriseKind } from './run/SurpriseCard';
import { VerdictPanel, type Verdict } from './run/Verdict';

const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
const RIGHT = ['Nice!', 'Correct!', 'Great job!', 'You got it!', 'Nailed it!', 'Spot on!'] as const;
const HOT = ['Too easy!', 'Again!', 'Unreal!', 'Look at you go!', 'Keep burning!'] as const;
const FIXED = ['Fixed it!', 'Got it now!', "That's the one!"] as const;

/** The app has no Deepen step: a lesson ends after Reflect. */
type LessonPhase = Exclude<WebPhase, 'deepen'>;

/** Reflect is quiet: a warm, dim room after a bright one. */
const GATE_TONE: Record<LessonPhase, string> = { learn: color.brand, apply: color.correct, reflect: dusk(color.purple) };
const PHASE_INK: Record<LessonPhase, string> = { learn: color.brand, apply: color.correct, reflect: color.purple };
/** Cards that bring their own frame; the rest sit on a white page. */
const UNFRAMED = new Set(['intro', 'empty', 'callout', 'video', 'audio', 'check', 'chat', 'myth', 'tryIt', 'statement']);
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

/** Left on a fuse lit then. */
const secondsLeft = (lit: number) => Math.ceil((SPEED_MS - (Date.now() - lit)) / 1000);

/** The sparks land, the bar takes a breath, and then it lets go. */
const STRIKE_WAIT_MS = FLIGHT_MS + 190;
const BEAT_MS = 1900;
/** The bar fills, and only then the score. */
const CLOSING_MS = 1250;

/** A run that just reached a rung: Tey's show, and the XP it's about to drop in the pot. */
interface Moment {
  run: number;
  rung: ComboRung;
  gain: number;
  /** What changes from here. */
  news: string | null;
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
  /** What happened to the pot (lib/pot.ts). */
  trace?: string;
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
  /** The first lesson of the course: it opens with what they'll be able to do. */
  opening?: boolean;
  taste?: { onDone: (r: TasteResult) => void; onQuit: () => void };
}

export interface TasteResult {
  right: number;
  questions: number;
  bestCombo: number;
  seconds: number;
}

export function LessonPlayer({ courseId, lesson, isReview, firstEver, forgivingHearts, stats, onSaved, onFinished, share, opening, taste }: LessonPlayerProps) {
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
  const pays = !isReview && !isTaste;
  // Settled as the lesson opens, so the rules can't change halfway.
  const [mood] = useState(() => moodForLesson(exercises.length, pays && stats?.pot === POT_VERSION));
  const playsPot = pays && stats?.pot === POT_VERSION;
  const [trace, setTrace] = useState(from?.trace ?? '');
  const [offering, setOffering] = useState(false);
  const [surprise, setSurprise] = useState<{ kind: SurpriseKind; line: string } | null>(null);
  const [counting, setCounting] = useState(false);
  const [burst, setBurst] = useState<{ id: number; at: Spot; heat: Heat; worth: number } | null>(null);
  const [spill, setSpill] = useState<{ id: number; count: number } | null>(null);
  /** The question with a fuse on it, and when it was lit. */
  const [fuse, setFuse] = useState<{ pos: number; at: number } | null>(null);
  const [record] = useState(bestRunSoFar);
  const answered = useRef<Spot | null>(null);
  const lastMissed = useRef(false);
  /** The bolt: `charge` swells the bar, then it strikes. */
  const [charge, setCharge] = useState(0);
  const [strike, setStrike] = useState<{ id: number; power: Power; from: Spot; via: Spot } | null>(null);
  const bolts = useRef<ReturnType<typeof setTimeout>[]>([]);
  const calmDown = () => {
    bolts.current.forEach(clearTimeout);
    bolts.current = [];
    setStrike(null);
  };
  useEffect(() => () => bolts.current.forEach(clearTimeout), []);
  const [tally, setTally] = useState({ missed: from?.missed ?? [], bestCombo: from?.bestCombo ?? 0, wrong: from?.wrong ?? 0, hintsUsed: from?.hintsUsed ?? 0, skipped: from?.skipped ?? 0 });
  /** The learning card's own next page, while it has one. */
  const [cue, setCue] = useState<Cue | null>(null);
  const [reflectStep, setReflectStep] = useState(0);
  const [writing, setWriting] = useState<string[]>([]);
  /** Seconds in, when they asked to leave. */
  const [leaving, setLeaving] = useState<number | null>(null);
  const [save, setSave] = useState<SaveState | null>(null);
  const seconds = useRef(from?.seconds ?? 0);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const grown = useRef({ height: 0, since: 0 });
  /** How tall the lesson's own space is, above the bottom bar. */
  const [space, setSpace] = useState<number>();
  const touched = useRef<Spot | null>(null);
  const flights = useRef(0);
  const shake = useSharedValue(0);
  const drop = useSharedValue(0);
  const shaken = useAnimatedStyle(() => ({ transform: [{ translateX: shake.get() }, { translateY: drop.get() }] }));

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

  useEffect(() => loadLessonSounds(), []);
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
    const place: Place = { at: Date.now(), phase, card, quiz, ...tally, seconds: seconds.current, trace };
    storage.set(placeKey(lesson.id), JSON.stringify(place));
  }, [isSaved, phase, card, quiz, tally, trace, lesson.id]);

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
  const here = useMemo(() => ({ courseId, lessonId: lesson.id, lessonTitle: lesson.title ?? '', shareable: pays }), [courseId, lesson.id, lesson.title, pays]);
  const rightFirst = quiz.solved.filter((i) => !tally.missed.includes(exercises[i]?.id)).length;
  const held = playsPot ? potOf(trace) : null;
  const pot = pays ? potXp({ base, progress, bestRun: held ? 0 : tally.bestCombo, rightFirstTime: rightFirst }) + (held ? total(held) : 0) : null;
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
  useMusic(isSaved ? 'glow' : null);
  const inPot = held ? total(held) : 0;
  // If they wander off, the phone can say what's waiting here.
  useEffect(() => {
    if (isTaste || closing) return;
    inLesson({ title: lesson.title ?? 'Your lesson', pot: inPot });
    return () => inLesson(null);
  }, [isTaste, closing, lesson.title, inPot]);
  const tense = phase === 'apply' && !quizDone(quiz) && (questionsLeft === 1 || offering || Boolean(held?.riding));
  useSong(isSaved || listening ? null : mood.song, { part: gate?.to ?? phase, run, tense });
  useEffect(() => soundsLike(phase), [phase]);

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
        ...(playsPot && { potTrace: trace }),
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
    play(to === 'reflect' ? 'gateReflect' : 'gate');
    haptic[to === 'reflect' ? 'tap' : 'success']();
    setGate({ to, result, says: say.phase(to === 'apply' ? 'apply' : 'reflect', phase === 'apply' && exercises.length > 0 && firstTry === exercises.length ? firstTry : undefined) });
  };

  const enter = (to: LessonPhase) => {
    setGate(null);
    setCounting(false);
    setPhase(to);
    top();
    if (to === 'apply') arrive(quiz, trace);
  };

  const nextCard = () => {
    if (card + 1 >= cards.length) return goOn();
    setCard(card + 1);
    top();
  };

  const cardDone = useCallback(() => setDoneCards((d) => (d.includes(card) ? d : [...d, card])), [card]);

  // A new step: what's on it now isn't growth.
  useEffect(() => {
    grown.current.since = Date.now();
  }, [phase, card, quiz.pos, reflectStep]);

  useEffect(() => {
    if (outOfHearts) play('noHearts');
  }, [outOfHearts]);

  // ── Practice ──────────────────────────────────────────────────────────

  /** The bar lets go: through the answer, into the button, and into Tey. */
  const letGo = (power: Power, via: Spot, tip: number) => {
    if (reduce || !place) return;
    const id = ++flights.current;
    const from = { x: place.x + place.width * Math.min(1, tip), y: place.y };
    const later = (ms: number, f: () => void) => bolts.current.push(setTimeout(f, ms));
    later(STRIKE_WAIT_MS - 170, () => {
      setCharge(id);
      play('surge');
    });
    later(STRIKE_WAIT_MS, () => {
      setStrike({ id, power, from, via });
      play(power === 3 ? 'thunder' : 'bolt', { rate: power === 2 ? 0.88 : 1 });
    });
    later(STRIKE_WAIT_MS + 85, () => {
      haptic.heavy();
      const k = [0, 7, 12, 20][power];
      shake.set(withSequence(withTiming(-k, { duration: 40 }), withTiming(k * 0.8, { duration: 55 }), withTiming(-k * 0.55, { duration: 55 }), withTiming(k * 0.3, { duration: 60 }), withTiming(0, { duration: 70 })));
      drop.set(withSequence(withTiming(k * 0.9, { duration: 45 }), withTiming(-k * 0.5, { duration: 65 }), withTiming(k * 0.25, { duration: 65 }), withTiming(0, { duration: 80 })));
    });
    if (power > 1) later(STRIKE_WAIT_MS + 210, haptic.heavy);
  };

  const splash = (at: Spot, heat: Heat, worth: number) => {
    if (reduce) return;
    flights.current += 1;
    setBurst({ id: flights.current, at, heat, worth });
  };

  const cardStage = useMemo(
    () => ({
      setCue,
      sparks: (heat: Heat = 0) => {
        if (reduce) return;
        flights.current += 1;
        setBurst({ id: flights.current, at: touched.current ?? { x: width / 2, y: height * 0.5 }, heat, worth: 0 });
      },
    }),
    [reduce, width, height],
  );

  /** What's waiting at the question they've just reached: at most one surprise. */
  const arrive = (q: QuizQueue, was: string) => {
    const at = currentQuestion(q);
    if (at === null || isFixing(q)) return;
    const kind = exercises[at].kind;
    const spilled = playsPot && was.endsWith('w') && !was.includes('C') ? potOf(was).spilled : 0;
    if (spilled >= 2) {
      setTrace(`${was}C`);
      setSurprise({ kind: 'comeback', line: `Get this one right and the ${spilled} XP you spilled comes back.` });
    } else if (q.pos === mood.surpriseAt && mood.surprise === 'double' && playsPot && !was.includes('D')) {
      setTrace(`${was}D`);
      setSurprise({ kind: 'double', line: 'This answer drops twice as much in the pot.' });
    } else if (q.pos === mood.surpriseAt && mood.surprise === 'speed' && kind !== 'writeCode' && kind !== 'typeAnswer' && kind !== 'orderLines') {
      setSurprise({ kind: 'speed', line: `${SPEED_MS / 1000} seconds on the fuse. Just for fun: nothing's lost if it burns out.` });
    }
  };
  const surprised = () => {
    if (surprise?.kind === 'speed') setFuse({ pos: quiz.pos, at: Date.now() });
    setSurprise(null);
  };

  const miss = (id: string) => (tally.missed.includes(id) ? tally.missed : [...tally.missed, id]);

  const check = () => {
    if (!exercise || verdict) return;
    const right = gradeExercise(exercise, response);
    const fixing = isFixing(quiz);
    setQuiz(answerQuestion(quiz, right));
    setHintLine(null);
    const shown = response?.kind === 'writeCode' && response.usedSolution;
    // Putting a miss right is safe ground: the pot only moves on the first go.
    const now = fixing ? trace : trace + (right ? (shown ? 's' : 'r') : 'w');
    const moved = playsPot ? total(potOf(now)) - total(potOf(trace)) : 0;
    const spot = answered.current ?? { x: width / 2, y: height * 0.55 };
    setTrace(now);
    if (right) {
      // A shown solution or a fixed mistake is progress, not a streak.
      const run = shown ? 0 : combo + 1;
      setCombo(run);
      setTally({ ...tally, bestCombo: Math.max(tally.bestCombo, run) });
      playCorrect(run);
      haptic.success();
      const rightNow = rightFirst + (tally.missed.includes(exercise.id) ? 0 : 1);
      const reached = rungReached(run, tally.bestCombo, rightNow);
      const gain = pays && !playsPot ? (reached?.gain ?? 0) : 0;
      const flawless = !fixing && questionsLeft === 1 && perfect;
      if (reached && run >= 5) setMoment({ run, rung: reached.rung, gain, news: !playsPot || fixing ? null : run === 5 ? 'Every right answer now pays 2' : run === 10 ? 'Every right answer now pays 3' : null, on: false });
      else if (reached) {
        play('run3', { wait: STRIKE_WAIT_MS / 1000 });
        setTimeout(() => setBanner(`${run} in a row! ${gain > 0 ? `+${gain} XP` : 'You woke him up.'}`), STRIKE_WAIT_MS + 420);
      } else if (run === 2) play('run2', { wait: FLIGHT_MS / 1000 });
      splash(spot, heatOf(run), moved);
      const quick = fuse?.pos === quiz.pos ? secondsLeft(fuse.at) : 0;
      if (quick > 0) setTimeout(() => setBanner(`Beat the fuse with ${quick} ${quick === 1 ? 'second' : 'seconds'} left!`), FLIGHT_MS + 200);
      const special = cheer({ run, fixing, afterMiss: lastMissed.current, best: record, questionsLeft: questionsLeft - 1, spotless: perfect, questions: exercises.length });
      if (!fixing) lastMissed.current = false;
      keepBestRun(run);
      if (place && !reduce) {
        play('fly');
        setTimeout(haptic.tap, FLIGHT_MS);
        const tip = lessonProgress(content, { phase, questionsDone: quiz.solved.length + 1, learnCards: cards.length, learnDone: cards.length }) / whole;
        launchSparks(spot, tip, Math.min(7, 3 + heatOf(run)));
        if (reached || flawless) letGo(flawless || run >= 10 ? 3 : run >= 5 ? 2 : 1, spot, tip);
      }
      const next = reached || fixing ? null : aim(run, questionsLeft - 1);
      setVerdict({ kind: 'right', title: special ?? pick(fixing ? FIXED : run >= 5 ? HOT : RIGHT), body: exercise.explanation ?? null, aim: next && { run, ...next }, struck: Boolean(reached || flawless) && !reduce });
      return;
    }
    lastMissed.current = true;
    if (combo >= 2 || moved < 0) play(combo >= 7 || moved <= -8 ? 'tumbleBig' : 'tumble', { wait: 0.24 });
    if (moved < 0 && !reduce) {
      flights.current += 1;
      setSpill({ id: flights.current, count: -moved });
    }
    if (!reduce) shake.set(withSequence(withTiming(-8 - heatOf(combo) * 2, { duration: 45 }), withTiming(7 + heatOf(combo) * 2, { duration: 60 }), withTiming(-4 - heatOf(combo), { duration: 60 }), withTiming(0, { duration: 70 })));
    setCombo(0);
    setTally({ ...tally, missed: miss(exercise.id), wrong: tally.wrong + (heartsAtRisk ? 1 : 0) });
    play('wrong');
    haptic.error();
    let body = exercise.explanation ?? null;
    if (exercise.kind === 'mcq' && response?.kind === 'mcq') {
      body = exercise.options.find((o) => o.id === response.optionId)?.misconception ?? body;
    }
    const safe = held ? held.banked : pays ? comboBonus(tally.bestCombo, rightFirst) : 0;
    setVerdict({ kind: 'wrong', title: firstEver ? 'Not quite, and no heart lost' : 'Not quite', lost: combo >= 5, body, note: `You'll get another go at the end.${moved < 0 ? ` ${-moved} XP spilled.` : ''}${(held || combo >= 3) && safe > 0 ? ` Your +${safe} XP is safe.` : ''}` });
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
    if (!isFixing(quiz)) setTrace(`${trace}s`);
    setCombo(0);
    setHintLine(null);
    setTally({ ...tally, missed: miss(exercise.id), skipped: tally.skipped + 1 });
    setVerdict({ kind: 'skip', title: "No problem. Here's the answer.", body: exercise.explanation ?? null });
  };

  const hint = () => {
    if (!exercise || verdict || tally.hintsUsed >= HINTS_PER_LESSON) return;
    const h = nextHint(exercise, response, memory);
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
    calmDown();
    // He gets his moment before anything else happens.
    if (moment && !moment.on) {
      setMoment({ ...moment, on: true });
      return;
    }
    carryOn();
  };
  const carryOn = () => {
    if (!isFixing(quiz) && playsPot && offerDue(trace, questionsLeft, mood.surprise === 'allIn')) {
      setOffering(true);
      return;
    }
    onward(trace);
  };
  const decided = (letter: 'B' | 'L') => {
    const now = trace + letter;
    setTrace(now);
    setOffering(false);
    onward(now);
  };

  const onward = (now: string) => {
    const next = nextQuestion(quiz);
    setQuiz(next);
    setResponse(null);
    setVerdict(null);
    setMoment(null);
    setMemory(NO_HINTS);
    setFuse(null);
    setBurst(null);
    setSpill(null);
    answered.current = null;
    top();
    if (quizDone(next)) goOn(`${firstTry} of ${exercises.length} right first time`);
    else if (reachedMistakes(next)) {
      play('fixMistakes');
      setFixIntro(true);
    } else {
      play('deal');
      arrive(next, now);
    }
  };

  // ── Leaving ───────────────────────────────────────────────────────────

  const leave = () => (taste ? taste.onQuit() : router.back());
  const askToLeave = () => {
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

  useBack(() => {
    // The score is on its way, or has its own button.
    if (closing || moment?.on || offering || surprise || counting || (save && save.status !== 'failed')) return;
    if (save) leave();
    else if (leaving !== null) stay();
    else askToLeave();
  });

  if (save && !closing) {
    return (
      <Finish bestCombo={tally.bestCombo}
        save={save}
        expectedXp={base}
        accuracy={exercises.length > 0 ? Math.round((firstTry / exercises.length) * 100) : null}
        perfect={perfect}
        isReview={isReview}
        pot={playsPot}
        rounds={exercises.length}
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
        <Animated.View entering={wild(ZoomIn)}>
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
    const view = (
      <CardStage value={cardStage}>
        <LearnCardView key={card} card={current} title={lesson.title ?? ''} goals={content.learn.whatYouWillLearn} onDone={cardDone} />
      </CardStage>
    );
    body = UNFRAMED.has(current.kind) ? view : <View style={styles.paper}>{view}</View>;
    button = cue ? { label: cue.label, onPress: cue.go } : { label: 'Continue', onPress: nextCard, disabled: !ready };
  } else if (phase === 'apply' && fixIntro) {
    stepKey = 'fix';
    body = (
      <View style={styles.fix}>
        <Tey act="fire" size={170} />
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
        {fuse?.pos === quiz.pos && <Fuse stopped={verdict !== null} />}
        <LessonPlace.Provider value={here}>
          <ExerciseView
            key={quiz.pos}
            ex={exercise}
            response={response}
            onChange={(r) => {
              answered.current = touched.current;
              setResponse(r);
            }}
             checked={verdict !== null} memory={memory} zap={strike?.id} />
        </LessonPlace.Provider>
        {hintLine && <TeySays act="hmm" line={hintLine} lineKey={`${tally.hintsUsed}-${hintLine}`} />}
      </View>
    );
    button = { label: 'Check', onPress: check, disabled: !isResponseComplete(exercise, response) };
  } else if (phase === 'apply') {
    // Reopened right after the last answer: nothing left to practice.
    stepKey = 'apply-done';
    body = <TeySays act="nice" line="Practice done. Not bad. Not bad at all." lineKey="done" />;
    button = { label: 'Continue', onPress: () => goOn() };
  } else if (phase === 'reflect' && reflectStep === 0) {
    stepKey = 'reflect-0';
    body = (
      <View style={styles.gap}>
        <TeyAsks act="hey" text="How does it feel?" />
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
            <TeyAsks act={enough(i) ? 'yes' : 'hmm'} text={q} />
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
  const follows = hintLine !== null || (phase === 'learn' && current.kind !== 'tryIt' && current.kind !== 'intro');
  const onGrow = (height: number) => {
    const was = grown.current.height;
    grown.current.height = height;
    // Right after a step arrives it's only finding its size.
    if (follows && height > was + 8 && Date.now() - grown.current.since > 450) scroll.current?.scrollToEnd({ animated: true });
  };

  const hintsLeft = HINTS_PER_LESSON - tally.hintsUsed;
  const asking = phase === 'apply' && exercise !== undefined && !fixIntro && verdict === null;

  const tone = PHASE_INK[phase];
  // A chat takes the whole room and brings its own bar, until it's over.
  const chatting = phase === 'learn' && !closing && current.kind === 'chat';
  const quietFoot = chatting && !doneCards.includes(card);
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
      <View style={[styles.bar, moment?.on && styles.above]}>
        <Tap sound={null} accessibilityRole="button" accessibilityLabel="Leave the lesson" hitSlop={6} disabled={closing} onPress={askToLeave} style={styles.close}>
          <Glyph name="close" size={26} color={color.textMuted} />
        </Tap>
        <RunBar value={progress} tone={tone} stations={stations} run={run} xp={pot === null ? null : pot - (moment?.gain ?? 0)} wait={flying ? FLIGHT_MS : 0} charge={charge} rainbow={phase === 'apply' && perfect && questionsLeft === 0 && run >= PERFECT_MIN} onPlace={setPlace} />
        {heartsAtRisk && lives !== undefined && <Hearts lives={lives} />}
      </View>
      {phase === 'apply' && !closing && <ComboStrip run={run} pot={held} />}

      <ScrollView ref={scroll} style={styles.flex} scrollEnabled={!chatting} contentContainerStyle={chatting ? styles.flex : [styles.content, (phase === 'learn' || closing) && styles.contentMiddle]} onLayout={(e) => setSpace(Math.round(e.nativeEvent.layout.height))} onContentSizeChange={(_, h) => onGrow(h)} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
        <Animated.View style={[phase === 'apply' && !closing && styles.grow, chatting && styles.flex, shaken]}>
          {!launching && (
            <Animated.View key={stepKey} entering={dealIn} exiting={dealOut} style={[phase === 'apply' && !closing && styles.grow, chatting && styles.flex, chatting && { maxHeight: space }]}>
              {body}
            </Animated.View>
          )}
        </Animated.View>
      </ScrollView>

      {banner && (
        <Animated.View entering={lively(FadeInUp)} exiting={FadeOutUp.duration(180)} style={[styles.banner, { top: insets.top + (phase === 'apply' ? 114 : 54), backgroundColor: tone }]} accessibilityLiveRegion="polite">
          <Txt size={17} weight="display" leading={1.2} color={color.white} maxFontSizeMultiplier={1.15}>
            {banner}
          </Txt>
        </Animated.View>
      )}

      {!closing && !quietFoot && (
      <View style={verdict?.kind === 'right' && heatOf(run) >= 3 && styles.ground}>
      {phase === 'apply' && !fixIntro && <FireLine heat={heatOf(run)} />}
      {verdict ? (
        <VerdictPanel verdict={verdict} bottom={insets.bottom} onNext={afterAnswer} />
      ) : (
        <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
          {asking && (
            <View style={styles.helpRow}>
              <Tap sound="hint" accessibilityRole="button" accessibilityLabel={`Hint, ${hintsLeft} left`} disabled={hintsLeft <= 0} onPress={hint} style={styles.help}>
                <Glyph name="bulb" size={22} color={hintsLeft > 0 ? color.amber : color.borderStrong} />
                <Txt size={15} weight="heavy" color={hintsLeft > 0 ? color.ink : color.textMuted}>
                  {hintsLeft}
                </Txt>
              </Tap>
              <Tap sound="skip" accessibilityRole="button" onPress={skip} style={styles.help}>
                <Txt size={15} weight="heavy" color={color.textSecondary}>
                  Skip
                </Txt>
              </Tap>
            </View>
          )}
          <Button tone={phase === 'apply' ? color.correct : color.brand} {...button} />
        </View>
      )}
      </View>
      )}

      {burst && <Burst key={`b${burst.id}`} at={burst.at} heat={burst.heat} kind={mood.spark} tone={color[mood.color]} worth={burst.worth} />}
      {spill && <Spill key={`s${spill.id}`} from={{ x: width - 60, y: insets.top + 82 }} floor={height} count={spill.count} />}

      {flight && <Flights key={flight.id} from={flight.from} to={flight.to} count={flight.count} />}
      {strike && <Strike key={`z${strike.id}`} power={strike.power} from={strike.from} via={strike.via} floor={height - insets.bottom - 66} />}
      {moment?.on && <Storm run={moment.run} rung={moment.rung} gain={moment.gain} news={moment.news} from={{ x: (place?.x ?? 0) + (place?.width ?? width) * Math.min(1, progress), y: place?.y ?? insets.top + 24 }} onLeave={carryOn} onDone={() => setMoment(null)} />}
      {offering && held && <Offer pot={held} last={questionsLeft === 1} onBank={() => decided('B')} onRide={() => decided('L')} />}
      {surprise && !launching && <SurpriseCard key={quiz.pos} kind={surprise.kind} line={surprise.line} onDone={surprised} />}
      {counting && gate && <Countdown tone={PHASE_INK[gate.to]} onDone={() => enter(gate.to)} />}

      {launching && (
        <Launch
          title={lesson.title ?? 'Your lesson'}
          names={parts.map((p) => PHASE_LABEL[p])}
          at={parts.indexOf(phase)}
          tone={tone}
          back={from && progress > 0.08 ? Math.round(progress * 100) : null}
          goals={opening && !from ? content.learn.whatYouWillLearn : []}
          upTo={pays ? base + (playsPot ? 0 : comboBonus(exercises.length, exercises.length)) + (exercises.length >= PERFECT_MIN ? PERFECT_BONUS_XP : 0) : null}
          onDone={() => setLaunching(false)}
        />
      )}

      {gate && (
        <Over tone={GATE_TONE[gate.to]} from={{ x: 0.5, y: 0.92 }}>
          <Stage tone={GATE_TONE[gate.to]} footer={<Button kind="inverted" tone={GATE_TONE[gate.to]} label={gate.to === 'apply' ? "I'm ready" : 'Continue'} onPress={() => (gate.to === 'apply' && !reduce ? setCounting(true) : enter(gate.to))} />}>
            <View style={styles.gate}>
              <TeyLine over line={gate.says} wait={900} />
              <Animated.View entering={wild(ZoomIn.delay(160))}>
                <OnPodium size={gateHero} tone={GATE_TONE[gate.to]} glow={color.white} still>
                  <Tey act={gate.to === 'reflect' ? 'hmm' : 'scheme'} size={gateHero} says={gate.says} wait={900} floating />
                </OnPodium>
              </Animated.View>
            </View>
            <Animated.View entering={lively(FadeInDown.delay(260))} style={styles.gateWords}>
              <Title size={50} tone={GATE_TONE[gate.to]}>
                {PHASE_LABEL[gate.to]}
              </Title>
              <Txt size={18} weight="bold" center color={color.white}>
                {gate.result ?? GATE_LINE[gate.to]}
              </Txt>
            </Animated.View>
            <Animated.View entering={lively(FadeInDown.delay(380))} style={styles.stops}>
              <Stops names={parts.map((p) => PHASE_LABEL[p])} at={parts.indexOf(gate.to)} tone={GATE_TONE[gate.to]} />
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

      <Sheet open={outOfHearts} onBack={quit} label="Out of hearts">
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
    if (lives < before.current && !reduce) scale.value = withSequence(withTiming(1.35, { duration: 90 }), withSpring(1, WILD));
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
  /** The live wire stays on top of the show it's feeding. */
  above: { zIndex: 12 },
  bar: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  close: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -6 },
  hearts: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32, flexGrow: 1 },
  contentMiddle: { justifyContent: 'center' },
  grow: { flexGrow: 1 },
  question: { flexGrow: 1, gap: 18 },
  paper: { borderRadius: 28, backgroundColor: color.white, padding: 22, ...shadow(color.ink, 0.07, 20, 8) },
  fix: { alignItems: 'center', gap: 12, paddingTop: 72 },
  scenario: { borderRadius: 20, backgroundColor: color.white, padding: 16 },
  foot: { paddingHorizontal: 20, paddingTop: 14, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: color.white },
  // The flames never stand on thin air while the panel slides up.
  ground: { borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: color.correctBg },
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
