/**
 * Everything before the app knows you: one unbroken shot. First the app plays
 * itself; then Tey steps in and the questions rise, every answer planted in
 * the world behind them, with screens that show between the ones that ask.
 * It only makes a sound after the first tap.
 */
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BackHandler, Keyboard, Platform, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight, FadeInUp, FadeOut, FadeOutDown, FadeOutLeft, FadeOutUp, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { readLessonContent } from '@/lib/lesson/content';
import { defaultGoalFor, goalById } from '@/lib/onboarding/goals';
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
import { Demo } from '~/components/onboarding/Demo';
import { JumpArt, Option } from '~/components/onboarding/Option';
import { Able, Crew, Race } from '~/components/onboarding/Scenes';
import { PressFace } from '~/components/PressFace';
import { Stay } from '~/components/Stay';
import type { Act } from '~/components/Tey';
import { TestRun } from '~/components/test/TestRun';
import { BrandTile, hasBrand } from '~/components/brand/BrandTile';
import { SOURCES, track } from '~/lib/onboardingTrack';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { Bubble } from '~/components/world/Bubble';
import { World } from '~/components/world/World';
import { api } from '~/lib/api';
import { useBack } from '~/lib/back';
import { haptic } from '~/lib/haptics';
import { cardsFor, warmEngines } from '~/lib/lesson';
import { answersForServer, claimFor, goalsForTopic, LEVELS, PACES, plantedBy, readOnboarding, saveOnboarding, STEPS, tasteOf, TIMES, useCatalog, useFirstLesson, type Answers, type Step } from '~/lib/onboarding';
import { useSession } from '~/lib/session';
import { useMusic } from '~/lib/music';
import { rememberJoined } from '~/lib/pro';
import { askToRemind, rememberHour } from '~/lib/reminders';
import { play } from '~/lib/sounds';
import { landing, useWelcomeTest, type Outcome } from '~/lib/testOut';
import { calm, CALM } from '~/theme/motion';
import { skyNow } from '~/theme/sky';
import { color } from '~/theme/tokens';

const BUTTON = 58;

const PROGRESS_STEPS: Step[] = STEPS.slice(1);
const SPRING = { damping: 21, stiffness: 150, mass: 0.9 } as const;

/** How much of the screen's foot the keyboard covers. Android counts from the top of its own buttons, so those are added back. */
function useKeyboardHeight(buttons: number) {
  const [h, setH] = useState(0);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const up = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) => setH(e.endCoordinates.height + (ios ? 0 : buttons)));
    const down = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setH(0));
    return () => {
      up.remove();
      down.remove();
    };
  }, [buttons]);
  return h;
}

const day = (d: Date) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

export default function Welcome() {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const { begin } = useSession();
  const keyboard = useKeyboardHeight(insets.bottom);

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
  const [leaving, setLeaving] = useState(false);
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
    // The likeliest answer is already picked: one tap to go on, one to change it.
    setA((h) => (to === 'goal' ? { ...h, goal: h.goal ?? defaultGoalFor(h.course?.category).id } : to === 'level' ? { ...h, level: h.level ?? 'new' } : to === 'pace' ? { ...h, pace: h.pace ?? '10', time: h.time ?? 'evening', remind: h.remind ?? true } : h));
    setStep(to);
    if (!backwards) setHop((n) => n + 1);
  }, []);
  const next = () => {
    const picked: Partial<Record<Step, string | undefined>> = { source: a.source, goal: a.goal, level: a.level, pace: a.pace, plan: 'true' };
    answered(step, picked[step]);
    move(STEPS[STEPS.indexOf(step) + 1]);
  };
  const goBack = () => {
    if (!login) track(step, 'BACK');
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
    setTimeout(() => play('plant'), 160);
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
  useMusic(onWelcome || (step === 'lesson' && lesson) || (step === 'test' && test) ? undefined : 'world');

  // Android's back button is the arrow on screen. Lessons and tests have their own; prizes wait for their button.
  const playing = (step === 'lesson' && lesson !== null) || (step === 'test' && test !== null);
  const winning = step === 'streak' || (step === 'gift' && a.claim !== undefined);
  const canGoBack = login || step !== 'save' || view !== 'signup';
  useBack(() => {
    if (onWelcome) setLeaving((v) => !v);
    else if (!winning) goBack();
  }, winning || onWelcome || (!playing && canGoBack));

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
        <Streak days={1} line={`You learned it and used it${hey}. Come back tomorrow for day 2.`} onDone={() => move(a.claim ? 'gift' : 'source')} />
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
          onDone={() => move('source')}
        />
      </>
    );
  }

  // ── What Tey says and what the sheet holds ──────────────────────────────
  const settled = STEPS.indexOf(step) >= STEPS.indexOf('pace');
  const sky = !login && settled && a.time ? (TIMES.find((t) => t.id === a.time)?.sky ?? now) : now;
  const planted = onWelcome || login ? undefined : plantedBy(a, topicArt);
  let line = '';
  let act: Act = 'hey';
  let body: ReactNode = null;
  let foot: ReactNode = null;

  if (login || step === 'save') {
    line = view === 'signup' ? `Your plan is ready${hey}! Save it so it's all here tomorrow.` : ACCOUNT_LINE[view];
    act = view === 'forgot' ? 'hmm' : view === 'signup' || view === 'sent' ? 'yes' : 'hey';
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
    line = category ? `${category}! Which one?` : "Hey. I'm Tey. What are we learning?";
    act = 'point';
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
          answer({ course, goal: fits.some((g) => g.id === a.goal) ? a.goal : undefined }, `${topicOf(course.title) ?? course.title}, huh? Good taste.`);
          // Long enough to see it land in the world.
          answered('learn', course.id);
          setTimeout(() => move('name'), 800);
        }}
      />
    );
  } else if (step === 'name') {
    line = 'What should I call you?';
    body = (
      <Animated.View entering={calm(FadeInDown.delay(80))}>
        <Field label="Your first name" value={a.name ?? ''} onChangeText={(t) => setA((h) => ({ ...h, name: t.slice(0, 40) }))} autoCapitalize="words" textContentType="givenName" autoComplete="given-name" returnKeyType="next" autoFocus onSubmitEditing={() => a.name?.trim() && next()} style={styles.name} />
      </Animated.View>
    );
    foot = (
      <View style={styles.pair}>
        <Tap
          accessibilityRole="button"
          sound="next"
          onPress={() => {
            setA((h) => ({ ...h, name: undefined }));
            next();
          }}
          style={styles.skip}
        >
          <Txt weight="heavy" size={16} color={color.textSecondary}>
            Skip
          </Txt>
        </Tap>
        <View style={styles.grow}>
          <Button sound="next" label="Continue" disabled={!a.name?.trim()} onPress={next} />
        </View>
      </View>
    );
  } else if (step === 'source') {
    line = `Last one${hey}! How did you find us?`;
    act = 'hmm';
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
            onPick={() => answer({ source: s.id }, s.id === 'friend' ? 'Your friend knows people. Me, for example.' : 'Interesting. Writing that down.')}
          />
        ))}
      </View>
    );
    foot = <Button sound="next" label="Continue" disabled={!a.source} onPress={next} />;
  } else if (step === 'race') {
    line = name ? `${name}. Good name. Every right answer moves you up.` : 'Every right answer moves you up the league.';
    act = 'fire';
    body = <Race name={name} />;
    foot = <Button sound="next" label="I'm in" onPress={next} />;
  } else if (step === 'crew') {
    line = "Bring friends. It's more fun when you beat someone you know.";
    act = 'hey';
    body = <Crew name={name} />;
    foot = <Button sound="next" label="Continue" onPress={next} />;
  } else if (step === 'able' && a.course) {
    line = `Here's what you'll be able to do${hey}!`;
    act = 'nice';
    body = <Able course={a.course} />;
    foot = <Button sound="next" label="I want that" onPress={next} />;
  } else if (step === 'goal') {
    line = `Why ${topic}${hey}?`;
    act = 'hmm';
    body = (
      <View style={styles.grid} accessibilityRole="radiogroup">
        {goalsForTopic(a.course?.category).map((g, i) => (
          <Option key={g.id} tile order={i} label={g.label} art={g.art as ArtName} on={a.goal === g.id} onPick={() => answer({ goal: g.id }, "Bold. It's on the mountain now, so you can't pretend you never said it.")} />
        ))}
      </View>
    );
    foot = <Button sound="next" label="Continue" disabled={!a.goal} onPress={next} />;
  } else if (step === 'level') {
    line = `How much ${topic} do you know?`;
    act = 'hmm';
    const reply = { new: "Planted. Don't make me water it alone.", some: "So you've done a bit. We'll see how much.", lots: "Oh, an expert. I'll be checking." };
    body = (
      <View style={styles.list} accessibilityRole="radiogroup">
        {LEVELS.map((l, i) => (
          <Option key={l.id} order={i} label={l.label} sub={l.sub} art={l.art} on={a.level === l.id} onPick={() => answer({ level: l.id }, reply[l.id])} />
        ))}
      </View>
    );
    foot = <Button sound="next" label="Continue" disabled={!a.level} onPress={next} />;
  } else if (step === 'pace') {
    line = `How much, and when${hey}?`;
    act = 'fire';
    const end = a.course && pace ? chapterOneFinish(a.course, pace.minutes) : null;
    const reply = { '5': 'Five minutes. No excuses, then.', '10': "Ten a day. I'll be counting.", '20': "Twenty? Someone's serious.", '30': 'Okay, legend.' };
    const replyTime = { morning: 'A morning person. Suspicious, but fine.', afternoon: "Afternoons. I'll keep mine free.", evening: 'Evenings. No falling asleep on me.', 'no-preference': "Whenever. I'll just be here. Waiting." };
    body = (
      <View style={styles.stack}>
        <View style={styles.four} accessibilityRole="radiogroup" accessibilityLabel="Minutes a day">
          {PACES.map((p) => (
            <Small key={p.id} art={p.art} big={String(p.minutes)} label="min" says={`${p.minutes} minutes a day`} on={a.pace === p.id} onPick={() => answer({ pace: p.id }, reply[p.id])} />
          ))}
        </View>
        <View style={styles.four} accessibilityRole="radiogroup" accessibilityLabel="Time of day">
          {TIMES.map((t) => (
            <Small key={t.id} art={t.art} label={t.label} says={t.label} on={a.time === t.id} onPick={() => answer({ time: t.id }, replyTime[t.id])} />
          ))}
        </View>
        <Tap
          feel="select"
          sound={a.remind ? 'toggleOff' : 'toggleOn'}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: a.remind }}
          accessibilityLabel="Remind me"
          onPress={() => setA((h) => ({ ...h, remind: !h.remind }))}
          style={styles.remind}
        >
          <Art name="bell" size={36} />
          <Txt size={16.5} weight="heavy" style={styles.grow}>
            Remind me
          </Txt>
          <View style={[styles.tick, a.remind && styles.ticked]}>{a.remind && <Glyph name="check" size={18} strokeWidth={4.4} color={color.white} />}</View>
        </Tap>
        {end && (
          <Animated.View key={a.pace} entering={calm(FadeInDown)} style={styles.finish}>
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
    foot = (
      <Button
        sound="next"
        label="Continue"
        onPress={() => {
          rememberHour(a.time);
          // The phone's own question, now that they've said yes to ours.
          if (a.remind) void askToRemind().then(next);
          else next();
        }}
      />
    );
  } else if (step === 'plan' || step === 'test' || step === 'lesson' || step === 'gift') {
    const when = TIMES.find((t) => t.id === a.time);
    const goal = goalById(a.goal);
    line = promised ? canTest ? `A promise is a promise${hey}. Shall we find where you start?` : `A promise is a promise${hey}. Your first lesson is ready.` : `Look at this plan${hey}. Now promise me. I remember things.`;
    act = 'yes';
    body = (
      <Animated.View entering={calm(FadeInDown.delay(60))} style={styles.ticket}>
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
      <Animated.View entering={calm(FadeInDown)} style={styles.gap}>
        {canTest && <Button tone={color.correct} label="Find my level" busy={!test && placement.error === undefined} onPress={() => (test ? move('test') : void placement.mutate())} />}
        <Button kind={canTest ? 'quiet' : 'solid'} tone={canTest ? color.brand : color.correct} label={canTest ? 'Start from lesson 1' : 'Start my first lesson'} busy={!lesson && first.error === undefined} onPress={() => (lesson ? move('lesson') : void first.mutate())} />
        <Tap accessibilityRole="button" onPress={() => move('save')} style={styles.later}>
          <Txt weight="heavy" size={15} center color={color.textSecondary}>
            {first.error !== undefined ? "The lesson didn't load. Save my plan for now" : 'Save my plan, lesson later'}
          </Txt>
        </Tap>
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

  return (
    <View style={styles.fill}>
      <StatusBar style={pale ? 'dark' : 'light'} />
      <World time={sky} act={act} says={line} bottom={landAt} headroom={headTop + headSize * 4.6} aside={!onWelcome} hop={hop} planted={planted} intro={from.step === 'welcome'} alone={onWelcome} />

      {onWelcome && (
        <>
          <Animated.View entering={reduce ? FadeIn : calm(FadeInDown.delay(120))} exiting={FadeOutUp.duration(160)} style={[styles.headline, { top: headTop }]}>
            <Txt size={headSize} weight="display" center leading={1.1} color={pale ? color.ink : color.white} maxFontSizeMultiplier={1.1} accessibilityRole="header">
              The fun way to learn{'\n'}real skills
            </Txt>
          </Animated.View>
          <Animated.View entering={reduce ? FadeIn : calm(FadeInUp.delay(220))} exiting={FadeOutDown.duration(160)} style={[styles.demo, { bottom: insets.bottom + BUTTON + 88 }]}>
            <Demo width={width} height={height - insets.bottom - BUTTON - 88 - headTop - headSize * 2.4 - 6} />
          </Animated.View>
          <Animated.View entering={reduce ? FadeIn : calm(FadeInUp.delay(320))} exiting={FadeOutDown.duration(180)} style={[styles.doors, { bottom: insets.bottom + 10 }]}>
            <Button
              label="Get started"
              sound="start"
              onPress={() => move('learn')}
            />
            <Tap
              accessibilityRole="button"
              sound="next"
              onPress={() => {
                setView('login');
                setLogin(true);
                setHop((n) => n + 1);
              }}
              style={styles.signIn}
            >
              <Txt size={16} weight="heavy" center color={pale ? color.brandDeep : color.white}>
                I already have an account
              </Txt>
            </Tap>
          </Animated.View>
          <Stay
            open={leaving}
            art="hourglass"
            title="Leaving before we start?"
            line="Your first lesson takes a few minutes, and you can try it before you sign up."
            stay="Show me"
            leave="Leave"
            onStay={() => {
              setLeaving(false);
              move('learn');
            }}
            onClose={() => setLeaving(false)}
            onLeave={() => {
              setLeaving(false);
              BackHandler.exitApp();
            }}
          />
        </>
      )}

      {!onWelcome && (
        <>
          <Animated.View entering={FadeIn.delay(160)} style={[styles.bar, { top: insets.top + 6 }]}>
            {canGoBack && (
              <Tap accessibilityRole="button" accessibilityLabel="Back" hitSlop={8} sound="back" onPress={goBack} style={styles.back}>
                <Glyph name="back" size={22} strokeWidth={3.4} color={color.ink} />
              </Tap>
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
              <Animated.View key={login ? 'login' : `${step}-${category ?? ''}`} style={styles.grow} entering={reduce || back ? FadeIn : calm(FadeInRight)} exiting={reduce ? FadeOut : FadeOutLeft.duration(110)}>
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

/** Four to a row: a drawing and a word or two. */
function Small({ art, big, label, says, on, onPick }: { art: ArtName; big?: string; label: string; says: string; on: boolean; onPick: () => void }) {
  return (
    <PressFace face={on ? color.selectBg : color.white} lip={on ? color.brand : color.border} border={on ? color.brand : color.border} radius={18} role="radio" label={says} state={{ checked: on }} feel="select" sound="select" onPress={onPick} containerStyle={styles.quarter} style={styles.small}>
      <JumpArt name={art} size={38} on={on} />
      {big && (
        <Txt size={24} weight="display" center leading={1} color={on ? color.brandDeep : color.ink} maxFontSizeMultiplier={1.05}>
          {big}
        </Txt>
      )}
      <Txt size={12.5} weight="heavy" center leading={1.15} numberOfLines={1} color={on ? color.brandDeep : color.textSecondary} maxFontSizeMultiplier={1.05}>
        {label}
      </Txt>
    </PressFace>
  );
}

function Held({ art, label, order }: { art: ArtName; label: string; order: number }) {
  return (
    <Animated.View entering={calm(FadeInDown.delay(160 + order * 80))} style={styles.heldItem}>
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
    v.set(withSpring(value, CALM));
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
  demo: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  doors: { position: 'absolute', left: 20, right: 20, gap: 4 },
  signIn: { minHeight: 46, alignItems: 'center', justifyContent: 'center' },
  four: { flexDirection: 'row', gap: 8 },
  quarter: { flex: 1 },
  small: { minHeight: 92, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 8, paddingHorizontal: 2 },
  remind: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, backgroundColor: color.section, paddingHorizontal: 14, minHeight: 58 },
  tick: { width: 30, height: 30, borderRadius: 10, borderWidth: 2.5, borderColor: color.borderStrong, alignItems: 'center', justifyContent: 'center' },
  ticked: { backgroundColor: color.correct, borderColor: color.correct },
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
