/** Which challenges were solved on this phone. */
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { storage } from '../storage';
import { CHALLENGES } from './examples';

const KEY = 'code:solved';
let held: string[] | null = null;
const read = () => (storage.get(KEY) ?? '').split(',').filter((id) => CHALLENGES.some((c) => c.id === id));

export function useSolved() {
  const [solved, setSolved] = useState(() => held ?? read());
  // Coming back from a challenge, the list already knows.
  useFocusEffect(useCallback(() => setSolved(held ?? read()), []));
  return { solved };
}

export function markSolved(id: string): void {
  // Writes land a moment later, so what was just solved is also held here.
  held = [...new Set([...(held ?? read()), id])];
  storage.set(KEY, held.join(','));
}

/** Someone else is on this phone now. */
export const forgetSolved = () => {
  held = null;
};
