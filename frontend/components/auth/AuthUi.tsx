'use client';

/**
 * Shared pieces for the student auth screens (welcome / log in / sign up /
 * reset), Duolingo-style: a grouped field box, chunky 3D buttons, a white
 * Google button, and an error line that shakes. Styles in Auth.module.css.
 */

import React from 'react';
import { Glyph } from '@/components/art/Glyph';
import { FaGoogle } from 'react-icons/fa';
import { InlineSpinner } from './SettingUpPanel';
import { playSound } from '@/lib/audio/lessonSounds';
import { playHaptic } from '@/lib/haptics';
import styles from './Auth.module.css';
import { suggestEmail } from '@/lib/auth/emailTypo';

export { styles as authStyles };

/** The grouped box Duolingo stacks its inputs in. */
export function FieldGroup({ children }: { children: React.ReactNode }) {
  return <div className={styles.fieldGroup}>{children}</div>;
}

export function Field({
  label,
  trailing,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  trailing?: React.ReactNode;
  /** React 19 passes refs as props; lets a form move focus into this input. */
  ref?: React.Ref<HTMLInputElement>;
}) {
  return (
    <label className={styles.field}>
      <span className="sr-only">{label}</span>
      <input className={styles.input} placeholder={label} {...input} />
      {trailing}
    </label>
  );
}

export function PrimaryButton({
  children,
  busy = false,
  tone = 'blue',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean; tone?: 'blue' | 'green' }) {
  return (
    <button
      {...rest}
      className={`${styles.primary} ${tone === 'green' ? styles.primaryGreen : ''} ${rest.className ?? ''}`}
      disabled={busy || rest.disabled}
      aria-busy={busy}
    >
      {busy && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}

export function SecondaryButton({ children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={`${styles.secondary} ${rest.className ?? ''}`}>
      {children}
    </button>
  );
}

export function GoogleButton({ onClick, disabled, busy = false }: { onClick: () => void; disabled?: boolean; busy?: boolean }) {
  return (
    <SecondaryButton
      type="button"
      disabled={disabled || busy}
      aria-busy={busy}
      onClick={() => {
        playSound('navTap', 2);
        playHaptic('light', false);
        onClick();
      }}
    >
      {busy ? <InlineSpinner /> : <FaGoogle className={styles.google} aria-hidden="true" />}
      {busy ? 'Opening Google…' : 'Continue with Google'}
    </SecondaryButton>
  );
}

export function Divider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span />
      OR
      <span />
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p key={message} className={styles.error} role="alert">
      <Glyph name="alert" size={20} />
      {message}
    </p>
  );
}

/**
 * "Did you mean jane@gmail.com?" — one tap fixes a mistyped domain before the
 * verification email goes nowhere. Renders nothing for a normal address.
 */
export function EmailTypoHint({ email, onFix }: { email: string; onFix: (fixed: string) => void }) {
  const suggestion = suggestEmail(email);
  if (!suggestion) return null;
  return (
    <p className={styles.typoHint} role="status">
      Did you mean{' '}
      <button
        type="button"
        className={styles.typoFix}
        onClick={() => {
          playSound('navTap', 2);
          onFix(suggestion);
        }}
      >
        {suggestion}
      </button>
      ?
    </p>
  );
}
