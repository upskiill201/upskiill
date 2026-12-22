/**
 * No two lessons alike. Each one draws a colour, a song, a kind of spark and
 * one surprise, and never the same ones as the lesson before.
 */
import { SONGS, type SongName } from './music';
import { storage } from './storage';

export type Spark = 'square' | 'dot' | 'star' | 'dash' | 'drop';
export type Surprise = 'double' | 'speed' | 'allIn';
export type MoodColor = 'brand' | 'purple' | 'amber' | 'correct' | 'indigo';

const COLORS: MoodColor[] = ['correct', 'brand', 'purple', 'amber', 'indigo'];
const SPARKS: Spark[] = ['square', 'star', 'dash', 'dot', 'drop'];
const SURPRISES: Surprise[] = ['double', 'speed', 'allIn'];

export interface LessonMood {
  color: MoodColor;
  song: SongName;
  spark: Spark;
  surprise: Surprise | null;
  /** The question it lands on, counted from 0. */
  surpriseAt: number;
}
export type Drawn = [color: number, song: number, spark: number, surprise: number];

/** Any of `n` but the last one. */
const other = (n: number, last: number, r: number) => (last < 0 || last >= n ? Math.floor(r * n) : (last + 1 + Math.floor(r * (n - 1))) % n);

/** Surprises that pay need a server that pays the pot; the others are only for fun. */
export function drawMood(last: Drawn, questions: number, pot: boolean, rand: () => number = Math.random): { mood: LessonMood; drawn: Drawn } {
  const drawn: Drawn = [other(COLORS.length, last[0], rand()), other(SONGS.length, last[1], rand()), other(SPARKS.length, last[2], rand()), other(SURPRISES.length, last[3], rand())];
  const surprise = questions < 4 ? null : pot ? SURPRISES[drawn[3]] : 'speed';
  // Never the first question, and never the very last: that one has its own weight.
  const surpriseAt = surprise === 'allIn' ? questions - 1 : 1 + Math.floor(rand() * Math.max(1, questions - 3));
  return { mood: { color: COLORS[drawn[0]], song: SONGS[drawn[1]], spark: SPARKS[drawn[2]], surprise, surpriseAt }, drawn };
}

const KEY = 'last-mood';
export function moodForLesson(questions: number, pot: boolean): LessonMood {
  let last: Drawn = [-1, -1, -1, -1];
  try {
    last = (JSON.parse(storage.get(KEY) ?? 'null') as Drawn | null) ?? last;
  } catch {
    // Whatever was there, a fresh draw is fine.
  }
  const { mood, drawn } = drawMood(last, questions, pot);
  storage.set(KEY, JSON.stringify(drawn));
  return mood;
}

/** Long enough to read it, short enough to feel it. */
export const SPEED_MS = 20_000;

const BEST = 'best-run';
/** The longest run on this phone before now, and keeps the new one if it's longer. */
export const bestRunSoFar = () => Number(storage.get(BEST) ?? 0);
export const keepBestRun = (run: number) => {
  if (run > bestRunSoFar()) storage.set(BEST, String(run));
};
