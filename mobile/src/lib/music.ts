/**
 * Background music. Outside a lesson it's one quiet loop at a time. Inside,
 * it's a song in layers that all start together: the run brings them in one
 * by one, and a miss takes them away. Everything bows under the big moments.
 */
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import duel from '~assets/sounds/duel.m4a';
import glow from '~assets/sounds/glow.m4a';
import world from '~assets/sounds/world.m4a';
import { engine, load, unload, wake, type Voice } from './engine';
import { isOn, onSettings } from './settings';
import { LEAD_IN, SONG_FILES } from './soundFiles';

/** Welcome, a duel, and the rewards after either. */
const FILES = { world, duel, glow };
export type Track = keyof typeof FILES;

const LEVEL: Record<Track, number> = { world: 0.4, duel: 0.34, glow: 0.32 };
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

// ── A lesson's song ─────────────────────────────────────────────────────

export type SongName = keyof typeof SONG_FILES;
export const SONGS = Object.keys(SONG_FILES) as SongName[];
type Layer = keyof (typeof SONG_FILES)['bounce']['layers'];
export type Mix = Record<Layer, number>;

export interface Mood {
  part: 'learn' | 'apply' | 'reflect';
  /** Right answers in a row. */
  run: number;
  /** A lot rides on the next answer. */
  tense: boolean;
}

/** How loud each layer is. Pure, so tests pin the climb. */
export function mixFor({ part, run, tense }: Mood): Mix {
  if (part === 'learn') return { bed: 0.75, drums: 0, bass: 0, lead: 0, fire: 0, tense: 0 };
  if (part === 'reflect') return { bed: 0.6, drums: 0, bass: 0, lead: 0, fire: 0, tense: 0 };
  return {
    bed: tense ? 0.45 : 0.8,
    drums: run >= 2 ? (tense ? 0.6 : 1) : 0.35,
    bass: run >= 3 ? 1 : 0,
    lead: run >= 7 ? 1 : run >= 5 ? 0.8 : 0,
    fire: run >= 10 ? 1 : run >= 7 ? 0.45 : 0,
    tense: tense ? 1 : 0,
  };
}

const SONG_LEVEL = 0.3;
const LAYERS: Layer[] = ['bed', 'drums', 'bass', 'lead', 'fire', 'tense'];
interface Playing {
  voices: Partial<Record<Layer, Voice>>;
  bus: ReturnType<NonNullable<ReturnType<typeof engine>>['createGain']>;
}
let song: Playing | null = null;
let mood: Mood = { part: 'learn', run: 0, tense: false };
let round = 0;

/** Turns the layers to where the mood wants them: quickly down, more gently up. */
function mixSong() {
  const c = engine();
  if (!song || !c) return;
  const mix = mixFor(mood);
  for (const layer of LAYERS) {
    const g = song.voices[layer]?.gain.gain;
    if (g) g.setTargetAtTime(mix[layer], c.currentTime, mix[layer] < g.value ? 0.05 : 0.28);
  }
  song.bus.gain.setTargetAtTime(isOn('music') ? SONG_LEVEL : 0, c.currentTime, 0.2);
}
onSettings(mixSong);

async function startSong(name: SongName) {
  const mine = ++round;
  const { layers, secs } = SONG_FILES[name];
  const buffers = await Promise.all(LAYERS.map((l) => load(layers[l])));
  const c = engine();
  if (!c || mine !== round) return;
  try {
    wake();
    const bus = c.createGain();
    bus.gain.value = 0;
    bus.connect(c.destination);
    const at = c.currentTime + 0.12;
    const voices: Playing['voices'] = {};
    LAYERS.forEach((layer, i) => {
      const buffer = buffers[i];
      if (!buffer) return;
      const source = c.createBufferSource();
      const gain = c.createGain();
      source.buffer = buffer;
      source.loop = true;
      source.loopStart = LEAD_IN;
      source.loopEnd = LEAD_IN + secs;
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(bus);
      source.start(at, LEAD_IN);
      voices[layer] = { source, gain };
    });
    song = { voices, bus };
    mixSong();
  } catch {
    // Missed, never in the way.
  }
}

function stopSong(name: SongName) {
  round++;
  const c = engine();
  const s = song;
  song = null;
  if (s && c) {
    s.bus.gain.setTargetAtTime(0, c.currentTime, 0.15);
    setTimeout(() => {
      for (const v of Object.values(s.voices)) {
        try {
          v.source.stop();
          v.source.disconnect();
        } catch {
          // Already gone.
        }
      }
      s.bus.disconnect();
    }, 900);
  }
  // Two more lessons may never come: give the memory back.
  Object.values(SONG_FILES[name].layers).forEach(unload);
}

/** The song under this lesson. Null keeps quiet, for watching and listening. */
export function useSong(name: SongName | null, { part, run, tense }: Mood): void {
  useEffect(() => {
    mood = { part, run, tense };
    mixSong();
  }, [part, run, tense]);
  useEffect(() => {
    if (!name) return;
    void startSong(name);
    return () => stopSong(name);
  }, [name]);
}

export function duck(ms: number): void {
  const c = engine();
  if (song && c && isOn('music')) {
    const g = song.bus.gain;
    g.setTargetAtTime(SONG_LEVEL * 0.22, c.currentTime, 0.04);
    g.setTargetAtTime(SONG_LEVEL, c.currentTime + ms / 1000, 0.3);
  }
  if (!wanted) return;
  bowedUntil = Date.now() + ms;
  settle();
}
