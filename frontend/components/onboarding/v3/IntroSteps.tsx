'use client';

/** The first two screens: the splash, and Duolingo's "Get started / I have an account". */

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { playOnboardingCue } from '@/lib/audio/onboardingAudio';
import { playHaptic } from '@/lib/haptics';
import { Art, type ArtName } from '@/components/art/Art';
import { TeyMark } from '@/components/brand/TeyMark';
import { Btn, kitCss as css } from '@/components/kit/Kit';
import { readCampaign } from '@/lib/acquisition/campaign';

export function SplashStep({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = window.setTimeout(onDone, reduce ? 300 : 700);
    return () => window.clearTimeout(t);
  }, [onDone, reduce]);
  return (
    <button
      type="button"
      onClick={onDone}
      aria-label="Start"
      className="fixed inset-0 flex flex-col items-center justify-center bg-[var(--color-brand)]"
    >
      <motion.div
        initial={reduce ? false : { scale: 0.4, y: 40, opacity: 0 }}
        animate={{ scale: [0.4, 1.12, 1], y: 0, opacity: 1 }}
        transition={{ duration: 0.5, times: [0, 0.6, 1], ease: 'easeOut' }}
      >
        <TeyMark size={132} priority className="rounded-[28px]" />
      </motion.div>
    </button>
  );
}

/** The skills floating around Tey: where each sits, its size and its bob. */
const ORBIT: { art: ArtName; x: number; y: number; size: number; delay: number }[] = [
  { art: 'code', x: -128, y: -96, size: 58, delay: 0.1 },
  { art: 'chip', x: 122, y: -104, size: 54, delay: 0.2 },
  { art: 'bubbles', x: -146, y: 18, size: 52, delay: 0.3 },
  { art: 'chart', x: 140, y: 6, size: 54, delay: 0.4 },
  { art: 'mountain', x: -106, y: 112, size: 52, delay: 0.5 },
  { art: 'rocket', x: 112, y: 110, size: 54, delay: 0.6 },
];

/** Tey with the skills floating round him: the front door of onboarding and log in. */
/** The money campaign's orbit: the page's own secrets (lib/acquisition). */
const MONEY_ORBIT: typeof ORBIT = [
  { art: 'chart', x: -128, y: -96, size: 58, delay: 0.1 },
  { art: 'coins', x: 122, y: -104, size: 54, delay: 0.2 },
  { art: 'briefcase', x: -146, y: 18, size: 52, delay: 0.3 },
  { art: 'piggy', x: 140, y: 6, size: 54, delay: 0.4 },
  { art: 'shield', x: -106, y: 112, size: 52, delay: 0.5 },
  { art: 'mountain', x: 112, y: 110, size: 54, delay: 0.6 },
];

export function SkillOrbit({
  teySrc = '/User onbarding Assets/tey/welcome.webp',
  orbit = ORBIT,
}: {
  teySrc?: string;
  orbit?: typeof ORBIT;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative w-[300px] h-[280px] flex items-center justify-center" aria-hidden="true">
      {orbit.map((o, i) => (
        <motion.div
          key={o.art}
          className="absolute"
          style={{ left: '50%', top: '50%', marginLeft: o.x - o.size / 2, marginTop: o.y - o.size / 2 }}
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 + o.delay, type: 'spring', stiffness: 300, damping: 14 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, i % 2 ? 7 : -7, 0], rotate: [0, i % 2 ? 4 : -4, 0] }}
            transition={{ duration: 3 + (i % 3) * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art name={o.art} size={o.size} />
          </motion.div>
        </motion.div>
      ))}
      <motion.div
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      >
        <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          <Image src={teySrc} alt="" width={170} height={170} priority />
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * What people come away with, not how the app works (founder, 2026-12-04:
 * the welcome screen lost a quarter of everyone on "Learn real skills").
 * Each one is a real Teyro course's result, so none of it is a made-up promise.
 */
const WELCOME_OUTCOMES = [
  'write Python that really works',
  'put AI to work in your day',
  'negotiate without caving',
  'ace your next job interview',
  'build a budget you actually keep',
  'lead a team with confidence',
  'pitch any idea in 30 seconds',
];

const WELCOME_VALUE: { art: ArtName; title: string; sub: string }[] = [
  { art: 'book', title: 'Lessons that read like stories', sub: 'Characters, stakes and twists you want to follow' },
  { art: 'laptop', title: 'Real practice, real results', sub: 'You do the thing in every lesson, not just watch' },
  { art: 'certificate', title: 'A certificate with your name', sub: 'Proof of what you can do, ready to share' },
];

/**
 * Visitors from the Money with Teyro landing page (/money) see only what that
 * page and the accounts' bio promise (founder, 2026-12-06): the secrets on
 * the page, the 47 legal tax moves, the roadmap to financial freedom.
 */
const MONEY_OUTCOMES = [
  'use the money secrets the rich use',
  'buy assets that pay you',
  'borrow against assets, not sell them',
  'pay yourself first, before any bill',
  'learn 47 legal ways to cut your taxes',
  'map your road to financial freedom',
];

const MONEY_VALUE: typeof WELCOME_VALUE = [
  { art: 'chart', title: 'The money secrets the rich use', sub: 'How wealthy people really grow their money' },
  { art: 'shield', title: '47 legal ways to reduce your taxes', sub: 'Keep more of what you earn' },
  { art: 'mountain', title: 'Your roadmap to financial freedom', sub: 'Wealth made simple, one move at a time' },
];

/** Which welcome copy this device gets: the money campaign's, or everyone's. */
function useWelcomeCopy() {
  // The welcome screen only mounts on the client, after the splash.
  const [money] = useState(() => readCampaign()?.campaign === 'money');
  return money
    ? { outcomes: MONEY_OUTCOMES, value: MONEY_VALUE, orbit: MONEY_ORBIT, srOnly: 'the money secrets the rich use, 47 legal ways to reduce your taxes, and your roadmap to financial freedom.' }
    : { outcomes: WELCOME_OUTCOMES, value: WELCOME_VALUE, orbit: ORBIT, srOnly: 'learn real skills: coding, AI, money, career and more.' };
}

function RotatingOutcome({ outcomes }: { outcomes: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % outcomes.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce, outcomes.length]);
  return (
    <span className="relative block min-h-[2.3em] text-[var(--color-brand)]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          className="block"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -14 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {outcomes[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function WelcomeStep({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  const reduce = useReducedMotion();
  const copy = useWelcomeCopy();
  return (
    <div className={css.screen} style={{ background: 'linear-gradient(180deg, var(--color-band) 0%, var(--bg-page) 55%)' }}>
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex min-h-full w-full max-w-[460px] flex-col items-center justify-center gap-4 px-6 pt-[calc(env(safe-area-inset-top)+12px)] pb-4 text-center">
          <div className="origin-center scale-[0.58] -my-[60px] [@media(min-height:760px)]:scale-[0.86] [@media(min-height:760px)]:-my-5">
            <SkillOrbit orbit={copy.orbit} />
          </div>
          <h1
            className="text-[clamp(26px,7.4vw,36px)] font-extrabold leading-[1.12] text-[var(--color-ink)]"
            style={{ fontFamily: 'var(--font-celebration), var(--font-jakarta), sans-serif' }}
          >
            <span className="sr-only">A few minutes a day, and you&apos;ll {copy.srOnly}</span>
            <span aria-hidden="true">
              A few minutes a day, and you&apos;ll <RotatingOutcome outcomes={copy.outcomes} />
            </span>
          </h1>
          <ul className="flex w-full flex-col gap-2.5 text-left">
            {copy.value.map((v, i) => (
              <motion.li
                key={v.title}
                className="flex items-center gap-3 rounded-[16px] border-2 border-[var(--border)] bg-[var(--bg-page)] px-3 py-2.5"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.08, duration: 0.25 }}
              >
                <Art name={v.art} size={40} />
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold leading-tight text-[var(--color-ink)]">{v.title}</span>
                  <span className="block text-[13px] font-semibold leading-snug text-[var(--text-secondary)]">{v.sub}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <div className="w-full max-w-[460px] mx-auto flex flex-none flex-col gap-3 px-6 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-3">
        <Btn
          onClick={() => {
            playHaptic('medium');
            playOnboardingCue('welcome');
            onStart();
          }}
        >
          Get started
        </Btn>
        <Btn variant="outline" onClick={onLogin}>
          I already have an account
        </Btn>
      </div>
    </div>
  );
}
