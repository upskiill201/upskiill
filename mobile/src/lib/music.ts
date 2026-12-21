/**
 * Background music: one quiet loop at a time, faded in and out, and lowered
 * under the big moments. Screens say what they want with useMusic.
 */
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import duel from '~assets/sounds/duel.m4a';
import glow from '~assets/sounds/glow.m4a';
import lesson from '~assets/sounds/lesson.m4a';
import roll from '~assets/sounds/roll.m4a';
import world from '~assets/sounds/world.m4a';
import { isOn, onSettings } from './settings';

/** Welcome, a lesson, a lesson going well, a duel, and the rewards after either. */
const FILES = { world, lesson, roll, duel, glow };
export type Track = keyof typeof FILES;

const LEVEL: Record<Track, number> = { world: 0.4, lesson: 0.28, roll: 0.3, duel: 0.34, glow: 0.32 };
const STEP_MS = 50;
const FADE_MS = 700;

interface Deck {
  player: AudioPlayer;
  volume: number;
}
const decks = new Map<Track, Deck>();
let wanted: Track | null = null;
let bowedUntil = 0;
let timer: ReturnType<typeof setInterval> | null = null;

function deckFor(track: Track): Deck {
  let d = decks.get(track);
  if (!d) {
    const player = createAudioPlayer(FILES[track]);
    player.loop = true;
    player.volume = 0;
    d = { player, volume: 0 };
    decks.set(track, d);
  }
  return d;
}

/** Walks every track towards how loud it should be, and rests once they're there. */
function step() {
  const bowed = Date.now() < bowedUntil;
  let moving = bowed;
  for (const [track, d] of decks) {
    const target = track === wanted && isOn('music') ? LEVEL[track] * (bowed ? 0.2 : 1) : 0;
    const by = (LEVEL[track] * STEP_MS) / FADE_MS;
    const volume = d.volume < target ? Math.min(target, d.volume + by) : Math.max(target, d.volume - by * (bowed ? 3 : 1));
    if (volume !== d.volume) {
      d.volume = volume;
      d.player.volume = volume;
      if (volume === 0) d.player.pause();
    }
    if (volume !== target) moving = true;
  }
  if (!moving && timer) {
    clearInterval(timer);
    timer = null;
  }
}

function settle() {
  try {
    if (wanted && isOn('music') && AppState.currentState !== 'background') deckFor(wanted).player.play();
    timer ??= setInterval(step, STEP_MS);
  } catch {
    // Music that can't play is only ever missed, never in the way.
  }
}

export function duck(ms: number): void {
  if (!wanted) return;
  bowedUntil = Date.now() + ms;
  settle();
}

onSettings(settle);
AppState.addEventListener('change', (s) => {
  if (s === 'active') settle();
  else if (s === 'background') for (const d of decks.values()) d.player.pause();
});

/** What plays while this is on screen. `undefined` leaves it to whoever else is asking. */
export function useMusic(track: Track | null | undefined): void {
  useEffect(() => {
    if (track === undefined) return;
    wanted = track;
    settle();
    return () => {
      wanted = null;
      settle();
    };
  }, [track]);
}
