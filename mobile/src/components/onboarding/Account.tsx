/** Logging in and signing up, inside the same sheet as everything else. */
import * as WebBrowser from 'expo-web-browser';
import { useRef, useState, type ComponentRef } from 'react';
import { StyleSheet, type TextInput } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { api, apiOrigin, ApiError } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { calm } from '~/theme/motion';
import { color } from '~/theme/tokens';

export type AccountView = 'login' | 'signup' | 'code' | 'forgot' | 'sent';

export const ACCOUNT_LINE: Record<AccountView, string> = {
  login: 'Oh, now you remember me. Your path is right where you left it.',
  signup: "Let's save all this, so it's here tomorrow.",
  code: 'I emailed you a 6-digit code. Go and look.',
  forgot: "Happens to everyone. What's your email?",
  sent: 'Sent! Choose a new password, then log in here.',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const tidy = (e: string) => e.trim().toLowerCase();

interface AccountProps {
  view: AccountView;
  onView: (v: AccountView) => void;
  name?: string;
  /** Onboarding's answers, sent with the new account. */
  onboarding?: Record<string, unknown>;
  /** The server has signed them in. */
  onIn: (email: string) => Promise<void>;
}

export function Account({ view, onView, name, onboarding, onIn }: AccountProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const next = useRef<ComponentRef<typeof TextInput>>(null);

  const go = (v: AccountView) => {
    setError(null);
    onView(v);
  };
  const run = async (work: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    await work().catch((err: unknown) => {
      haptic.error();
      setError(err instanceof Error ? err.message : "That didn't work. Try again in a moment.");
    });
    setBusy(false);
  };
  const resend = () => api('/api/auth/resend-verification', { method: 'POST', body: { email: tidy(email) }, isAuthCall: true });

  const logIn = () =>
    run(async () => {
      try {
        await api('/api/auth/login', { method: 'POST', body: { email: tidy(email), password }, isAuthCall: true });
      } catch (err) {
        if (!(err instanceof ApiError)) throw err;
        if (err.message === 'Incorrect credentials') throw new Error("That email and password don't match. Check them and try again.");
        if (err.body?.requiresVerification !== true) throw err;
        await resend().catch(() => undefined);
        onView('code');
        return;
      }
      await onIn(tidy(email));
    });

  const signUp = () =>
    run(async () => {
      if (!EMAIL.test(tidy(email))) throw new Error("That email doesn't look quite right.");
      if (password.length < 8) throw new Error('Use at least 8 characters for your password.');
      const fullName = name?.trim() || tidy(email).split('@')[0];
      const made = await api<{ linked?: boolean; verified?: boolean } | null>('/api/auth/signup', {
        method: 'POST',
        body: { email: tidy(email), fullName, password, role: 'STUDENT', onboarding },
        isAuthCall: true,
      }).catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 409) throw new Error('You already have a Teyro account with this email. Log in instead.');
        throw err;
      });
      if (made?.linked && made.verified) await onIn(tidy(email));
      else onView('code');
    });

  const confirm = (digits = code) =>
    run(async () => {
      await api('/api/auth/verify-code', { method: 'POST', body: { email: tidy(email), code: digits }, isAuthCall: true });
      await onIn(tidy(email));
    });

  const sendReset = () =>
    run(async () => {
      await api('/api/auth/forgot-password', { method: 'POST', body: { email: tidy(email), role: 'STUDENT' }, isAuthCall: true });
      onView('sent');
    });

  const isSignup = view === 'signup';
  return (
    <Animated.View key={view} entering={calm(FadeInDown)} style={styles.stack}>
      {view !== 'code' && view !== 'sent' && (
        <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" textContentType="username" autoComplete="email" returnKeyType={view === 'forgot' ? 'send' : 'next'} onSubmitEditing={() => (view === 'forgot' ? void sendReset() : next.current?.focus())} />
      )}
      {(view === 'login' || isSignup) && (
        <Field
          ref={next}
          secret
          label={isSignup ? 'Choose a password' : 'Password'}
          value={password}
          onChangeText={setPassword}
          textContentType={isSignup ? 'newPassword' : 'password'}
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          returnKeyType="go"
          onSubmitEditing={() => void (isSignup ? signUp() : logIn())}
        />
      )}
      {view === 'code' && (
        <>
          <Field
            big
            label="6-digit code"
            placeholder="000000"
            value={code}
            onChangeText={(t) => {
              const digits = t.replace(/\D/g, '').slice(0, 6);
              setCode(digits);
              // The sixth digit is the answer: no button needed.
              if (digits.length === 6) void confirm(digits);
            }}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            autoFocus
          />
          <Txt size={14} center color={color.textSecondary}>
            Sent to {tidy(email)}
          </Txt>
        </>
      )}
      {error && (
        <Txt accessibilityLiveRegion="polite" weight="bold" size={15} color={color.wrongInk}>
          {error}
        </Txt>
      )}
      {view === 'login' && <Button label="Log in" busy={busy} disabled={!email.includes('@') || !password} onPress={() => void logIn()} />}
      {isSignup && <Button label="Save my progress" busy={busy} disabled={!email.includes('@') || !password} onPress={() => void signUp()} />}
      {view === 'code' && <Button label="Confirm" busy={busy} disabled={code.length !== 6} onPress={() => void confirm()} />}
      {view === 'forgot' && <Button label="Send link" busy={busy} disabled={!email.includes('@')} onPress={() => void sendReset()} />}
      {view === 'sent' && <Button label="Back to log in" onPress={() => go('login')} />}

      {view === 'login' && <Link label="Forgot your password?" onPress={() => go('forgot')} />}
      {isSignup && <Link label="I already have an account" onPress={() => go('login')} />}
      {view === 'code' && (
        <Link
          label={resent ? 'Sent again. Check your spam folder too.' : 'Send it again'}
          onPress={() => {
            setResent(true);
            void resend().catch(() => setResent(false));
          }}
        />
      )}
      {(view === 'login' || isSignup) && (
        <Txt size={12.5} color={color.textSecondary} center>
          By continuing, you agree to our{' '}
          <Txt size={12.5} weight="bold" color={color.brand} onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/terms`)}>
            Terms
          </Txt>{' '}
          and{' '}
          <Txt size={12.5} weight="bold" color={color.brand} onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/privacy`)}>
            Privacy Policy
          </Txt>
          .
        </Txt>
      )}
    </Animated.View>
  );
}

function Link({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Tap accessibilityRole="button" onPress={onPress} style={styles.link}>
      <Txt weight="heavy" size={15} center color={color.brand}>
        {label}
      </Txt>
    </Tap>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 14 },
  link: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
