/** What this phone should do, whoever is signed in: sounds, music, vibration, reminders. All on until turned off. */
import { useSyncExternalStore } from 'react';
import { storage } from './storage';

export type Setting = 'sounds' | 'music' | 'vibration' | 'reminders';

const NAMES: Setting[] = ['sounds', 'music', 'vibration', 'reminders'];
const at = (s: Setting) => `setting:${s}`;
const listeners = new Set<() => void>();
const held = Object.fromEntries(NAMES.map((s) => [s, storage.get(at(s)) !== 'off'])) as Record<Setting, boolean>;

export const isOn = (s: Setting): boolean => held[s];

export function turn(s: Setting, on: boolean): void {
  held[s] = on;
  storage.set(at(s), on ? 'on' : 'off');
  listeners.forEach((tell) => tell());
}

/** Signing out empties the phone's storage; these aren't the learner's, so they go back in. */
export function keepSettings(): void {
  for (const s of NAMES) if (!held[s]) storage.set(at(s), 'off');
}

export function onSettings(tell: () => void): () => void {
  listeners.add(tell);
  return () => listeners.delete(tell);
}

export const useSetting = (s: Setting): boolean => useSyncExternalStore(onSettings, () => held[s]);
