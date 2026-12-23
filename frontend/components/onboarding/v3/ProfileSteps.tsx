'use client';

/**
 * Onboarding, right after signup (founder, 2026-10-28):
 *
 *   character → "Pick your character": one tap on a character with a
 *               personality (Crack Coder, Per My Last Email, Objection!…).
 *               No builder here — "make it yours later from your profile".
 *               A real photo is offered, but quietly: few upload one now.
 *   class     → "Meet your class": everyone who joined Teyro this week, on
 *               any topic (founder, 2026-12-13: by-course classes were
 *               empty), with one-tap buddy requests that answer instantly —
 *               your first connections before your first full lesson.
 */

import React, { memo, useCallback, useEffect, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { motion, useReducedMotion } from 'framer-motion';
import Avatar from '@/components/ui/Avatar';
import AvatarSheet from '@/components/avatar/AvatarSheet';
import { Glyph } from '@/components/art/Glyph';
import { Btn, Footer, Screen } from '@/components/kit/Kit';
import { useHydrated } from '@/components/studio/useHydrated';
import { builtAvatarUrl, isPhoto } from '@/lib/avatar/avatar';
import { useSaveAvatar } from '@/lib/avatar/client';
import { PERSONAS, type Persona } from '@/lib/avatar/personas';
import { useMe } from '@/hooks/useMe';
import { NETWORK_KEYS, requestBuddy, type CohortPayload } from '@/lib/network';
import { fetcher } from '@/lib/swr';
import { prefetchCohort } from '@/lib/onboarding/v3/prefetch';
import { playOnboardingCue } from '@/lib/audio/onboardingAudio';
import { celebrationHaptic, playHaptic } from '@/lib/haptics';
import styles from './ProfileSteps.module.css';

/** The first sound can take a moment to start; never let it hold up what they see. */
const afterPaint = (fn: () => void) => requestAnimationFrame(() => window.setTimeout(fn, 0));

/** A face that never redraws unless it's a different face: a tap stays instant on slow phones. */
const Face = memo(Avatar);

/** One character. Memoised: a tap redraws the two tiles that change, not all of them. */
const CharacterTile = memo(function CharacterTile(props: { persona: Persona; on: boolean; onPick: (p: Persona) => void }) {
  const { persona: p, on } = props;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      className={`${styles.tile} ${on ? styles.tileOn : ''}`}
      onClick={() => props.onPick(p)}
    >
      <Face src={builtAvatarUrl(p.config)} px={64} name={p.name} />
      <span className={styles.tileName}>{p.name}</span>
      <span className={styles.tileVibe}>{p.vibe}</span>
    </button>
  );
});

// ── Pick your character ──────────────────────────────────────────────────

export function CharacterStep(props: { direction: 1 | -1; name?: string; onDone: () => void }) {
  const { avatarUrl } = useMe();
  const save = useSaveAvatar();
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<Persona | null>(null);
  const [photoSheet, setPhotoSheet] = useState(false);
  const hasPhoto = isPhoto(avatarUrl);
  const { mutate } = useSWRConfig();

  // Warm the next screen's class list while they pick, so it opens full.
  useEffect(() => prefetchCohort(mutate), [mutate]);

  // The highlight first, then the sound.
  const pick = useCallback((p: Persona) => {
    setPicked(p);
    playHaptic('selection');
    afterPaint(() => playOnboardingCue('optionSelect'));
  }, []);

  // Straight on: the pick saves behind the next screen, with one more try if
  // it fails (they can always change it from their profile).
  const confirm = () => {
    if (picked) {
      const url = builtAvatarUrl(picked.config);
      celebrationHaptic('soft');
      save(url)
        .catch(() => save(url))
        .catch(() => undefined);
    }
    props.onDone();
  };

  return (
    <Screen
      stepKey="character"
      direction={props.direction}
      footer={
        <Footer>
          <Btn variant="green" disabled={!picked && !hasPhoto} onClick={confirm}>
            {picked ? `I'm ${picked.name}` : hasPhoto ? 'Continue' : 'Pick one to continue'}
          </Btn>
        </Footer>
      }
    >
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h1 className={styles.title}>{props.name ? `Pick your character, ${props.name}` : 'Pick your character'}</h1>
          <p className={styles.lead}>It&apos;s how classmates and buddies see you. You can build your own look any time from your profile.</p>
        </div>

        <motion.div
          className={styles.pickedCard}
          key={picked?.id ?? 'none'}
          initial={reduce ? false : { scale: 0.96, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 26 }}
        >
          {picked ? (
            <>
              <Avatar src={builtAvatarUrl(picked.config)} px={88} name={picked.name} />
              <span className={styles.pickedText}>
                <strong>{picked.name}</strong>
                <span className={styles.pickedVibe}>{picked.vibe}</span>
                <span className={styles.pickedLine}>&ldquo;{picked.line}&rdquo;</span>
              </span>
            </>
          ) : hasPhoto ? (
            <>
              <Avatar src={avatarUrl} px={88} name="You" />
              <span className={styles.pickedText}>
                <strong>Your photo is in</strong>
                <span className={styles.pickedLine}>Or pick a character instead.</span>
              </span>
            </>
          ) : (
            <span className={styles.pickedEmpty}>Tap a character that feels like you</span>
          )}
        </motion.div>

        <div className={styles.grid} role="radiogroup" aria-label="Characters">
          {PERSONAS.map((p) => (
            <CharacterTile key={p.id} persona={p} on={picked?.id === p.id} onPick={pick} />
          ))}
        </div>

        <button type="button" className={styles.photoLink} onClick={() => setPhotoSheet(true)}>
          <Glyph name="camera" size={16} strokeWidth={2.5} /> {hasPhoto ? 'Change your photo' : 'Or add a real photo'}
        </button>
      </div>
      <AvatarSheet open={photoSheet} onClose={() => setPhotoSheet(false)} />
    </Screen>
  );
}

// ── Meet your class ──────────────────────────────────────────────────────

const SHOW = 5;

export function ClassStep(props: { direction: 1 | -1; courseTitle?: string; onDone: () => void }) {
  const hydrated = useHydrated();
  const res = useSWR<CohortPayload>(NETWORK_KEYS.cohort, fetcher, { revalidateOnFocus: false });
  const data = hydrated ? res.data : undefined;
  const [sent, setSent] = useState<Record<string, 'sent' | 'error'>>({});
  const others = (data?.members ?? []).filter((m) => !m.isMe);
  const shown = others.slice(0, SHOW);
  const count = data?.members.length ?? 0;

  // Optimistic: the tap answers at once (cue, haptic, "Sent"); the request
  // runs behind it and only a failure flips the row to "Try again".
  const add = (id: string) => {
    setSent((s) => ({ ...s, [id]: 'sent' }));
    celebrationHaptic('soft');
    afterPaint(() => playOnboardingCue('reactionPositive'));
    // They picked their face a screen ago: no "add a photo?" ask here.
    requestBuddy(id, undefined, { askPhoto: false }).catch(() => {
      playHaptic('error');
      setSent((s) => ({ ...s, [id]: 'error' }));
    });
  };

  const loading = !data && !res.error;

  return (
    <Screen
      stepKey="class"
      direction={props.direction}
      footer={
        <Footer>
          <Btn variant="green" onClick={props.onDone}>
            Continue
          </Btn>
        </Footer>
      }
    >
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h1 className={styles.title}>Meet your class</h1>
          <p className={styles.lead}>
            {count > 1
              ? `${count} people joined Teyro this week. Learn together and you'll keep going.`
              : loading
                ? 'Everyone who joined Teyro this week, learning anything.'
                : "You're one of the first to join this week. Your classmates will show up here as they arrive."}
          </p>
        </div>

        {loading ? (
          <div className={styles.classList} aria-busy="true" aria-label="Loading your class">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${styles.classRow} ${styles.skeleton}`}>
                <span className={styles.skelCircle} />
                <span className={styles.skelLine} />
              </div>
            ))}
          </div>
        ) : others.length === 0 ? (
          <div className={styles.emptyClass}>
            <div className={styles.faces} aria-hidden>
              {PERSONAS.slice(0, 5).map((p, i) => (
                <span key={p.id} className={styles.face} style={{ zIndex: 5 - i }}>
                  <Avatar src={builtAvatarUrl(p.config)} px={52} name="" />
                </span>
              ))}
            </div>
            <p className={styles.emptyText}>
              We&apos;ll tell you when your first classmates arrive, and you can find a study buddy from your Network tab.
            </p>
          </div>
        ) : (
          <ul className={styles.classList}>
            {shown.map((m) => {
              const st = sent[m.id];
              return (
                <li key={m.id} className={styles.classRow}>
                  <Face src={m.avatar} seed={m.id} name={m.name} px={48} />
                  <span className={styles.classText}>
                    <strong>{m.name}</strong>
                    <span>{m.learning ? `Learning ${m.learning}` : 'Just joined'}</span>
                  </span>
                  <button
                    type="button"
                    className={`${styles.addBtn} ${st === 'sent' ? styles.addBtnSent : ''}`}
                    disabled={st === 'sent'}
                    aria-live="polite"
                    onClick={() => add(m.id)}
                  >
                    {st === 'sent' ? (
                      <>
                        <Glyph name="check" size={14} strokeWidth={3} /> Sent
                      </>
                    ) : st === 'error' ? (
                      'Try again'
                    ) : (
                      <>
                        <Glyph name="userPlus" size={14} strokeWidth={2.75} /> Buddy up
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {others.length > SHOW && (
          <p className={styles.more}>+{others.length - SHOW} more in your Network tab</p>
        )}
      </div>
    </Screen>
  );
}
