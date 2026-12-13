'use client';

/**
 * "Setting up your account": what a learner sees the moment they've picked a
 * Google account or sent their email, until the server answers. Without it
 * the screen sat silent for seconds after the popup closed (founder,
 * 2026-12-13). Tey plus three steps that tick on their own; the last one
 * ("Ready") only ticks once the caller says `done`, so it never lies.
 */

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import styles from './SettingUpPanel.module.css';

const TEY_SRC = '/User onbarding Assets/tey/thinking.webp';
const TEY_DONE_SRC = '/User onbarding Assets/tey/cheering.webp';

export const SIGNUP_STEPS = ['Checking your account', 'Saving your progress', 'Ready'] as const;
export const LOGIN_STEPS = ['Checking your account', 'Loading your progress', 'Ready'] as const;

export function SettingUpPanel({
  title = 'Setting up your account',
  steps = SIGNUP_STEPS,
  done = false,
}: {
  title?: string;
  steps?: readonly string[];
  /** The server answered: tick the last step. */
  done?: boolean;
}) {
  const reduce = useReducedMotion();
  // Steps before the last advance on a timer; the last waits for `done`.
  const [timed, setTimed] = useState(0);
  useEffect(() => {
    if (timed >= steps.length - 2) return;
    const t = window.setTimeout(() => setTimed((s) => s + 1), 900);
    return () => window.clearTimeout(t);
  }, [timed, steps.length]);
  const active = done ? steps.length : timed;

  return (
    <div className={styles.panel} role="status" aria-live="polite">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={done ? TEY_DONE_SRC : TEY_SRC} alt="" width={112} height={112} className={styles.tey} />
      <h2 className={styles.title}>{done ? 'All set!' : title}</h2>
      <ol className={styles.steps}>
        {steps.map((label, i) => {
          const state = i < active ? 'done' : i === active ? 'active' : 'todo';
          return (
            <motion.li
              key={label}
              className={styles.step}
              data-state={state}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : i * 0.06, duration: 0.18 }}
            >
              <span className={styles.mark} aria-hidden="true">
                {state === 'done' ? (
                  <Glyph name="check" size={16} strokeWidth={3.6} />
                ) : state === 'active' ? (
                  <span className={styles.spinner} />
                ) : null}
              </span>
              <span>
                {label}
                {state === 'active' ? '…' : ''}
              </span>
              <span className="sr-only">{state === 'done' ? ' (done)' : state === 'active' ? ' (in progress)' : ''}</span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/** A small spinner for buttons on light backgrounds (the Google button). */
export function InlineSpinner() {
  return <span className={styles.inlineSpinner} aria-hidden="true" />;
}

/** Firebase errors that just mean "the learner closed the popup". */
export function isPopupDismissed(err: unknown): boolean {
  const code = (err as { code?: string } | null)?.code;
  return code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/user-cancelled';
}
