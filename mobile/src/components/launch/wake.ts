/**
 * The opening, moment by moment: Tey is asleep on the blue, his snore bubble
 * bursts and wakes him, he sees it's you, then he breathes in the whole name
 * and you with it. All of it comes from one clock, in milliseconds.
 */
import { REST, type Body, type Pose } from '../mascot/acts';

export const POP = 330;
export const SEE = 590;
export const SUCK = 1020;
export const OPEN = 1160;
export const END = 1580;

/** His head is drawn 300 × 290; at this size it fits the circle Android's own first frame shows. */
export const K = 0.735;
export const FACE = { x: 150, y: 118 };
export const MOUTH = { x: 150, y: 158 };
/** The cut in his face, the dark of his mouth over it, and the cut in the blue behind. */
export const CUT = 19.5;
export const DARK = 22;
export const BEHIND = 27;

/** How far `ms` has got from a to b, 0 to 1. */
export const part = (ms: number, a: number, b: number) => {
  'worklet';
  return Math.min(1, Math.max(0, (ms - a) / (b - a)));
};
const mix = (a: number, b: number, v: number) => {
  'worklet';
  return a + (b - a) * v;
};
export const soft = (v: number) => {
  'worklet';
  return v * v * (3 - 2 * v);
};
/** Lands past the mark and comes back. */
export const over = (v: number) => {
  'worklet';
  return 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2;
};
/** A knock that rings out. */
const ring = (ms: number, at: number, fade: number, speed: number) => {
  'worklet';
  return ms < at ? 0 : Math.exp((at - ms) / fade) * Math.sin((ms - at) / speed);
};

export type LipKind = 'sleep' | 'wow' | 'sly' | 'grin';
export const lipAt = (ms: number): LipKind | null => {
  'worklet';
  if (ms < POP) return 'sleep';
  if (ms < SEE + 20) return 'wow';
  if (ms < SEE + 230) return 'sly';
  return ms < SUCK ? 'grin' : null;
};

export function wakeAt(ms: number): Body {
  'worklet';
  const p: Pose = { ...REST };
  const up = part(ms, POP, POP + 50);
  const seen = soft(part(ms, SEE, SEE + 110));
  const plot = soft(part(ms, SEE + 200, SEE + 300));
  // Everything is straight again before the mouth opens, so it opens where the hole is.
  const calm = soft(part(ms, SUCK - 90, SUCK - 5));
  const lids = mix(mix(up * 1.04, 0.6, seen), 0.66, plot);
  p.lidL = mix(lids, 1.04, calm);
  p.lidR = mix(lids, 1.04, calm);
  p.pupil = mix(mix(1, 0.62, up), mix(1, 0.7, calm), seen);
  p.x = mix(0.75 * seen, 0, calm);
  p.y = -0.15 * up * (1 - seen);
  p.slope = 15 * plot * (1 - calm);
  p.tilt = mix(mix(9, 0, up), -8, over(seen)) * (1 - calm);
  p.browR = mix(0.7 * up, 1.1, seen) * (1 - plot * 0.5);
  p.browL = mix(0.7 * up, -0.2, plot);
  p.browTilt = 17 * plot;
  p.browShow = Math.max(up * (1 - seen), plot);
  p.dip = Math.sin(part(ms, 0, POP) * Math.PI) * -0.45;
  p.jump = ms > POP ? Math.sin(part(ms, POP, POP + 190) * Math.PI) * 0.42 : 0;
  p.squash = ring(ms, POP + 180, 55, 26) * 1.1 * (1 - calm);
  return { p, v: p, t: 0, s: 0, blink: 1, blinkAt: 0, wobV: 0, popV: 0, wob: (ring(ms, POP, 150, 24) * 26 + ring(ms, SEE + 90, 120, 30) * 9) * (1 - calm), pop: 0 };
}

/** How big he is: closer to see who it is, a deep breath, back a little, then straight at you until his mouth is the whole screen. */
export const nearAt = (ms: number, far: number) => {
  'worklet';
  const lean = 1 + 0.16 * over(part(ms, SEE, SEE + 200)) * (ms < SEE ? 0 : 1) + 0.16 * soft(part(ms, SUCK - 30, SUCK + 70)) - 0.12 * soft(part(ms, SUCK + 70, OPEN));
  const go = part(ms, OPEN, END);
  return lean * Math.exp(Math.log((far * 0.56) / (CUT * K)) * go ** 1.35);
};
/** The dark of his open mouth, and the way through it, both in his own measure. */
export const darkAt = (ms: number) => {
  'worklet';
  return DARK * over(part(ms, SUCK, SUCK + 110));
};
export const throughAt = (ms: number) => {
  'worklet';
  return CUT * soft(part(ms, OPEN, OPEN + 150));
};
