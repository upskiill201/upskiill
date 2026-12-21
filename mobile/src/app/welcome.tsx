/**
 * Everything before the app knows you: one unbroken shot. The sun comes up,
 * Tey lands on his hill, then steps aside as the questions rise, and every
 * answer is planted in the world behind them.
 */
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Keyboard, Platform, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight, FadeInUp, FadeOut, FadeOutDown, FadeOutLeft, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { readLessonContent } from '@/lib/lesson/content';
import { goalById } from '@/lib/onboarding/goals';
import { chapterOneFinish } from '@/lib/onboarding/v3/catalog';
import { topicOf } from '@/lib/onboarding/v3/lines';
import { Art, topicArt, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { Gift } from '~/components/celebrate/Gift';
import { Streak } from '~/components/celebrate/Streak';
import { Confetti } from '~/components/Confetti';
import { Field } from '~/components/Field';
import { Glyph } from '~/components/Glyph';
import { LessonPlayer } from '~/components/lesson/LessonPlayer';
import { Account, ACCOUNT_LINE, type AccountView } from '~/components/onboarding/Account';
import { HoldButton } from '~/components/onboarding/HoldButton';
import { Learn } from '~/components/onboarding/Learn';
import { Option } from '~/components/onboarding/Option';
import type { TeyPose } from '~/components/Tey';
import { TestRun } from '~/components/test/TestRun';
import { BrandTile, hasBrand } from '~/components/brand/BrandTile';
import { SOURCES, track } from '~/lib/onboardingTrack';
import { Txt } from '~/components/Txt';
import { Bubble } from '~/components/world/Bubble';
import { SkillOrbit } from '~/components/world/SkillOrbit';
import { World } from '~/components/world/World';
import { api } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { cardsFor, warmEngines } from '~/lib/lesson';
import { answersForServer, claimFor, goalsForTopic, LEVELS, PACES, plantedBy, readOnboarding, saveOnboarding, STEPS, tasteOf, TIMES, useCatalog, useFirstLesson, type Answers, type Step } from '~/lib/onboarding';
import { useSession } from '~/lib/session';
import { useMusic } from '~/lib/music';
import { rememberJoined } from '~/lib/pro';
import { play } from '~/lib/sounds';
import { landing, useWelcomeTest, type Outcome } from '~/lib/testOut';
import { skyNow } from '~/theme/sky';
import { color, tint } from '~/theme/tokens';

/** Each is what a real Teyro course teaches; its picture comes to the front as it's named. */
const OUTCOMES: { art: ArtName; words: string }[] = [
  { art: 'code', words: 'write Python that really works' },
  { art: 'spark', words: 'put AI to work in your day' },
  { art: 'bubbles', words: 'negotiate without caving' },
  { art: 'badge', words: 'ace your next job interview' },
  { art: 'piggy', words: 'build a budget you actually keep' },
  { art: 'team', words: 'lead a team with confidence' },
  { art: 'mic', words: 'pitch any idea in 30 seconds' },
];
const ORBIT = OUTCOMES.map((o) => o.art);
const OUTCOME_MS = 2600;
const BUTTON = 58;

const PROGRESS_STEPS: Step[] = STEPS.slice(1);
const SPRING = { damping: 21, stiffness: 150, mass: 0.9 } as const;

function useKeyboardHeight() {
  const [h, setH] = useState(0);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const up = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) => setH(e.endCoordinates.height));
    const down = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setH(0));
    return () => {
      up.remove();
      down.remove();
    };
  }, []);
  return h;
}

const day = (d: Date) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

export default function Welcome() {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const { begin } = useSession();
  const keyboard = useKeyboardHeight();

  const [from] = useState(readOnboarding);
  const [step, setStep] = useState<Step>(from.step);
  const [a, setA] = useState<Answers>(from.answers);
  const [login, setLogin] = useState(false);
  const [view, setView] = useState<AccountView>('signup');
  const [category, setCategory] = useState<string | null>(null);
  const [reaction, setReaction] = useState<string | null>(null);
  const [hop, setHop] = useState(0);
  const [promised, setPromised] = useState(false);
  const [back, setBack] = useState(false);
  const [outcome, setOutcome] = useState(0);
  const [now] = useState(() => skyNow());

  const catalog = useCatalog();
  const first = useFirstLesson(a.course?.id);
  const lesson = useMemo(() => (first.data ? tasteOf(first.data.lesson) : null), [first.data]);

  /** Whoever knows some of it already can find their chapter instead of starting at lesson 1. */
  const canTest = Boolean(a.course?.placement) && a.level !== undefined && a.level !== 'new';
  const placement = useWelcomeTest(canTest ? a.course?.id : undefined);
  const test = canTest ? placement.test : null;

  // The questions are the time to load what the first lesson needs.
  useEffect(() => {
    if (!lesson) return;
    const { learn, apply } = readLessonContent(lesson);
    warmEngines(cardsFor(learn), apply.exercises);
  }, [lesson]);
  useEffect(() => saveOnboarding(step, a), [step, a]);

  // Teyro HQ's funnel: every screen seen, how long it took, what was picked (never the name).
  const shownAt = useRef(0);
  useEffect(() => {
    if (from.step !== 'welcome') track(from.step, 'RESUME');
  }, [from]);
  useEffect(() => {
    if (login) return;
    shownAt.current = Date.now();
    track(step, 'VIEW');
  }, [step, login]);
  const answered = (s: Step, value?: string) => track(s, 'ANSWER', { answer: value, ms: Date.now() - shownAt.current });

  const onWelcome = step === 'welcome' && !login;
  useEffect(() => {
    if (!onWelcome) return;
    const t = setInterval(() => setOutcome((n) => n + 1), OUTCOME_MS);
    return () => clearInterval(t);
  }, [onWelcome, outcome]);
  useEffect(() => {
    if (from.step !== 'welcome') return;
    // Tey's landing, felt.
    const t = setTimeout(() => {
      haptic.heavy();
      play('land');
    }, 640);
    return () => clearTimeout(t);
  }, [from]);

  // ── The sheet ───────────────────────────────────────────────────────────
  // Exactly as tall as what it holds, so a short question leaves more world.
  const [contentH, setContentH] = useState(0);
  const [footH, setFootH] = useState(0);
  const highest = Math.max(insets.top + 150, height * (step === 'learn' && !login ? 0.31 : 0.2));
  const top = onWelcome ? height : Math.round(Math.min(height * 0.62, Math.max(highest, height - contentH - footH)));
  const sheetY = useSharedValue(top);
  useEffect(() => {
    sheetY.set(reduce ? top : withSpring(top, SPRING));
  }, [top, reduce, sheetY]);
  const rise = useAnimatedStyle(() => ({ transform: [{ translateY: sheetY.get() }] }));

  // ── Moving ──────────────────────────────────────────────────────────────
  const move = useCallback((to: Step, backwards = false) => {
    Keyboard.dismiss();
    setBack(backwards);
    setReaction(null);
    // The next step's button, if it has one, reports its own height.
    setFootH(0);
    setStep(to);
    if (!backwards) setHop((n) => n + 1);
  }, []);
  const next = () => {
    const picked: Partial<Record<Step, string | undefined>> = { source: a.source, goal: a.goal, level: a.level, pace: a.pace, time: a.time, plan: 'true' };
    answered(step, picked[step]);
    haptic.press();
    play('next');
    move(STEPS[STEPS.indexOf(step) + 1]);
  };
  const goBack = () => {
    if (!login) track(step, 'BACK');
    haptic.tap();
    play('back');
    if (login) {
      if (view !== 'login') setView('login');
      else setLogin(false);
      return;
    }
    if (step === 'save') {
      if (view !== 'signup') setView('signup');
      return;
    }
    if (step === 'learn' && category) {
      setCategory(null);
      return;
    }
    move(STEPS[STEPS.indexOf(step) - 1], true);
  };
  const answer = (patch: Partial<Answers>, line: string) => {
    play('select');
    setTimeout(() => play('plant'), 240);
    setA((held) => ({ ...held, ...patch }));
    setReaction(line);
    setHop((n) => n + 1);
  };

  const topic = topicOf(a.course?.title) ?? a.course?.title ?? 'it';
  const name = a.name?.trim().split(/\s+/)[0];
  const hey = name ? `, ${name}` : '';
  const pace = PACES.find((p) => p.id === a.pace);

  /** The account is signed in: hand it everything, then open the app. */
  const settle = async (email: string) => {
    if (a.course && !login) {
      await api('/api/user-onboarding', { method: 'PUT', body: { schemaVersion: 3, currentStep: 0, answers: answersForServer(a) }, isAuthCall: true }).catch(() => undefined);
      await api(`/api/courses/${a.course.id}/enroll`, { method: 'POST', isAuthCall: true }).catch(() => undefined);
    }
    if (!login) track('save', 'SIGNUP');
    haptic.success();
    play('course');
    begin(email);
    // After begin, which empties the phone for the new learner.
    if (!login && a.course) rememberJoined({ goal: goalById(a.goal)?.phrase ?? null, course: a.course.title, tasted: a.taste !== undefined });
  };

  // The lesson brings its own music.
  useMusic((step === 'lesson' && lesson) || (step === 'test' && test) ? undefined : 'world');

  // ── Full-screen moments ─────────────────────────────────────────────────
  if (step === 'lesson' && a.course && lesson) {
    const afterLesson = async (taste: Answers['taste'], seconds: number) => {
      track('lesson', 'LESSON_DONE', { ms: seconds * 1000 });
      const done = { ...a, taste, placed: undefined };
      setA(done);
      move('streak');
      const claim = await claimFor(done, seconds);
      if (claim) setA((held) => ({ ...held, claim }));
    };
    return (
      <Animated.View entering={FadeInUp.duration(260)} style={styles.fill}>
        <StatusBar style="dark" />
        <LessonPlayer
          courseId={a.course.id}
          lesson={lesson}
          isReview={false}
          firstEver
          forgivingHearts
          stats={undefined}
          taste={{ onDone: (r) => void afterLesson({ right: r.right, questions: r.questions, bestCombo: r.bestCombo }, r.seconds), onQuit: () => {
              track('lesson', 'LESSON_EXIT');
              move('plan', true);
            } }}
        />
      </Animated.View>
    );
  }
  if (step === 'test' && a.course && test) {
    const place = async (o: Outcome) => {
      const first = test.units[0]?.sectionId;
      const target = o.targetSectionId ?? first;
      if (!target) return;
      const done: Answers = { ...a, taste: undefined, placed: { targetSectionId: target, chapter: landing(test, o).number, correct: o.correct, total: o.total } };
      const claim = await claimFor(done, 0);
      // Without it the result would be lost at sign-up, so it's worth asking again.
      if (!claim) throw new Error('not held');
      track('test', 'LESSON_DONE', { answer: String(landing(test, o).number) });
      setA({ ...done, claim });
    };
    return (
      <Animated.View entering={FadeInUp.duration(260)} style={styles.fill}>
        <TestRun test={test} course={a.course.title} continueLabel="Continue" onExit={() => {
            track('test', 'LESSON_EXIT');
            move('plan', true);
          }} onRecord={place} onContinue={() => move('gift')} />
      </Animated.View>
    );
  }
  if (step === 'streak') {
    return (
      <>
        <StatusBar style="light" />
        <Streak days={1} line={`You learned it and used it${hey}. Come back tomorrow for day 2.`} onDone={() => move(a.claim ? 'gift' : 'save')} />
      </>
    );
  }
  if (step === 'gift' && a.claim) {
    const { coins, streakFreezes } = a.claim.chest;
    return (
      <>
        <StatusBar style="light" />
        <Gift
          title={`A gift for you${hey}!`}
          prizes={[
            ...(coins > 0 ? [{ art: 'coin' as const, label: `+${coins} Coins` }] : []),
            ...(streakFreezes > 0 ? [{ art: 'ice' as const, label: `+${streakFreezes} streak ${streakFreezes === 1 ? 'freeze' : 'freezes'}` }] : []),
          ]}
          onDone={() => move('save')}
        />
      </>
    );
  }

  // ── What Tey says and what the sheet holds ──────────────────────────────
  const settled = STEPS.indexOf(step) >= STEPS.indexOf('time');
  const sky = !login && settled && a.time ? (TIMES.find((t) => t.id === a.time)?.sky ?? now) : now;
  const planted = onWelcome || login ? undefined : plantedBy(a, topicArt);
  let line = '';
  let pose: TeyPose = 'waving';
  let body: ReactNode = null;
  let foot: ReactNode = null;

  if (login || step === 'save') {
    line = view === 'signup' ? `Your plan is ready${hey}! Save it so it's all here tomorrow.` : ACCOUNT_LINE[view];
    pose = view === 'forgot' ? 'thinking' : view === 'signup' || view === 'sent' ? 'cheering' : 'waving';
    body = (
      <View style={styles.stack}>
        {view === 'signup' && !keyboard && (a.taste || a.placed) && (
          <View style={styles.held}>
            {a.placed ? <Held order={0} art="signpost" label={`Chapter ${a.placed.chapter}`} /> : <Held order={0} art="pace20" label="Day 1 streak" />}
            {a.claim && <Held order={1} art="coins" label={`${a.claim.chest.coins} Coins`} />}
            <Held order={2} art="calendar" label={`${pace?.minutes ?? 10} min a day`} />
          </View>
        )}
        <Account view={view} onView={setView} name={a.name} onboarding={login ? undefined : answersForServer(a)} onIn={settle} />
      </View>
    );
  } else if (step === 'learn') {
    line = category ? `${category}! Which one?` : "Hi, I'm Tey! What do you want to learn?";
    pose = 'pointing';
    body = (
      <Learn
        courses={catalog.data}
        failed={catalog.error !== undefined}
        onRetry={() => void catalog.mutate()}
        category={category}
        onCategory={setCategory}
        selected={a.course?.id}
        onPick={(course) => {
          const fits = goalsForTopic(course.category);
          answer({ course, goal: fits.some((g) => g.id === a.goal) ? a.goal : undefined }, `${topicOf(course.title) ?? course.title}, great choice!`);
          // Long enough to see it land in the world.
          answered('learn', course.id);
          setTimeout(() => move('name'), 800);
        }}
      />
    );
  } else if (step === 'name') {
    line = 'What should I call you?';
    body = (
      <Animated.View entering={FadeInDown.delay(80).springify().damping(17)}>
        <Field label="Your first name" value={a.name ?? ''} onChangeText={(t) => setA((h) => ({ ...h, name: t.slice(0, 40) }))} autoCapitalize="words" textContentType="givenName" autoComplete="given-name" returnKeyType="next" autoFocus onSubmitEditing={() => a.name?.trim() && next()} style={styles.name} />
      </Animated.View>
    );
    foot = (
      <View style={styles.pair}>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setA((h) => ({ ...h, name: undefined }));
            next();
          }}
          style={styles.skip}
        >
          <Txt weight="heavy" size={16} color={color.textSecondary}>
            Skip
          </Txt>
        </Pressable>
        <View style={styles.grow}>
          <Button label="Continue" disabled={!a.name?.trim()} onPress={next} />
        </View>
      </View>
    );
  } else if (step === 'source') {
    line = name ? `Nice to meet you, ${name}! How did you hear about Teyro?` : 'How did you hear about Teyro?';
    pose = 'thinking';
    body = (
      <View style={styles.grid} accessibilityRole="radiogroup">
        {SOURCES.map((s, i) => (
          <Option
            key={s.id}
            tile
            third
            order={i}
            label={s.label}
            media={hasBrand(s.id) ? <BrandTile id={s.id} size={46} /> : undefined}
            art={s.id === 'friend' ? 'friends' : s.id === 'other' ? 'planet' : undefined}
            on={a.source === s.id}
            onPick={() => answer({ source: s.id }, s.id === 'friend' ? 'Tell your friend I said hi!' : 'Thanks! Good to know.')}
          />
        ))}
      </View>
    );
    foot = <Button label="Continue" disabled={!a.source} onPress={next} />;
  } else if (step === 'goal') {
    line = `Why ${topic}?`;
    pose = 'thinking';
    body = (
      <View style={styles.grid} accessibilityRole="radiogroup">
        {goalsForTopic(a.course?.category).map((g, i) => (
          <Option key={g.id} tile order={i} label={g.label} art={g.art as ArtName} on={a.goal === g.id} onPick={() => answer({ goal: g.id }, "Love it. It's on the mountain top now!")} />
        ))}
      </View>
    );
    foot = <Button label="Continue" disabled={!a.goal} onPress={next} />;
  } else if (step === 'level') {
    line = `How much ${topic} do you know?`;
    pose = 'thinking';
    const reply = { new: "Planted! We'll grow it together.", some: "A good start. Let's water it!", lots: 'Impressive! Plenty more to grow.' };
    body = (
      <View style={styles.list} accessibilityRole="radiogroup">
        {LEVELS.map((l, i) => (
          <Option key={l.id} order={i} label={l.label} sub={l.sub} art={l.art} on={a.level === l.id} onPick={() => answer({ level: l.id }, reply[l.id])} />
        ))}
      </View>
    );
    foot = <Button label="Continue" disabled={!a.level} onPress={next} />;
  } else if (step === 'pace') {
    line = `How much time a day${hey}?`;
    pose = 'flame';
    const end = a.course && pace ? chapterOneFinish(a.course, pace.minutes) : null;
    const reply = { '5': 'Small and steady. That counts!', '10': 'Regular it is. Every day a bit!', '20': "Serious! You're going to fly.", '30': 'Intense! Okay, legend.' };
    body = (
      <View style={styles.list}>
        <View style={styles.grid} accessibilityRole="radiogroup">
          {PACES.map((p, i) => (
            <Option key={p.id} tile order={i} label={p.label} sub={`${p.minutes} min a day`} art={p.art} on={a.pace === p.id} onPick={() => answer({ pace: p.id }, reply[p.id])} />
          ))}
        </View>
        {end && (
          <Animated.View key={a.pace} entering={FadeInDown.springify().damping(14)} style={styles.finish}>
            <Art name="map" size={40} />
            <View style={styles.grow}>
              <Txt size={13} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
                You&apos;d finish Chapter 1 by
              </Txt>
              <Txt size={21} weight="display" leading={1.15} color={color.brandDeep} maxFontSizeMultiplier={1.15}>
                {day(end.date)}
              </Txt>
            </View>
          </Animated.View>
        )}
      </View>
    );
    foot = <Button label="Continue" disabled={!a.pace} onPress={next} />;
  } else if (step === 'time') {
    line = 'When do you like to learn? Watch the sky!';
    pose = 'pointing';
    const reply = { morning: 'Up with the sun. I like it!', afternoon: 'A bright break in the day!', evening: 'Golden hour. Beautiful!', 'no-preference': "Whenever suits you. I'll be up!" };
    body = (
      <View style={styles.grid} accessibilityRole="radiogroup">
        {TIMES.map((t, i) => (
          <Option key={t.id} tile order={i} label={t.label} sub={t.sub} art={t.art} on={a.time === t.id} onPick={() => answer({ time: t.id }, reply[t.id])} />
        ))}
      </View>
    );
    foot = <Button label="Continue" disabled={!a.time} onPress={next} />;
  } else if (step === 'plan' || step === 'test' || step === 'lesson' || step === 'gift') {
    const when = TIMES.find((t) => t.id === a.time);
    const goal = goalById(a.goal);
    line = promised ? canTest ? `It's a deal${hey}! Shall we find where you start?` : `It's a deal${hey}! Your first lesson is ready.` : `Look what we made${hey}! Shall we make it a promise?`;
    pose = 'cheering';
    body = (
      <Animated.View entering={FadeInDown.delay(60).springify().damping(15)} style={styles.ticket}>
        <View style={styles.ticketTop}>
          <Txt size={13} weight="heavy" caps color={color.onColorSoft} maxFontSizeMultiplier={1.1}>
            {name ? `${name}'s plan` : 'Your plan'}
          </Txt>
          <Txt size={25} weight="display" leading={1.12} color={color.white} numberOfLines={2} maxFontSizeMultiplier={1.15}>
            {goal?.label ?? a.course?.title}
          </Txt>
        </View>
        <View style={styles.perforation}>
          <View style={[styles.bite, styles.biteLeft]} />
          <View style={styles.dashes} />
          <View style={[styles.bite, styles.biteRight]} />
        </View>
        <View style={styles.ticketBottom}>
          <Fact art={planted?.topic ?? 'book'} label={topic} />
          <Fact art={pace?.art ?? 'pace10'} label={`${pace?.minutes ?? 10} min a day`} />
          <Fact art={when?.art ?? 'clock'} label={when?.label ?? 'Any time'} />
        </View>
      </Animated.View>
    );
    foot = promised ? (
      <Animated.View entering={FadeInDown.springify().damping(13)} style={styles.gap}>
        {canTest && <Button tone={color.correct} label="Find my level" busy={!test && placement.error === undefined} onPress={() => (test ? move('test') : void placement.mutate())} />}
        <Button kind={canTest ? 'quiet' : 'solid'} tone={canTest ? color.brand : color.correct} label={canTest ? 'Start from lesson 1' : 'Start my first lesson'} busy={!lesson && first.error === undefined} onPress={() => (lesson ? move('lesson') : void first.mutate())} />
        <Pressable accessibilityRole="button" onPress={() => move('save')} style={styles.later}>
          <Txt weight="heavy" size={15} center color={color.textSecondary}>
            {first.error !== undefined ? "The lesson didn't load. Save my plan for now" : 'Save my plan, lesson later'}
          </Txt>
        </Pressable>
      </Animated.View>
    ) : (
      <HoldButton
        label="Hold to promise"
        onDone={() => {
          haptic.success();
          play('promise');
          setPromised(true);
          setHop((n) => n + 1);
        }}
      />
    );
  }

  const headTop = insets.top + Math.max(12, height * 0.045);
  const headSize = width < 360 ? 26 : 31;
  const landAt = onWelcome ? height - insets.bottom - BUTTON * 2 - 44 : top + 34;
  const pale = sky === 'morning';
  const named = OUTCOMES[outcome % OUTCOMES.length];
  const canGoBack = login || step !== 'save' || view !== 'signup';

  return (
    <View style={styles.fill}>
      <StatusBar style={pale ? 'dark' : 'light'} />
      <World
        time={sky}
        pose={onWelcome ? 'welcome' : pose}
        bottom={landAt}
        headroom={headTop + headSize * 4.6}
        aside={!onWelcome}
        hop={hop}
        planted={planted}
        intro={from.step === 'welcome'}
        orbit={(half) => <SkillOrbit half={half} arts={ORBIT} front={outcome} shown={onWelcome} width={width} />}
      />

      {onWelcome && (
        <>
          <View style={[styles.headline, { top: headTop }]} accessible accessibilityRole="header" accessibilityLabel="A few minutes a day, and you'll learn real skills: coding, AI, money, career and more.">
            <Animated.View entering={reduce ? FadeIn : FadeInDown.delay(760).springify().damping(16)} exiting={FadeOutUp.duration(160)}>
              <Txt size={headSize} weight="display" center leading={1.12} color={pale ? color.ink : color.white} maxFontSizeMultiplier={1.1}>
                A few minutes a day,{'\n'}and you&apos;ll
              </Txt>
            </Animated.View>
            <View style={styles.rotating}>
              <Animated.View key={outcome} entering={reduce ? FadeIn : FadeInUp.delay(outcome === 0 ? 980 : 120).springify().damping(15).stiffness(190)} exiting={reduce ? FadeOut : FadeOutUp.duration(130)} style={styles.rotatingIn}>
                <Txt size={headSize + 3} weight="display" center leading={1.08} color={pale ? color.brandDeep : tint(color.gold, 62)} maxFontSizeMultiplier={1.1}>
                  {named.words}
                </Txt>
              </Animated.View>
            </View>
          </View>
          <Pressable
            accessible={false}
            style={[styles.spin, { top: height * 0.34, bottom: insets.bottom + BUTTON * 2 + 60 }]}
            onPress={() => {
              haptic.select();
              setOutcome((n) => n + 1);
              setHop((n) => n + 1);
            }}
          />
          <Animated.View entering={reduce ? FadeIn : FadeInUp.delay(1150).springify().damping(17)} exiting={FadeOutDown.duration(180)} style={[styles.doors, { bottom: insets.bottom + 14 }]}>
            <Button
              label="Get started"
              onPress={() => {
                play('start');
                move('learn');
              }}
            />
            <Button
              kind="inverted"
              label="I already have an account"
              onPress={() => {
                setView('login');
                setLogin(true);
                setHop((n) => n + 1);
              }}
            />
          </Animated.View>
        </>
      )}

      {!onWelcome && (
        <>
          <Animated.View entering={FadeIn.delay(160)} style={[styles.bar, { top: insets.top + 6 }]}>
            {canGoBack && (
              <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={8} onPress={goBack} style={styles.back}>
                <Glyph name="back" size={22} strokeWidth={3.4} color={color.ink} />
              </Pressable>
            )}
            {!login && <Progress value={(PROGRESS_STEPS.indexOf(step) + 1) / PROGRESS_STEPS.length} />}
          </Animated.View>
          <View pointerEvents="none" style={[styles.bubble, { top: insets.top + 60 }]}>
            <Bubble line={reaction ?? line} />
          </View>
        </>
      )}

      <Animated.View style={[styles.sheet, { height }, rise]}>
        {!onWelcome && (
          <View style={[styles.sheetIn, { height: height - top }]}>
            <View style={styles.clip}>
              <Animated.View key={login ? 'login' : `${step}-${category ?? ''}`} style={styles.grow} entering={reduce || back ? FadeIn : FadeInRight.springify().damping(20).stiffness(190)} exiting={reduce ? FadeOut : FadeOutLeft.duration(110)}>
                <ScrollView onContentSizeChange={(_, h) => setContentH(h)} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, !foot && { paddingBottom: insets.bottom + 24 + keyboard }]}>
                  {body}
                </ScrollView>
              </Animated.View>
            </View>
            {foot && <View key={login ? 'login' : step} onLayout={(e) => setFootH(e.nativeEvent.layout.height)} style={[styles.foot, { paddingBottom: keyboard ? keyboard + 10 : insets.bottom + 10 }]}>{foot}</View>}
          </View>
        )}
      </Animated.View>
      {promised && step === 'plan' && <Confetti pieces={50} top={0.3} />}
    </View>
  );
}

function Held({ art, label, order }: { art: ArtName; label: string; order: number }) {
  return (
    <Animated.View entering={FadeInDown.delay(160 + order * 80).springify().damping(13)} style={styles.heldItem}>
      <Art name={art} size={34} />
      <Txt size={13} weight="heavy" center leading={1.15} maxFontSizeMultiplier={1.15}>
        {label}
      </Txt>
    </Animated.View>
  );
}

function Fact({ art, label }: { art: ArtName; label: string }) {
  return (
    <View style={styles.fact}>
      <Art name={art} size={38} />
      <Txt size={13.5} weight="heavy" center leading={1.15} numberOfLines={2} maxFontSizeMultiplier={1.1}>
        {label}
      </Txt>
    </View>
  );
}

function Progress({ value }: { value: number }) {
  const v = useSharedValue(value);
  useEffect(() => {
    v.set(withSpring(value, { damping: 14, stiffness: 110 }));
  }, [value, v]);
  const fill = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, v.get() * 100))}%` }));
  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}>
      <Animated.View style={[styles.fillBar, fill]}>
        <View style={styles.shine} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: color.white, overflow: 'hidden' },
  clip: { flex: 1, overflow: 'hidden' },
  grow: { flex: 1 },
  gap: { gap: 4 },
  stack: { gap: 16 },
  list: { gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  headline: { position: 'absolute', left: 20, right: 20 },
  rotating: { height: 80, marginTop: 4 },
  rotatingIn: { position: 'absolute', left: 0, right: 0 },
  spin: { position: 'absolute', left: 0, right: 0 },
  doors: { position: 'absolute', left: 20, right: 20, gap: 10 },
  bar: { position: 'absolute', left: 16, right: 20, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 18, borderRadius: 9, padding: 3, backgroundColor: color.white },
  fillBar: { height: 12, borderRadius: 6, backgroundColor: color.correct, minWidth: 12 },
  shine: { position: 'absolute', top: 2.5, left: 6, right: 6, height: 3, borderRadius: 2, backgroundColor: color.gloss },
  bubble: { position: 'absolute', left: 136, right: 16 },
  sheet: { position: 'absolute', top: 0, left: 0, right: 0, borderTopLeftRadius: 34, borderTopRightRadius: 34, backgroundColor: color.white },
  sheetIn: { overflow: 'hidden', borderTopLeftRadius: 34, borderTopRightRadius: 34 },
  content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 16 },
  foot: { paddingHorizontal: 20, paddingTop: 8 },
  name: { fontSize: 22, minHeight: 64 },
  pair: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  skip: { minHeight: 52, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center' },
  later: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  finish: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 20, backgroundColor: color.band, paddingHorizontal: 16, paddingVertical: 10 },
  held: { flexDirection: 'row', gap: 8 },
  heldItem: { flex: 1, alignItems: 'center', gap: 4, borderRadius: 18, backgroundColor: color.band, paddingVertical: 10, paddingHorizontal: 4 },
  ticket: { borderRadius: 26, backgroundColor: color.band },
  ticketTop: { gap: 2, borderTopLeftRadius: 26, borderTopRightRadius: 26, backgroundColor: color.brand, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 18 },
  perforation: { height: 0, justifyContent: 'center' },
  bite: { position: 'absolute', width: 24, height: 24, borderRadius: 12, backgroundColor: color.white },
  biteLeft: { left: -12 },
  biteRight: { right: -12 },
  dashes: { marginHorizontal: 20, borderTopWidth: 2, borderStyle: 'dashed', borderColor: color.borderStrong },
  ticketBottom: { flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingVertical: 16 },
  fact: { flex: 1, alignItems: 'center', gap: 6 },
});
