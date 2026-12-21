import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSWRConfig } from 'swr';
import { api, setUnauthorizedHandler } from './api';
import { wipeDevice } from './cache';
import { flushOutbox, readOutbox, resetOutbox } from './outbox';
import { storage } from './storage';

const FLAG = 'signed-in';
const LAST_EMAIL = 'last-email';

interface Session {
  signedIn: boolean;
  /** The server has just signed this learner in: open the app. */
  begin: (email: string) => void;
  signOut: () => Promise<void>;
  /** The account is gone: nothing is sent, and nothing of theirs stays on the phone. */
  forget: () => Promise<void>;
}

const SessionContext = createContext<Session | null>(null);

const tidy = (email: string) => email.trim().toLowerCase();

export function SessionProvider({ children }: { children: ReactNode }) {
  const { mutate } = useSWRConfig();
  // Trusted on launch so the app opens straight to the path; the first
  // request answers 401 if the session has ended, and that signs out.
  const [signedIn, setSignedIn] = useState(() => storage.get(FLAG) === '1');

  const value = useMemo<Session>(() => {
    const begin = (email: string) => {
      // Lessons finished offline wait out an expired session, but only for
      // the same learner.
      const waiting = storage.get(LAST_EMAIL) === email ? readOutbox() : [];
      wipeDevice();
      resetOutbox(waiting);
      storage.set(FLAG, '1');
      storage.set(LAST_EMAIL, email);
      setSignedIn(true);
    };
    const forget = async () => {
      // The server revokes the token; offline, the phone still forgets everything.
      await api('/api/auth/logout', { method: 'POST', isAuthCall: true }).catch(() => undefined);
      wipeDevice();
      resetOutbox();
      setSignedIn(false);
      void mutate(() => true, undefined, { revalidate: false });
    };
    return {
      signedIn,
      begin: (email) => begin(tidy(email)),
      signOut: async () => {
        await flushOutbox();
        await forget();
      },
      forget,
    };
  }, [signedIn, mutate]);

  useEffect(
    () =>
      setUnauthorizedHandler(() => {
        const email = storage.get(LAST_EMAIL);
        const waiting = readOutbox();
        wipeDevice();
        resetOutbox(waiting);
        if (email) storage.set(LAST_EMAIL, email);
        setSignedIn(false);
        void mutate(() => true, undefined, { revalidate: false });
      }),
    [mutate],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Session {
  const s = useContext(SessionContext);
  if (!s) throw new Error('useSession needs SessionProvider');
  return s;
}
