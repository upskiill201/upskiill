'use client';

/**
 * Onboarding v3 (founder, 2026-10-22; Duolingo's order and look 2026-10-23).
 *
 *   welcome → "I want to learn…" → name → how did you hear →
 *   why → how much do you know → daily goal → what you'll get →
 *   reminder time → commit → (know some: jump-ahead hero → placement test)
 *   → gift chest for coming this far → save your progress
 *   (signup) → building your plan → Pro paywall → the app (straight
 *   into lesson 1, or the placed chapter).
 *
 * What keeps people going, all honest: a progress bar with a head start, Tey
 * typing every line to them by name with keyboard clicks, a sound and a
 * haptic on every tap, Teyro's own illustrations on every answer, music that
 * fills out as the bar fills, a real lesson within a couple of minutes,
 * rewards they can see and lose (nothing is saved before signup), exact
 * resume, and a "wait, don't go" sheet only when leaving would lose something.
 */

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSWRConfig } from 'swr';
import { loadPaywall, warmPaywallCode, warmPlans } from '@/lib/pro/warm';
import { useAudioContext } from '@/context/AudioContext';
import { lessonHref } from '@/hooks/useCourse';
import { ME_KEY } from '@/hooks/useMe';
import { identifyUser } from '@/lib/analytics';
import { playOnboardingCue, playTeyReaction } from '@/lib/audio/onboardingAudio';
import {
  setOnboardingMood,
  setOnboardingProgress,
  startOnboardingMusic,
  stopOnboardingMusic,
} from '@/lib/audio/onboardingMusic';
import { celebrationHaptic, playHaptic } from '@/lib/haptics';
import { courseHomeHref } from '@/lib/homeCourse';
import { defaultGoalFor, goalById, goalsForTopic } from '@/lib/onboarding/goals';
import type { Beat } from '@/lib/onboarding/dialogue/types';
import { fetchCatalog, type CatalogCourse } from '@/lib/onboarding/v3/catalog';
import {
  STEP_DEF,
  AFTER_PAYWALL,
  STEP_INDEX,
  TASTE_BEFORE_PAYWALL,
  TIME_OPTIONS,
  losesProgress,
  nextOf,
  prevOf,
  progressFor,
  type AnswersV3,
  type LessonPath,
  type StepId,
} from '@/lib/onboarding/v3/flow';
import { firstName, lineFor, reactionFor, teyArt, topicOf } from '@/lib/onboarding/v3/lines';
import { clearV3, furthestOf, loadV3, saveV3, type OnboardingV3State } from '@/lib/onboarding/v3/store';
import { resumeFromAccount } from '@/lib/onboarding/v3/resume';
import { flushOnboarding, trackOnboarding } from '@/lib/onboarding/v3/track';
import { CAMPAIGN_COURSE_SLUG, readCampaign } from '@/lib/acquisition/campaign';
import { clearClientSession } from '@/lib/user-cache';
import { markFirstSession } from '@/lib/awareness/firstSession';
import { Art } from '@/components/art/Art';
import { WelcomeStep } from './IntroSteps';
import { ChestStep, LessonStep, PlacementStep, requestGiftClaim } from './LessonSteps';
import { prefetchChest, prefetchCohort, prefetchStart } from '@/lib/onboarding/v3/prefetch';
import { buildsOf, headlineOutcome, isStory } from '@/lib/onboarding/v3/value';
import { CommitStep, OutcomeStep, PlanStep } from './MomentSteps';
import { LessonIntroStep, PlacementIntroStep, TasteDoneStep } from './PathSteps';
import { DailyStep, ExperienceStep, GoalStep, LearnStep, NameStep, SourceStep, TimeStep } from './QuestionSteps';
import { QuitSheet } from './QuitSheet';
import { SaveStep, type HeldReward } from './SaveStep';
import { CharacterStep, ClassStep } from './ProfileSteps';
import { AmbassadorStep } from './AmbassadorStep';
import { ambassadorApi } from '@/lib/ambassador';
import { Btn, Footer, Hero, Screen, TeyHero, TeyLine, TopBar, kitCss as css } from '@/components/kit/Kit';

// Its own chunk, fetched a few screens ahead: Stripe's script used to load
// with the very first onboarding screen.
const ProPaywall = dynamic(loadPaywall, {
  ssr: false,
  loading: () => <div className="h-[100dvh] bg-[var(--bg-page)]" aria-busy="true" />,
});

const TRANSITION_MS = 200;
const TEY = (pose: string) => `/User onbarding Assets/tey/${pose}.webp`;

/** Which soundtrack mood each step sits in. */
function moodFor(step: StepId) {
  if (step === 'taste-done' || step === 'chest' || step === 'save' || step === 'result') return 'reward' as const;
  if (step === 'plan' || step === 'paywall') return 'tension' as const;
  if (step === 'welcome') return 'intro' as const;
  return 'build' as const;
}

export default function OnboardingV3() {
  const router = useRouter();
  const { mutate: mutateSwr } = useSWRConfig();
  const { isMuted, toggleMute } = useAudioContext();
  const [state, setState] = useState<OnboardingV3State | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [busy, setBusy] = useState(false);
  const [reaction, setReaction] = useState<Beat | null>(null);
  const [catalog, setCatalog] = useState<CatalogCourse[] | null>(null);
  const [catalogError, setCatalogError] = useState(false);
  const [quitOpen, setQuitOpen] = useState(false);
  const [resumeShown, setResumeShown] = useState(false);
  const [pro, setPro] = useState(false);
  const viewedAt = useRef(Date.now());
  const musicStarted = useRef(false);
  const sentBackToPaywall = useRef(false);

  // ── Load (client only, so server and first client render agree) ─────────
  // Arriving from a course page (/onboarding?course=<id>&slug=<slug>): that
  // course is the answer to "I want to learn…", so that screen is skipped.
  const preset = useRef<{ courseId: string; slug: string | null } | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const courseId = q.get('course');
    if (courseId && /^[0-9a-f-]{36}$/i.test(courseId)) {
      const slug = q.get('slug');
      preset.current = { courseId, slug: slug && /^[a-z0-9-]{1,120}$/i.test(slug) ? slug : null };
      window.history.replaceState(null, '', '/onboarding');
    }
    let loaded = loadV3();
    // Sent back by OnboardingGate: signed up, never took the trial. With no
    // progress on this device (cleared, or another device), pick up from the
    // account's own copy of the answers, so they land back on the way to the
    // paywall instead of replaying the whole flow.
    // (The URL is tidied only once the answer is in: in development React
    // runs this effect twice, and the second run must still see ?resume=1.)
    if (q.get('resume') === '1') {
      if (loaded.signedUp) {
        window.history.replaceState(null, '', '/onboarding');
      } else {
        const local = loaded;
        void resumeFromAccount(local).then((s) => {
          window.history.replaceState(null, '', '/onboarding');
          if (s) saveV3(s);
          setState(s ?? local);
        });
        return;
      }
    }
    // Only a learner who hasn't picked a course yet takes the preset.
    if (preset.current && STEP_INDEX[loaded.step] <= STEP_INDEX.learn) {
      loaded = { ...loaded, answers: { ...loaded.answers, courseId: preset.current.courseId } };
      saveV3(loaded);
    } else {
      preset.current = null;
    }
    setState(loaded);
    // Every "Get started" button now lands here directly (no /start screen to
    // sort people first, 2026-12-10). Someone already signed up who taps it
    // goes home, checked while the splash plays; a fresh visitor never waits.
    if (!loaded.signedUp && STEP_INDEX[loaded.step] <= STEP_INDEX.welcome) {
      void fetch('/api/auth/me', { credentials: 'include' })
        .then((r) => (r.ok ? r.json() : null))
        .then((me: { onboarding?: { complete?: boolean } | null } | null) => {
          if (me && (!me.onboarding || me.onboarding.complete)) router.replace('/dashboard');
        })
        .catch(() => undefined);
    }
    const away = Date.now() - new Date(loaded.lastSeen).getTime();
    if (STEP_INDEX[loaded.step] > STEP_INDEX.learn && !loaded.completedAt && away > 5 * 60 * 1000) {
      setResumeShown(true);
      trackOnboarding(loaded.anonymousId, loaded.step, 'RESUME', { stepIndex: STEP_INDEX[loaded.step] });
    }
  }, []);

  const step = state?.step ?? 'welcome';
  const def = STEP_DEF[step];
  const answers = useMemo(() => state?.answers ?? {}, [state?.answers]);
  const path = answers.path;
  const course = useMemo(() => catalog?.find((c) => c.id === answers.courseId) ?? null, [catalog, answers.courseId]);
  const topic = topicOf(course?.title) ?? 'it';
  const minutes = Number(answers.dailyCommitment ?? 10);
  const goal = goalById(answers.goal);
  const name = firstName(answers.name) ?? undefined;

  const update = useCallback((fn: (s: OnboardingV3State) => OnboardingV3State) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = fn(prev);
      saveV3(next);
      return next;
    });
  }, []);

  // The catalog is the first question now, so it loads straight away.
  useEffect(() => {
    if (!state || catalog || catalogError) return;
    fetchCatalog()
      .then(setCatalog)
      .catch(() => setCatalogError(true));
  }, [state, catalog, catalogError]);

  // The preset course: skip "I want to learn…" once the catalog confirms it;
  // a course that isn't onboarding-ready goes to the plain sign-up instead.
  useEffect(() => {
    const p = preset.current;
    if (!p || !catalog || !state) return;
    const c = catalog.find((x) => x.id === p.courseId);
    if (!c) {
      preset.current = null;
      router.replace(p.slug ? `/signup?course=${encodeURIComponent(p.slug)}` : '/signup');
      return;
    }
    if (step !== 'learn') return;
    preset.current = null;
    update((s) => ({ ...s, answers: { ...s.answers, courseId: c.id, category: c.category } }));
    go(nextOf('learn', state.answers.path));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalog, step, state?.anonymousId]);

  // Campaign visitors (e.g. /money → Make Money Work for You) find their
  // course already selected on "I want to learn…": one tap on Continue.
  useEffect(() => {
    if (!catalog || !state || answers.courseId || STEP_INDEX[step] > STEP_INDEX.learn) return;
    const slug = CAMPAIGN_COURSE_SLUG[readCampaign()?.campaign ?? ''];
    const c = slug ? catalog.find((x) => x.slug === slug) : undefined;
    if (c) update((s) => ({ ...s, answers: { ...s.answers, courseId: c.id, category: c.category } }));
  }, [catalog, state, answers.courseId, step, update]);

  // "Why are you learning X?" opens with the obvious goal for that topic
  // already picked (founder, 2026-12-13), so Continue works at once. A goal
  // from another topic (they went back and changed course) is replaced.
  useEffect(() => {
    if (step !== 'goal' || !course) return;
    const options = goalsForTopic(course.category);
    if (answers.goal && options.some((o) => o.id === answers.goal)) return;
    const pick = defaultGoalFor(course.category).id;
    update((s) => ({ ...s, answers: { ...s.answers, goal: pick } }));
  }, [step, course, answers.goal, update]);

  // Analytics: one VIEW per screen.
  useEffect(() => {
    if (!state) return;
    trackOnboarding(state.anonymousId, step, 'VIEW', {
      stepIndex: STEP_INDEX[step],
      ...(state.flow ? { answerKey: 'flow', answerValue: state.flow } : {}),
    });
    viewedAt.current = Date.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, state?.anonymousId]);

  // Music follows the journey; the lesson and the test bring their own. It
  // keeps playing while they load and hands over once they're on screen
  // (handOverMusic), so the wait never falls silent.
  useEffect(() => {
    if (!musicStarted.current) return;
    if (step === 'lesson' || step === 'placement') return;
    startOnboardingMusic(moodFor(step));
    setOnboardingMood(moodFor(step));
    setOnboardingProgress(progressFor(step, path));
  }, [step, path]);
  useEffect(() => () => stopOnboardingMusic(0.4), []);
  const handOverMusic = useCallback(() => stopOnboardingMusic(0.5), []);

  // Lesson 1 and the placement test load the moment the course is known, a
  // dozen screens before either opens, so neither keeps the learner waiting.
  useEffect(() => {
    if (!course) return;
    prefetchStart(course);
    // The chest's engine and art too, a dozen screens before it opens.
    prefetchChest();
  }, [course]);

  // The paywall's code from the promise on, its prices from signup on.
  useEffect(() => {
    if (STEP_INDEX[step] >= STEP_INDEX.commit) warmPaywallCode();
    if (state?.signedUp) warmPlans();
    // The class they meet right after.
    if (step === 'paywall') prefetchCohort(mutateSwr);
    // Where they land once the trial starts.
    if (STEP_INDEX[step] >= STEP_INDEX.paywall && course && path !== 'placement') router.prefetch(lessonHref(course.id, 0, course.firstLesson.id));
  }, [step, state?.signedUp, course, path, router, mutateSwr]);

  // The gift for coming this far: a single-use claim, paid into the account
  // at signup. The taste lesson and the placement test bring their own claim;
  // this covers anyone who reached the chest without one.
  const claimToken = state?.answers.lesson?.claimToken;
  const giftAsked = useRef(false);
  // The taste lesson's claim is saved behind its win screen; until it lands
  // the chest waits for it rather than asking for a second one.
  const [tasteClaimPending, setTasteClaimPending] = useState(false);
  useEffect(() => {
    if (step !== 'chest' || !course || claimToken || tasteClaimPending || giftAsked.current) return;
    giftAsked.current = true;
    void requestGiftClaim(course).then((claim) => {
      if (state) {
        trackOnboarding(state.anonymousId, 'chest', 'ANSWER', {
          stepIndex: STEP_INDEX.chest,
          answerKey: 'gift',
          answerValue: claim ? 'claimed' : 'failed',
        });
      }
      if (!claim) {
        giftAsked.current = false;
        return;
      }
      update((s) => ({
        ...s,
        rewards: { lessonXp: 0, chestCoins: claim.chest.coins, streakFreezes: claim.chest.streakFreezes },
        answers: {
          ...s.answers,
          lesson: { courseId: course.id, lessonId: course.firstLesson.id, claimToken: claim.claimToken, done: false },
        },
      }));
    });
  }, [step, course, claimToken, tasteClaimPending, update]);

  // Leaving the tab after earning something they'd lose: the browser's own prompt.
  const hasProgress = !!state && losesProgress(step) && !state.signedUp;
  useEffect(() => {
    if (!hasProgress) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [hasProgress]);

  // ── Navigation ────────────────────────────────────────────────────────────
  const go = useCallback(
    (next: StepId, dir: 1 | -1 = 1) => {
      setBusy(true);
      setDirection(dir);
      setReaction(null);
      update((s) => ({ ...s, step: next, furthest: furthestOf(s.furthest, next) }));
      window.scrollTo({ top: 0 });
      window.setTimeout(() => setBusy(false), TRANSITION_MS);
    },
    [update],
  );

  /**
   * Through the paywall. The server hears it at once, so someone who pays and
   * closes the tab is never held up by the last screens; `enter` asks again.
   */
  const pastPaywall = () => {
    if (state) void syncServer(true, { ...state, step: 'enter' });
    update((s) => ({ ...s, pastPaywall: true }));
    go(AFTER_PAYWALL[0]);
  };

  const startMusic = () => {
    if (musicStarted.current) return;
    musicStarted.current = true;
    startOnboardingMusic('intro');
  };

  const advance = useCallback(
    (from: StepId = step, s: OnboardingV3State | null = state) => {
      if (!s || busy) return;
      const key = STEP_DEF[from].answerKey;
      const value = key ? s.answers[key] : undefined;
      // Personal answers (name) never leave the device as analytics.
      trackOnboarding(s.anonymousId, from, 'ANSWER', {
        stepIndex: STEP_INDEX[from],
        ms: Date.now() - viewedAt.current,
        ...(key && key !== 'name' && typeof value !== 'object' ? { answerKey: String(key), answerValue: String(value) } : {}),
      });
      // HQ: did they keep the pre-picked goal or choose another?
      if (from === 'goal') {
        const picked = s.answers.goal;
        const cat = catalog?.find((c) => c.id === s.answers.courseId)?.category;
        trackOnboarding(s.anonymousId, from, 'ANSWER', {
          stepIndex: STEP_INDEX[from],
          answerKey: 'goalDefault',
          answerValue: picked === defaultGoalFor(cat).id ? 'kept' : 'changed',
        });
      }
      playOnboardingCue('continue');
      playHaptic('light');
      go(nextOf(from, s.answers.path));
    },
    [step, state, busy, go, catalog],
  );

  const back = useCallback(() => {
    if (!state) return;
    playHaptic('light');
    playOnboardingCue('back');
    // Skipped lesson 1: there's nothing to lose yet, so Back on the save
    // screen returns to where they skipped it.
    if (step === 'save' && !state.signedUp && !state.answers.lesson && !state.answers.placement) {
      trackOnboarding(state.anonymousId, step, 'BACK', { stepIndex: STEP_INDEX[step] });
      go(path === 'placement' ? 'placement-intro' : TASTE_BEFORE_PAYWALL ? 'lesson-intro' : 'commit', -1);
      return;
    }
    // After the lesson or test, going back would mean losing it: ask instead.
    if (losesProgress(step) && !state.signedUp) {
      setQuitOpen(true);
      playOnboardingCue('quitWarn');
      trackOnboarding(state.anonymousId, step, 'QUIT_PROMPT', { stepIndex: STEP_INDEX[step] });
      return;
    }
    if (def.postSignup || def.afterPaywall) return;
    trackOnboarding(state.anonymousId, step, 'BACK', { stepIndex: STEP_INDEX[step] });
    const prev = prevOf(step, path);
    go(prev, -1);
  }, [state, step, def, path, go]);

  const answer = useCallback(
    <K extends keyof AnswersV3>(key: K, value: AnswersV3[K], reactValue?: string) => {
      update((s) => ({ ...s, answers: { ...s.answers, [key]: value } }));
      playOnboardingCue('optionSelect');
      playHaptic('selection');
      if (reactValue !== undefined && state) {
        const b = reactionFor(step, reactValue, { ...answers, [key]: value });
        if (b) {
          setReaction(b);
          playTeyReaction(b.poseFamily);
        }
      }
    },
    [update, state, step, answers],
  );

  /**
   * Server copy of the answers (after signup only; before, there is no account).
   * Resolves to whether the server counts onboarding as complete, or null
   * when the sync failed.
   */
  const syncServer = useCallback(
    async (complete = false, s: OnboardingV3State | null = state): Promise<boolean | null> => {
      if (!s) return null;
      return fetch('/api/user-onboarding', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemaVersion: 3,
          currentStep: STEP_INDEX[s.step],
          answers: s.answers,
          ...(complete ? { onboardingComplete: true } : {}),
        }),
      })
        .then(async (r) => (r.ok ? !!((await r.json()) as { onboardingComplete?: boolean }).onboardingComplete : null))
        .catch(() => null);
    },
    [state],
  );

  if (!state) return <div className="h-[100dvh] bg-[var(--bg-page)]" aria-busy="true" />;

  const quitSheet = (
    <QuitSheet
      open={quitOpen}
      hasProgress={hasProgress || step === 'lesson' || step === 'placement'}
      onStay={() => {
        setQuitOpen(false);
        trackOnboarding(state.anonymousId, step, 'QUIT_STAY');
      }}
      onLeave={(reason) => {
        trackOnboarding(state.anonymousId, step, 'QUIT', { reason: reason ?? undefined });
        setQuitOpen(false);
        if (step === 'lesson') return go('lesson-intro', -1);
        if (step === 'placement') return go('placement-intro', -1);
        stopOnboardingMusic(0.3);
        router.push('/');
      }}
    />
  );

  // ── Full-screen steps ─────────────────────────────────────────────────────
  if (step === 'welcome') {
    return (
      <WelcomeStep
        onStart={() => {
          startMusic();
          go(nextOf('welcome', path));
        }}
        onLogin={() => {
          // Not a drop-off: they already have an account (Teyro HQ leaves
          // these out of "stopped here").
          trackOnboarding(state.anonymousId, step, 'ANSWER', {
            stepIndex: STEP_INDEX[step],
            ms: Date.now() - viewedAt.current,
            answerKey: 'login',
            answerValue: 'welcome',
          });
          flushOnboarding();
          router.push('/login?mode=signin');
        }}
      />
    );
  }

  if (step === 'lesson' && course) {
    return (
      <>
        <LessonStep
          course={course}
          onReady={handOverMusic}
          onStart={(lessonId) => {
            trackOnboarding(state.anonymousId, step, 'LESSON_START', {
              stepIndex: STEP_INDEX[step],
            });
            update((s) => ({
              ...s,
              answers: {
                ...s.answers,
                lesson: { courseId: course.id, lessonId },
              },
            }));
          }}
          onQuit={() => {
            trackOnboarding(state.anonymousId, step, 'LESSON_EXIT', {
              stepIndex: STEP_INDEX[step],
            });
            setQuitOpen(true);
          }}
          onDone={(r) => {
            trackOnboarding(state.anonymousId, step, 'LESSON_DONE', {
              stepIndex: STEP_INDEX[step],
              ms: Date.now() - viewedAt.current,
              answerKey: 'right',
              answerValue: `${r.right}/${r.questions}`,
            });
            const t = {
              questions: r.questions,
              right: r.right,
              bestCombo: r.bestCombo,
            };
            setTasteClaimPending(true);
            update((s) => ({
              ...s,
              answers: {
                ...s.answers,
                lesson: { courseId: course.id, lessonId: r.lessonId, done: false, taste: t },
              },
            }));
            musicStarted.current = true;
            go('taste-done');
          }}
          onClaim={(claim) => {
            setTasteClaimPending(false);
            // No claim (offline, server error): the gift chest asks for its own.
            if (!claim) return;
            update((s) => ({
              ...s,
              rewards: { lessonXp: claim.lessonXp, chestCoins: claim.chest.coins, streakFreezes: claim.chest.streakFreezes },
              answers: { ...s.answers, lesson: { ...s.answers.lesson, claimToken: claim.claimToken } },
            }));
          }}
        />
        {quitSheet}
      </>
    );
  }

  if (step === 'taste-done') {
    const t = answers.lesson?.taste ?? { right: 0, questions: 0, bestCombo: 0 };
    return (
      <>
        <Screen
          stepKey={step}
          direction={direction}
          center
          footer={
            <Footer>
              <Btn variant="green" onClick={() => go('chest')}>
                Continue
              </Btn>
            </Footer>
          }
        >
          <TasteDoneStep
            right={t.right}
            questions={t.questions}
            bestCombo={t.bestCombo}
            name={name}
          />
        </Screen>
        {quitSheet}
      </>
    );
  }

  if (step === 'placement' && course) {
    return (
      <>
        <PlacementStep
          course={course}
          onReady={handOverMusic}
          onExit={() => {
            trackOnboarding(state.anonymousId, step, 'LESSON_EXIT', { stepIndex: STEP_INDEX[step] });
            setQuitOpen(true);
          }}
          onPlaced={({ claim, placement }) => {
            trackOnboarding(state.anonymousId, step, 'LESSON_DONE', {
              stepIndex: STEP_INDEX[step],
              ms: Date.now() - viewedAt.current,
              answerKey: 'placedChapter',
              answerValue: String(placement.chapter),
            });
            update((s) => ({
              ...s,
              rewards: claim ? { lessonXp: 0, chestCoins: claim.chest.coins, streakFreezes: claim.chest.streakFreezes } : s.rewards,
              answers: {
                ...s.answers,
                placement,
                lesson: { courseId: course.id, lessonId: course.firstLesson.id, claimToken: claim?.claimToken, done: false },
              },
            }));
            musicStarted.current = true;
            go('chest');
          }}
        />
        {quitSheet}
      </>
    );
  }

  if (step === 'chest') {
    return (
      <>
        <ChestStep
          name={name}
          onOpened={(taps) =>
            trackOnboarding(state.anonymousId, step, 'ANSWER', {
              stepIndex: STEP_INDEX[step],
              ms: Date.now() - viewedAt.current,
              answerKey: 'chest',
              answerValue: `opened:${taps}`,
            })
          }
          coins={state.rewards?.chestCoins ?? 20}
          streakFreezes={state.rewards?.streakFreezes ?? 1}
          onContinue={() => go('save')}
        />
        {quitSheet}
      </>
    );
  }

  if (step === 'character') {
    return <CharacterStep direction={direction} name={name} onDone={() => go(nextOf('character', path))} />;
  }

  if (step === 'class') {
    return <ClassStep direction={direction} courseTitle={course?.title} onDone={() => go(nextOf('class', path))} />;
  }

  if (step === 'plan') {
    const when = TIME_OPTIONS.find((t) => t.id === answers.preferredTime)?.label.toLowerCase();
    return (
      <PlanStep
        name={name}
        goalPhrase={goal?.phrase}
        courseTitle={course?.title}
        minutes={minutes}
        when={when && answers.preferredTime !== 'no-preference' ? `every ${when}` : undefined}
        onDone={() => go('paywall')}
      />
    );
  }

  if (step === 'paywall') {
    const time = TIME_OPTIONS.find((t) => t.id === answers.preferredTime)?.label.toLowerCase();
    return (
      <ProPaywall
        moment="ONBOARDING"
        context={{
          name,
          goal: goal?.phrase,
          // Same phrase as the plan screen: "every evening", none for "any time".
          when: time && answers.preferredTime !== 'no-preference' ? `every ${time}` : null,
          courseTitle: course?.title,
          tasteStarted: !!answers.lesson?.taste,
          // The value story built across onboarding, repeated where it closes.
          value: course
            ? {
                outcome: headlineOutcome(course),
                builds: buildsOf(course, 3),
                story: isStory(course),
                minutesPerDay: minutes,
              }
            : null,
        }}
        // Founder, 2026-12-03: the free trial (with a card) is the only way
        // in. onDismiss / onAmbassador below only run when no trial is
        // possible for this learner (Pro off, checkout off, trial used).
        trialRequired
        onDismiss={() => {
          trackOnboarding(state.anonymousId, step, 'PAYWALL', { answerKey: 'outcome', answerValue: 'free' });
          setPro(false);
          go('result');
        }}
        onPro={() => {
          trackOnboarding(state.anonymousId, step, 'PAYWALL', { answerKey: 'outcome', answerValue: 'pro' });
          setPro(true);
          pastPaywall();
        }}
        onAmbassador={() => {
          trackOnboarding(state.anonymousId, step, 'PAYWALL', { answerKey: 'outcome', answerValue: 'ambassador' });
          setPro(false);
          // Join first so the next screen has their link; a failure there still shows the step.
          void ambassadorApi
            .join('ONBOARDING')
            .catch(() => undefined)
            .finally(() => go('ambassador'));
        }}
      />
    );
  }

  if (step === 'ambassador') {
    return <AmbassadorStep direction={direction} name={name} onDone={pastPaywall} />;
  }

  if (step === 'result') {
    return (
      <Screen
        stepKey={step}
        direction={direction}
        center
        footer={
          <Footer>
            <Btn
              variant="green"
              onClick={() => {
                celebrationHaptic('soft');
                pastPaywall();
              }}
            >
              Continue
            </Btn>
          </Footer>
        }
      >
        <Hero
          art={<TeyHero teySrc={TEY('cheering')} size={170} />}
          title={`You're in${name ? `, ${name}` : ''}!`}
          body={
            course
              ? `${course.title} is set up and waiting for you.`
              : 'Your course is set up and waiting for you.'
          }
        />
      </Screen>
    );
  }

  if (step === 'enter') {
    return (
      <Entering
        onEnter={async () => {
          const done = await syncServer(true, { ...state, step: 'enter' });
          // The server refuses to finish onboarding until the free trial (or
          // Pro) is on whenever a trial was possible: back to the paywall,
          // once, rather than into the app and bounced by OnboardingGate.
          if (done === false && !sentBackToPaywall.current) {
            sentBackToPaywall.current = true;
            go('paywall', -1);
            return;
          }
          // OnboardingGate reads "onboarding complete" from the cached user:
          // refresh it now, or the app would send them straight back here.
          await mutateSwr(ME_KEY).catch(() => undefined);
          trackOnboarding(state.anonymousId, step, 'COMPLETE', { answerKey: 'pro', answerValue: String(pro) });
          update((s) => ({ ...s, completedAt: new Date().toISOString() }));
          clearV3();
          stopOnboardingMusic(0.6);
          // The rest of this session stays calm: the path and Tey, no medal
          // scenes or auto tour on top (lib/awareness/firstSession).
          markFirstSession();
          // Lesson 1, straight away, or the chapter they placed into.
          // The catalog knows lesson 1 even when the gift's claim never came back.
          const lessonId = answers.lesson?.lessonId ?? course?.firstLesson.id;
          router.replace(
            answers.courseId && answers.path !== 'placement' && lessonId
              ? lessonHref(answers.courseId, 0, lessonId)
              : answers.courseId
                ? courseHomeHref(answers.courseId)
                : '/dashboard',
          );
        }}
      />
    );
  }

  // ── Screens with the top bar, Tey, the answers and a footer ──────────────
  const line = lineFor(step, answers, { courseTitle: course?.title, topic: course ? topic : undefined, lessonMinutes: course?.firstLesson.durationMinutes });
  const pose = (reaction ?? line)?.pose ?? 'idle';
  const needsCatalog = step === 'learn' || STEP_INDEX[step] > STEP_INDEX.learn;

  const held: HeldReward[] = [
    // The taste lesson started their streak: the first thing signup keeps.
    ...(answers.lesson?.taste ? [{ art: 'pace20' as const, label: 'Your 1-day streak' }] : []),
    ...(goal ? [{ art: 'target' as const, label: `Your plan to ${goal.phrase}` }] : []),
    answers.path === 'placement' && answers.placement
      ? { art: 'cap', label: `Your place: Chapter ${answers.placement.chapter}` }
      : { art: 'cards', label: course ? `${course.title}, set up for you` : 'Your course, set up for you' },
    // The gift chest only comes with lesson 1 or the test: someone who
    // skipped it (founder, 2026-12-13) isn't promised what they won't get.
    ...(answers.lesson || answers.placement
      ? [
          { art: 'coins' as const, label: `+${state.rewards?.chestCoins ?? 20} Coins` },
          { art: 'ice' as const, label: `+${state.rewards?.streakFreezes ?? 1} streak freeze` },
        ]
      : []),
    { art: 'calendar', label: `Your ${minutes}-minute daily plan` },
  ];

  const content = (() => {
    if (needsCatalog && !catalog) {
      return catalogError ? <CatalogError onRetry={() => setCatalogError(false)} /> : <ListSkeleton />;
    }
    switch (step) {
      case 'learn':
        return (
          <LearnStep
            courses={catalog ?? []}
            selected={answers.courseId}
            onPick={(c) => {
              update((s) => ({ ...s, answers: { ...s.answers, courseId: c.id, category: c.category } }));
              playOnboardingCue('optionSelect');
              playHaptic('selection');
              // Duolingo: picking what you want to learn is the answer. Straight on.
              window.setTimeout(() => {
                const s = loadV3();
                advance('learn', s);
              }, 160);
            }}
          />
        );
      case 'name':
        return (
          <NameStep
            value={answers.name}
            onChange={(v) => update((s) => ({ ...s, answers: { ...s.answers, name: v } }))}
            onSubmit={() => advance()}
          />
        );
      case 'source':
        return <SourceStep selected={answers.source} onPick={(id) => answer('source', id, id)} />;
      case 'goal':
        return (
          <GoalStep topic={topic} category={course?.category} selected={answers.goal} onPick={(id) => answer('goal', id, id)} />
        );
      case 'experience':
        return (
          <ExperienceStep
            topic={topic}
            hasPlacement={!!course?.placement}
            selected={answers.experienceLevel}
            onPick={(id) => {
              // The answer also picks where they start: brand new tries
              // lesson 1, knowing some takes the placement test if there is one.
              const knowsSome = id !== 'new';
              const p: LessonPath = knowsSome && course?.placement ? 'placement' : 'start';
              update((s) => ({ ...s, answers: { ...s.answers, path: p, knowsSome } }));
              answer('experienceLevel', id as AnswersV3['experienceLevel'], id);
            }}
          />
        );
      case 'daily':
        return <DailyStep selected={answers.dailyCommitment} onPick={(id) => answer('dailyCommitment', id as AnswersV3['dailyCommitment'], id)} />;
      case 'outcome':
        return course ? <OutcomeStep course={course} minutes={minutes} goalId={answers.goal} goalPhrase={goal?.phrase} /> : <ListSkeleton />;
      case 'reminder-time':
        return (
          <TimeStep
            selected={answers.preferredTime}
            onPick={(id) => answer('preferredTime', id as AnswersV3['preferredTime'], id)}
            name={name}
            courseTitle={course?.title}
            minutes={minutes}
          />
        );
      case 'commit':
        return (
          <CommitStep
            minutes={minutes}
            goalPhrase={goal?.phrase}
            topic={topic}
            committed={answers.committed}
            onCommitted={() => update((s) => ({ ...s, answers: { ...s.answers, committed: true } }))}
          />
        );
      case 'lesson-intro':
        return course ? <LessonIntroStep course={course} name={name} /> : null;
      case 'placement-intro':
        return course ? <PlacementIntroStep course={course} topic={topic} /> : null;
      case 'save':
        return (
          <SaveStep
            answers={answers}
            held={held}
            onTried={(what) =>
              trackOnboarding(state.anonymousId, step, 'ANSWER', {
                stepIndex: STEP_INDEX[step],
                ms: Date.now() - viewedAt.current,
                answerKey: 'signup',
                answerValue: what,
              })
            }
            onLogin={() => router.push('/login?mode=signin&next=%2Fonboarding')}
            onSaved={async (how) => {
              trackOnboarding(state.anonymousId, step, 'SIGNUP', { answerKey: 'method', answerValue: how });
              const next = { ...state, signedUp: true, step: 'plan' as StepId };
              // On to the next screen at once; the account settles behind it.
              // Never navigate after these awaits: they may be further along.
              update((s) => ({ ...s, signedUp: true }));
              celebrationHaptic('win');
              go('plan');
              try {
                // Logged in to an existing account ("Log in" on this step):
                // signup never ran, so the lesson they just played joins the
                // account here (single-use claim; the chest pays once per person).
                const claimToken = state.answers.lesson?.claimToken;
                if (how === 'existing' && claimToken) {
                  await fetch('/api/onboarding-flow/lesson-claim/settle', {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      claimToken,
                      anonymousId: state.anonymousId,
                      timezoneOffset: new Date().getTimezoneOffset(),
                    }),
                  });
                }
                const me = await fetch('/api/auth/me', { credentials: 'include' }).then((r) => (r.ok ? r.json() : null));
                if (me?.id) {
                  identifyUser(me.id);
                  // A new account on this device: drop whatever the caches
                  // hold for whoever was here before (an expired login's
                  // courses, the signed-out 401s from onboarding), then seed
                  // the new user so the app never paints someone else.
                  clearClientSession();
                  await mutateSwr(ME_KEY, me, { revalidate: false });
                  // The cleared caches took the class list with them.
                  prefetchCohort(mutateSwr, true);
                }
              } catch {
                /* the app refetches the user itself */
              }
              void syncServer(false, next);
            }}
          />
        );
      default:
        return null;
    }
  })();

  const ownsCta = step === 'save';
  const canContinue =
    step === 'commit'
      ? !!answers.committed
      : step === 'name'
        ? !!answers.name?.trim()
        : def.answerKey
            ? answers[def.answerKey] !== undefined && answers[def.answerKey] !== ''
            : true;
  const hero = step === 'lesson-intro' || step === 'placement-intro';

  const cta = (() => {
    if (step === 'lesson-intro') return 'Start lesson';
    if (step === 'placement-intro') return 'Start the test';
    return 'Continue';
  })();

  return (
    <>
      <Screen
        stepKey={step}
        direction={direction}
        center={hero}
        top={
          <TopBar
            progress={progressFor(step, path)}
            onBack={back}
            backHidden={busy || def.postSignup || def.afterPaywall}
            muted={isMuted}
            onToggleSound={toggleMute}
          />
        }
        footer={
          ownsCta ? null : (
            <Footer reaction={reaction?.text ?? null}>
              <Btn
                disabled={!canContinue || busy}
                aria-describedby={!canContinue ? 'ob-why-disabled' : undefined}
                onClick={() => {
                  startMusic();
                  if (step === 'lesson-intro') {
                    playHaptic('heavy');
                    trackOnboarding(state.anonymousId, step, 'ANSWER', {
                      stepIndex: STEP_INDEX[step],
                    });
                    go('lesson');
                    return;
                  }
                  if (step === 'placement-intro') {
                    playHaptic('heavy');
                    trackOnboarding(state.anonymousId, step, 'ANSWER', { stepIndex: STEP_INDEX[step] });
                    go('placement');
                    return;
                  }
                  advance();
                }}
              >
                {cta}
              </Btn>
              {step === 'name' && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    // Founder, 2026-12-04: the name is optional. Every later
                    // line already reads fine without it.
                    startMusic();
                    trackOnboarding(state.anonymousId, step, 'ANSWER', {
                      stepIndex: STEP_INDEX[step],
                      ms: Date.now() - viewedAt.current,
                      answerKey: 'name',
                      answerValue: 'skipped',
                    });
                    update((s) => ({ ...s, answers: { ...s.answers, name: undefined } }));
                    playHaptic('light');
                    go(nextOf('name', path));
                  }}
                >
                  Skip
                </Btn>
              )}
              {step === 'source' && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    // They're in: a question for us never holds them up.
                    trackOnboarding(state.anonymousId, step, 'ANSWER', {
                      stepIndex: STEP_INDEX[step],
                      ms: Date.now() - viewedAt.current,
                      answerKey: 'source',
                      answerValue: 'skipped',
                    });
                    playHaptic('light');
                    go(nextOf('source', path));
                  }}
                >
                  Skip
                </Btn>
              )}
              {step === 'lesson-intro' && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    // Founder, 2026-12-13: lesson 1 is optional here. Skipping
                    // goes straight to saving their plan; the lesson waits in
                    // the app (no taste lesson, so no gift chest either).
                    startMusic();
                    trackOnboarding(state.anonymousId, step, 'ANSWER', {
                      stepIndex: STEP_INDEX[step],
                      ms: Date.now() - viewedAt.current,
                      answerKey: 'lesson',
                      answerValue: 'skipped',
                    });
                    playHaptic('light');
                    go('save');
                  }}
                >
                  Skip for now
                </Btn>
              )}
              {step === 'placement-intro' && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    // Not now: lesson 1 instead, like a brand-new learner.
                    update((s) => ({ ...s, answers: { ...s.answers, path: 'start' } }));
                    go(nextOf('commit', 'start'));
                  }}
                >
                  Maybe later
                </Btn>
              )}
              {!canContinue && (
                <span id="ob-why-disabled" className={css.srOnly}>
                  {step === 'commit' ? 'Hold the button to commit' : 'Choose an answer to continue'}
                </span>
              )}
            </Footer>
          )
        }
      >
        {step === 'lesson-intro' || step === 'placement-intro' ? (
          content
        ) : (
          <>
            {line && <TeyLine teySrc={teyArt(pose)} text={line.text} hopKey={reaction?.text ?? null} />}
            {content}
          </>
        )}
      </Screen>

      {quitSheet}

      {resumeShown && (
        <ResumeCard
          name={name}
          lessonWaiting={TASTE_BEFORE_PAYWALL && STEP_INDEX[step] <= STEP_INDEX.lesson && answers.path !== 'placement'}
          onContinue={() => {
            setResumeShown(false);
            startMusic();
          }}
        />
      )}
    </>
  );
}

function ListSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-[76px] rounded-[18px] bg-[var(--bg-section)] animate-pulse" />
      ))}
    </div>
  );
}

function CatalogError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[18px] border-2 border-[var(--border)] p-6 text-center">
      <Art name="planet" size={80} />
      <p className="font-extrabold text-[var(--color-ink)]">I couldn&apos;t load the courses.</p>
      <div className="w-full max-w-[260px]">
        <Btn variant="outline" onClick={onRetry}>
          Try again
        </Btn>
      </div>
    </div>
  );
}

function ResumeCard(props: { name?: string; lessonWaiting: boolean; onContinue: () => void }) {
  return (
    <div className="fixed inset-0 z-[100400] flex items-center justify-center px-6" style={{ background: 'color-mix(in srgb, var(--ink-fixed) 40%, transparent)' }}>
      <div className="w-full max-w-[380px] rounded-[24px] bg-[var(--bg-page)] p-6 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={TEY('waving')} alt="" width={110} height={110} className="mx-auto" />
        <p className="mt-2 text-[22px] font-extrabold text-[var(--color-ink)]" style={{ fontFamily: 'var(--font-celebration), var(--font-jakarta), sans-serif' }}>
          Welcome back{props.name ? `, ${props.name}` : ''}!
        </p>
        <p className="mt-2 text-[15px] font-semibold text-[var(--text-secondary)]">
          {props.lessonWaiting ? 'Your first lesson is waiting right where you left it.' : 'Your progress is right where you left it.'}
        </p>
        <div className="mt-5">
          <Btn onClick={props.onContinue}>Pick up where I left off</Btn>
        </div>
      </div>
    </div>
  );
}

function Entering({ onEnter }: { onEnter: () => Promise<void> }) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    playOnboardingCue('completion');
    celebrationHaptic('big');
    void onEnter();
  }, [onEnter]);
  return (
    <div className={css.screen}>
      <Hero art={<TeyHero teySrc={TEY('cheering')} size={160} />} title="Let's go!" />
    </div>
  );
}
