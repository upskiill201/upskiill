'use client';

/**
 * Easing into the first lesson, Duolingo's way: the experience answer picks
 * where they start, then Tey introduces what happens next, then the lesson or
 * the placement test.
 */

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Art } from '@/components/art/Art';
import { StreakDay } from '@/components/lesson/outro/StreakDay';
import type { CatalogCourse } from '@/lib/onboarding/v3/catalog';
import { Hero, TeyHero, kitCss as css } from '@/components/kit/Kit';

const TEY = (pose: string) => `/User onbarding Assets/tey/${pose}.webp`;

/**
 * The taste (founder, 2026-12-10): every Learn card of lesson 1, then only
 * its first few questions. The rest of lesson 1 waits behind the trial.
 */
export const TASTE_QUESTIONS = 3;
export const TASTE_MINUTES = 3;
export function LessonIntroStep(props: { course: CatalogCourse; name?: string }) {
  const reduce = useReducedMotion();
  const c = props.course;
  return (
    <div className="flex flex-col items-center gap-6 pt-2">
      <TeyHero
        teySrc={TEY('cheering')}
        size={150}
        text={props.name ? `${props.name}, here's your first lesson! Mistakes are free, so go for it.` : "Here's your first lesson! Mistakes are free, so go for it."}
      />
      <motion.div
        className="w-full flex items-center gap-4 rounded-[20px] border-2 border-[var(--border)] p-3"
        style={{ boxShadow: '0 4px 0 var(--border)' }}
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className={css.cover} style={{ width: 72, height: 72 }}>
          {c.thumbnailUrl && <Image src={c.thumbnailUrl} alt="" fill sizes="72px" className="object-cover" />}
        </span>
        <span className="min-w-0">
          <span className="block text-[12px] font-extrabold uppercase tracking-wider text-[var(--color-brand)]">{c.title}</span>
          <span className="block mt-0.5 text-[18px] leading-tight font-extrabold text-[var(--color-ink)]">Lesson 1: {c.firstLesson.title}</span>
        </span>
      </motion.div>
      <motion.ul
        className={css.chips}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        <li className={css.chip}>
          <Art name="bulb" size={26} /> Learn it first
        </li>
        <li className={css.chip}>
          <Art name="target" size={26} /> Then {TASTE_QUESTIONS} quick questions
        </li>
      </motion.ul>
    </div>
  );
}

/** "Take a test to jump ahead!" */
export function PlacementIntroStep(props: { course: CatalogCourse; topic: string }) {
  const questions = Math.max(3, (props.course.chapters - 1) * 3);
  const minutes = Math.max(2, Math.ceil(questions / 3));
  return (
    <Hero
      art={
        <span className="relative inline-block">
          <TeyHero teySrc={TEY('thinking')} size={160} />
          <span className="absolute" style={{ top: 2, left: 46, transform: 'rotate(-10deg)' }}>
            <Art name="mortarboard" size={76} />
          </span>
        </span>
      }
      title="Take a test to jump ahead!"
      body={`Up to ${minutes} minutes. It gets to know what you know about ${props.topic} and stops as soon as it finds your level.`}
    />
  );
}

/**
 * After the taste: their streak starts (founder, 2026-12-10: "when they
 * finish this lesson in the onboarding, that's the start of their streak").
 * The same Day 1 moment the app plays after a first lesson (StreakDay,
 * 'start'): the flame catches, the counter rolls to 1, today is stamped.
 * The account isn't made yet, so it's held until signup, where the server
 * starts the streak for real (OnboardingLessonListener → startFirstDay).
 */
export function TasteDoneStep(props: { right: number; questions: number; bestCombo: number; name?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="w-full flex flex-col items-center">
      <StreakDay
        days={1}
        kind="start"
        calendar={[]}
        moment={STARTED}
        line={`${props.name ? `${props.name}, you` : 'You'} learned it and used it. Come back tomorrow for day 2.`}
      />
      {props.questions > 0 && (
        <motion.ul
          className={css.chips}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 2.1 }}
        >
          <li className={css.chip}>
            <Art name="target" size={26} /> {props.right} of {props.questions} right
          </li>
          {props.bestCombo >= 2 && (
            <li className={css.chip}>
              <Art name="pace20" size={26} /> {props.bestCombo} in a row
            </li>
          )}
        </motion.ul>
      )}
    </div>
  );
}

const STARTED = { title: 'Streak started!', personalBest: false, milestone: false };
