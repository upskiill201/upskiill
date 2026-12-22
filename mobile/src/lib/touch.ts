/** What a finger feels and hears the moment it lands, before the app has done anything about it. */
import { haptic } from './haptics';
import { play, type Sound } from './sounds';

export interface Touch {
  /** The buzz. */
  feel?: 'tap' | 'select' | 'press';
  /** Null when what the touch does makes its own sound. */
  sound?: Sound | null;
}

export function touch(feel: NonNullable<Touch['feel']>, sound: Touch['sound']): void {
  haptic[feel]();
  if (sound) play(sound);
}

/** Things inside a page that scrolls wait this long, so a swipe that starts on them stays silent. */
export const SWIPE_MS = 40;
