/** One thing the whole app can see: set from anywhere, shown by whoever is listening. */
import { useSyncExternalStore } from 'react';

export interface Signal<T> {
  set: (next: T | null) => void;
  get: () => T | null;
  hear: (f: () => void) => () => void;
}

export function signal<T>(): Signal<T> {
  let now: T | null = null;
  const heard = new Set<() => void>();
  const hear = (f: () => void) => {
    heard.add(f);
    return () => void heard.delete(f);
  };
  const get = () => now;
  return {
    set: (next) => {
      now = next;
      heard.forEach((f) => f());
    },
    get,
    hear,
  };
}

/** A named hook, not a method: the React compiler only treats `useSomething` as a hook, and would skip `signal.use()`. */
export const useSignal = <T>(s: Signal<T>): T | null => useSyncExternalStore(s.hear, s.get, s.get);
