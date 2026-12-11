'use client';

/**
 * /money — "Money with Teyro" landing page (founder, 2026-12-06; rebuilt
 * 2026-12-10).
 *
 * The first version sold the topic but not the app, and 64% left without
 * tapping (Instagram tapped 19%, TikTok 0%). Rebuilt on the homepage's own
 * sections (founder, 2026-12-10): Teyro is Duolingo for skills, so the page
 * shows the game around the lessons (streaks, leagues, friends, study
 * buddies) and every visual shows the MONEY course, never coding:
 *
 *   hero (homepage phone, money units) → what you'll learn (the four secrets)
 *   → lessons → streaks → leagues → friends + study buddies → final button
 *
 * Copy rule (homepage): only claim what ships today. No AI tutor is shown,
 * because learners don't have one; "built around you" is the homepage's
 * own claim. Everything here is light: no video, drawn UI, one Tey image.
 */

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { Art, type ArtName } from '@/components/art/Art';
import { Glyph } from '@/components/art/Glyph';
import { TeyMark } from '@/components/brand/TeyMark';
import { Split } from '@/components/homepage/v3/Sections';
import {
  FriendsVisual,
  HeroPhone,
  LeagueVisual,
  LessonVisual,
  Reveal,
  StreakVisual,
  type FriendItem,
  type HeroUnitItem,
} from '@/components/homepage/v3/Visuals';
import home from '@/components/homepage/v3/Home.module.css';
import { captureCampaign, readCampaign } from '@/lib/acquisition/campaign';
import { flushOnboarding, trackOnboarding } from '@/lib/onboarding/v3/track';
import { gateHref } from '@/lib/launch';
import css from './MoneyLanding.module.css';

const CAMPAIGN = 'money';
const STEP = 'lp_money';
/** Straight into onboarding, no install screen in between (founder, 2026-12-06). */
const ONBOARDING = gateHref('/onboarding/0') ?? '/onboarding/0';

/**
 * Real, legal strategies wealthy people use, each a well-documented one:
 *  1. Buy assets, not liabilities: the core of Rich Dad Poor Dad.
 *  2. Buy, borrow, die: borrow against assets that keep growing instead of
 *     selling them; a loan is not income, so no tax is due on it.
 *  3. Business owners spend from pre-tax money: expenses that are ordinary
 *     and necessary for the business are deducted before tax.
 *  4. Pay yourself first: save and invest the moment money arrives, then live
 *     on what is left.
 * Kept short on purpose; the lessons carry the detail and the caveats.
 */
const SECRETS: { art: ArtName; label: string }[] = [
  { art: 'chart', label: 'Buy assets that pay you, not things that cost you' },
  { art: 'coins', label: 'Borrow against your assets instead of selling them' },
  { art: 'briefcase', label: 'Own a business and pay expenses before tax' },
  { art: 'piggy', label: 'Pay yourself first, before any bill' },
];

/** The phone's unit banner: real chapters of Make Money Work for You. */
const MONEY_UNITS: HeroUnitItem[] = [
  { subject: 'Money', title: 'Read the Numbers', unit: 2 },
  { subject: 'Money', title: 'Mind Your Own Business', unit: 4 },
  { subject: 'Money', title: 'The Tax Game', unit: 5 },
  { subject: 'Money', title: 'Make Deals', unit: 7 },
];

/** A question in the course's own style: spot the asset. First choice is right. */
const MONEY_QUESTION = {
  prompt: 'Which one puts money in your pocket every month?',
  choices: ['A flat you rent out', 'A new car on a loan', 'A bigger TV'],
};

const MONEY_FRIENDS: FriendItem[] = [
  { name: 'Kemi', streak: 64, note: 'paid herself first today' },
  { name: 'Daniel', streak: 31, note: 'finished The Tax Game' },
  { name: 'Priya', streak: 22, note: 'your study buddy' },
];

export default function MoneyLanding() {
  const reduce = useReducedMotion();
  const viewed = useRef(false);

  // Stamp the device and log the landing view once.
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    const c = captureCampaign(CAMPAIGN, window.location.search, navigator.userAgent);
    trackOnboarding(c.funnelId, STEP, 'VIEW', { answerValue: c.src });
  }, []);

  // Every button on the page counts as "tapped" (HQ → Campaigns).
  const onCta = () => {
    const c = readCampaign();
    if (c) trackOnboarding(c.funnelId, STEP, 'ANSWER', { answerKey: 'cta', answerValue: c.src });
    flushOnboarding();
  };

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] as const },
        };

  const cta = (label: string) => (
    <Link href={ONBOARDING} className={home.btn} onClick={onCta} prefetch>
      {label}
    </Link>
  );

  return (
    // A <div>: the root layout already wraps every route in <main>.
    <div className={home.page}>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <header className={`${home.wrap} ${css.brand}`}>
        <TeyMark size={40} priority />
        <span className={css.brandName}>Money with Teyro</span>
        <span className={css.socials} aria-label="On Instagram, TikTok and YouTube">
          <FaInstagram aria-hidden />
          <FaTiktok aria-hidden />
          <FaYoutube aria-hidden />
        </span>
      </header>

      {/* ── Hero: the promise, the button, and the app itself ── */}
      <section className={`${home.hero} ${css.hero}`} aria-labelledby="money-title">
        <div className={home.heroGlow} aria-hidden="true" />
        <div className={`${home.wrap} ${home.heroGrid}`}>
          <div className={home.heroCopy}>
            <motion.span className={css.kicker} {...rise(0)}>
              Making wealth simple, one move at a time
            </motion.span>
            <motion.h1 id="money-title" className={`${home.display} ${home.h1}`} {...rise(1)}>
              The money secrets <em>the rich</em> use, learned like a game.
            </motion.h1>
            <motion.p className={home.lead} {...rise(2)}>
              Short daily lessons that turn what the rich know about money into moves you can make this week. Streaks,
              leagues and friends keep you coming back, five minutes a day.
            </motion.p>
            <motion.p className={css.tax} {...rise(3)}>
              <Art name="shield" size={32} />
              <span>
                Learn <strong>47 legal ways</strong> to reduce your taxes.
              </span>
            </motion.p>
            <motion.div className={home.heroActions} {...rise(4)}>
              {cta('Start my money roadmap')}
            </motion.div>
            <motion.div className={home.heroNote} {...rise(5)}>
              <span>
                <Glyph name="check" size={16} strokeWidth={4} /> No finance background needed
              </span>
              <span>
                <Glyph name="check" size={16} strokeWidth={4} /> 5 minutes a day
              </span>
              <span>
                <Glyph name="check" size={16} strokeWidth={4} /> On phone and computer
              </span>
            </motion.div>
          </div>
          <HeroPhone units={MONEY_UNITS} />
        </div>
      </section>

      {/* ── What you'll learn: the four secrets as a roadmap ── */}
      <section className={`${home.band} ${home.tint} ${css.learnBand}`} aria-labelledby="money-learn">
        <div className={home.wrap}>
          <Reveal className={css.learnHead}>
            <span className={home.eyebrow}>What you&apos;ll learn</span>
            <h2 id="money-learn" className={`${home.display} ${home.h2}`}>
              Four moves <em>the rich make.</em>
            </h2>
            <p className={home.lead}>
              From <strong>Make Money Work for You</strong>, the course built on the money lessons of a bestselling
              classic. Ten chapters, one small move at a time.
            </p>
          </Reveal>
          <ol className={css.road} aria-label="Secrets of the rich">
            {SECRETS.map((m, i) => (
              <motion.li
                key={m.art}
                className={css.stop}
                {...(reduce
                  ? {}
                  : {
                      initial: { opacity: 0, y: 16 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, margin: '-40px' },
                      transition: { duration: 0.35, delay: 0.08 * i },
                    })}
              >
                <span className={css.stopArt}>
                  <Art name={m.art} size={48} />
                </span>
                <span className={css.stopText}>
                  <span className={css.stopNum}>Secret {i + 1}</span>
                  <span className={css.stopLabel}>{m.label}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The game around the lessons, every visual about money ── */}
      <Split
        eyebrow="Learn by doing"
        title={
          <>
            Make the money call. <em>Don&apos;t just read about it.</em>
          </>
        }
        copy="Every lesson has you making real money decisions within minutes: spot the asset, read the numbers, choose the deal. Every answer gets instant feedback."
        points={['Real money choices, checked instantly', 'Hearts keep you careful, not scared', 'Every right answer earns XP']}
        visual={<LessonVisual question={MONEY_QUESTION} />}
      />
      <Split
        eyebrow="Streaks"
        title={
          <>
            Wealth is a habit. <em>So is this.</em>
          </>
        }
        copy="Money grows from small moves repeated. Your streak keeps you making them: a lesson a day, and a freeze for the busy days so one slip never undoes the work."
        points={['A calendar of every day you showed up', 'Freezes and repairs for real life', 'Join the Streak Society at 7 days']}
        visual={<StreakVisual />}
        flip
        tint
      />
      <Split
        eyebrow="Leagues"
        title={
          <>
            Race real learners <em>to the top.</em>
          </>
        }
        copy="Every week you compete with other learners for a spot on the board. Every lesson moves you up; finish high and you climb a league."
        points={['Weekly leagues with real learners', 'Climb live after every lesson', 'Move up from Bronze all the way to Diamond']}
        visual={<LeagueVisual />}
      />
      <Split
        eyebrow="Friends and study buddies"
        title={
          <>
            Get rich <em>together.</em>
          </>
        }
        copy="Pair up with a study buddy, follow friends and race their streaks. Your course community answers questions and cheers every money win."
        points={['A study buddy who keeps you going', 'Squads and friendly duels with friends', 'Share your wins and get cheered on']}
        visual={
          <FriendsVisual
            friends={MONEY_FRIENDS}
            post={{
              community: 'Make Money Work for You community',
              body: 'Moved $50 into savings before paying a single bill!',
            }}
          />
        }
        flip
        tint
      />

      {/* ── Last push ── */}
      <section className={home.final} aria-labelledby="money-final">
        <div className={`${home.wrap} ${home.finalInner}`}>
          <h2 id="money-final" className={`${home.display} ${home.h2}`}>
            Start your money roadmap <em>today.</em>
          </h2>
          <p className={home.lead}>Your first lesson takes a few minutes. Your future self will thank you.</p>
          {cta('Start my money roadmap')}
        </div>
        <div className={home.finalStage} aria-hidden="true">
          <Image src="/User onbarding Assets/tey/cheering.webp" alt="" width={220} height={256} />
        </div>
      </section>
    </div>
  );
}
