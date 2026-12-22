/**
 * The on-device cache behind every screen. SWR asks it for a key; if memory
 * doesn't have it, the last saved answer is read from storage right there,
 * so a returning learner sees their path and lesson at once, and the network
 * only refreshes them.
 */
import type { Cache, State } from 'swr';
import { forgetSaved } from './saved';
import { keepSettings } from './settings';
import { forgetSolved } from './code/solved';
import { storage } from './storage';

const PREFIX = 'cache:';
const memory = new Map<string, State<unknown>>();
const saved = new Map<string, unknown>();

const persists = (key: string) => key.startsWith('/api/');

export const deviceCache: Cache<unknown> = {
  keys: () => memory.keys(),
  get(key) {
    const held = memory.get(key);
    if (held || !persists(key)) return held;
    const raw = storage.get(PREFIX + key);
    if (!raw) return undefined;
    try {
      const data: unknown = JSON.parse(raw);
      const state: State<unknown> = { data };
      saved.set(key, data);
      memory.set(key, state);
      return state;
    } catch {
      return undefined;
    }
  },
  set(key, state) {
    memory.set(key, state);
    // SWR also writes on loading flips; only new data is worth a disk write.
    if (!persists(key) || state.data === undefined || saved.get(key) === state.data) return;
    saved.set(key, state.data);
    storage.set(PREFIX + key, JSON.stringify(state.data));
  },
  delete(key) {
    memory.delete(key);
    saved.delete(key);
    storage.remove(PREFIX + key);
  },
};

/** Sign-out: nothing of this learner's stays on the phone. */
export function wipeDevice(): void {
  memory.clear();
  saved.clear();
  storage.clear();
  forgetSolved();
  keepSettings();
  forgetSaved();
}
