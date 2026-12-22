/**
 * Teyro's sounds. Respects the silent switch and the learner's own settings.
 * They're made, and balanced against each other, by scripts/mix-sounds.mjs.
 */
import { setAudioModeAsync } from 'expo-audio';
import type { AudioBuffer } from 'react-native-audio-api';
import { engine, load, sound, unload, type Voice } from './engine';
import { duck } from './music';
import { isOn } from './settings';
import { SOUND_FILES } from './soundFiles';

export type Sound = keyof typeof SOUND_FILES;
const FILES: Record<Sound, number[]> = SOUND_FILES;

/** The music bows under these, for this long. */
const BIG: Partial<Record<Sound, number>> = {
  gate: 1300, gateReflect: 1800, fill: 1300, complete: 2600, perfect: 3400, streak: 2600, streakSaved: 2000, streakLost: 2200, chestOpen: 2600, promise: 2000, pro: 3200, course: 4200,
  bolt: 700, thunder: 1700, run3: 900, run5: 1200, run7: 1700, run10: 2200, run15: 3000, tumbleBig: 1700, offer: 1200, bank: 1300, ride: 1100, surprise: 1300, comeback: 1300, award: 2600, levelUp: 2400, promoted: 3000, joinBoard: 2300,
  rankUp: 1200, quest: 1300, friend: 1300, duelStart: 1800, duelWin: 2600, duelLose: 2000, duelTie: 1600, weekDone: 1500, noHearts: 1800, countGo: 900,
};

/** Loaded before the first screen, so the first touch already has its sound. */
const FIRST: Sound[] = ['tap', 'tab', 'select', 'next', 'back', 'sheetOpen', 'sheetClose', 'launch', 'locked'];
/** What a lesson is likely to need, loaded as it opens. */
const LESSON: Sound[] = [
  'start', 'selectApply', 'selectReflect', 'leap', 'snap', 'hopOut', 'match', 'deal', 'wrong', 'fly', 'gate', 'gateReflect', 'fill', 'tumble', 'run2', 'surge', 'bolt', 'thunder', 'run3', 'run5', 'crack', 'bank', 'ride', 'offer', 'hint', 'skip', 'heartLost', 'surprise',
  'comeback', 'tumbleBig', 'run7', 'run10', 'complete', 'perfect', 'levelUp', 'stat', 'countDone', 'fixMistakes', 'stay', 'textIn', 'textOut', 'key', 'like',
];
/** Fanfares are the heavy ones. Only this many stay in memory; the ones not heard for longest make way. */
const ROOM = 22;

const ready = new Map<Sound, (AudioBuffer | null)[]>();
const fetching = new Map<Sound, Promise<void>>();

function prepare(name: Sound): Promise<void> {
  if (ready.has(name)) return Promise.resolve();
  let p = fetching.get(name);
  if (!p) {
    p = Promise.all(FILES[name].map(load)).then((buffers) => {
      ready.set(name, buffers);
      fetching.delete(name);
      makeRoom(name);
    });
    fetching.set(name, p);
  }
  return p;
}

function makeRoom(keep: Sound): void {
  const heavy = [...ready.keys()].filter((n) => BIG[n]);
  for (const name of heavy.slice(0, Math.max(0, heavy.length - ROOM))) {
    if (name === keep) continue;
    ready.delete(name);
    FILES[name].forEach(unload);
  }
}

/** One after another, so loading never takes a frame from what's on screen. */
async function prepareAll(names: Sound[]): Promise<void> {
  for (const name of names) await prepare(name);
}

/** Called when the app opens. */
export function loadSounds(): void {
  // For the videos and recordings inside lessons: on top of the learner's own music, never instead of it.
  void setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => undefined);
  if (!engine()) return;
  void Promise.all(FIRST.map(prepare)).then(() => prepareAll((Object.keys(FILES) as Sound[]).filter((n) => !BIG[n])));
}
export const loadLessonSounds = () => void prepareAll(LESSON);

const last = new Map<Sound, number>();
/** Any take but the one just heard. */
function takeOf(name: Sound, takes: number): number {
  if (takes === 1) return 0;
  const before = last.get(name) ?? -1;
  const n = before < 0 ? Math.floor(Math.random() * takes) : (before + 1 + Math.floor(Math.random() * (takes - 1))) % takes;
  last.set(name, n);
  return n;
}

/** Where in a lesson the learner is: choosing an answer sounds different in each part. */
type Place = 'learn' | 'apply' | 'reflect';
let place: Place = 'learn';
export const soundsLike = (p: Place) => {
  place = p;
};
const HERE: Partial<Record<Sound, Record<Place, Sound>>> = { select: { learn: 'select', apply: 'selectApply', reflect: 'selectReflect' } };

const playing = new Map<Sound, Voice>();
/** Later than this and a sound belongs to something that has already happened. */
const LATE_MS = 350;

export interface PlayOptions {
  /** Seconds from now, kept by the sound engine's own clock. */
  wait?: number;
  level?: number;
  /** 1 is as recorded; higher is quicker and higher. */
  rate?: number;
}

export function play(asked: Sound, o: PlayOptions = {}): void {
  if (!isOn('sounds')) return;
  const name = HERE[asked]?.[place] ?? asked;
  const under = BIG[name];
  if (under) duck(under + (o.wait ?? 0) * 1000);
  const go = () => {
    try {
      const takes = ready.get(name);
      const buffer = takes?.[takeOf(name, takes.length)];
      const voice = buffer && sound(buffer, o);
      if (voice) playing.set(name, voice);
    } catch {
      // A sound that can't play never gets in the way of a lesson.
    }
  };
  if (ready.has(name)) {
    if (BIG[name]) {
      // Just used: back to the end of the queue.
      const kept = ready.get(name)!;
      ready.delete(name);
      ready.set(name, kept);
    }
    return go();
  }
  const at = Date.now();
  void prepare(name).then(() => Date.now() - at < LATE_MS + (o.wait ?? 0) * 1000 && go());
}

export function hush(name: Sound): void {
  try {
    playing.get(name)?.source.stop();
  } catch {
    // Already quiet.
  }
  playing.delete(name);
}

/** Each right answer in a row rings one step higher, up to twelve; then the top one changes its sparkle. */
export function correctSound(run: number): Sound {
  if (run <= 12) return `right${Math.max(1, run) as 1}`;
  return (['right13', 'right14', 'right12'] as const)[(run - 13) % 3];
}
export const playCorrect = (run: number) => play(correctSound(run));
/** Each step through the lesson plays the next note of one rising tune. */
export const playStep = (note: number) => play(`step${Math.max(1, Math.min(8, note)) as 1}`);
/** The `i`th tick of a number counting up, out of `of`: it climbs as it goes. */
export const playCount = (i: number, of: number) => play(`count${Math.max(1, Math.min(8, Math.ceil((i / Math.max(1, of)) * 8))) as 1}`);
