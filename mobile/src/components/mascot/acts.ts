/**
 * What Tey does. Each act says where he wants to be `s` seconds in; springs
 * (step, below) carry him there, so he never snaps from one act to the next.
 *
 * An arm has a fixed reach: [shoulder, elbow, reach]. The shoulder
 * is 0 hanging down and grows outwards and up; the elbow bends on from there.
 * Drawn for the left; the right one is mirrored.
 */
export type Act = 'chill' | 'hey' | 'point' | 'talk' | 'nice' | 'yes' | 'fire' | 'wow' | 'hmm' | 'busy' | 'oops' | 'sad' | 'sleep' | 'read' | 'sulk' | 'guilt' | 'scheme';
export type Mouth = 'cool' | 'grin' | 'happy' | 'wow' | 'sad' | 'flat' | 'oops' | 'sleep' | 'open' | 'sly';
type Arm = readonly [number, number, number?];

/** Beside the pose: what's drawn differently. */
export const LOOKS: Record<Act, { mouth: Mouth; /** Arms in front of his hoodie. */ front?: boolean; fx?: 'notes' | 'dots' | 'zzz' | 'tear' | 'stars' | 'sparks' }> = {
  chill: { mouth: 'cool', fx: 'notes' },
  hey: { mouth: 'grin' },
  point: { mouth: 'grin' },
  talk: { mouth: 'open' },
  nice: { mouth: 'grin' },
  yes: { mouth: 'happy', fx: 'stars' },
  fire: { mouth: 'grin', fx: 'sparks' },
  wow: { mouth: 'wow' },
  hmm: { mouth: 'flat', fx: 'dots' },
  busy: { mouth: 'cool', front: true },
  oops: { mouth: 'oops' },
  sad: { mouth: 'sad', fx: 'tear' },
  sleep: { mouth: 'sleep', fx: 'zzz' },
  read: { mouth: 'cool', front: true },
  sulk: { mouth: 'flat', front: true },
  guilt: { mouth: 'sad', fx: 'tear' },
  scheme: { mouth: 'sly', front: true },
};

export interface Pose {
  /** Where he looks, -1 to 1. */
  x: number;
  y: number;
  tilt: number;
  /** How far his head sinks. */
  dip: number;
  jump: number;
  squash: number;
  /** Feet turning out. */
  feet: number;
  /** Eyelids, 0 shut to 1 wide open, and their slope. */
  lidL: number;
  lidR: number;
  slope: number;
  pupil: number;
  /** Eyes squeezed into smiles. */
  joy: number;
  browL: number;
  browR: number;
  browTilt: number;
  /** The left eyebrow only shows when he means it. */
  browShow: number;
  mouth: number;
  aL: number;
  bL: number;
  rL: number;
  aR: number;
  bR: number;
  rR: number;
}

export const REST: Pose = { x: 0, y: 0, tilt: 0, dip: 0, jump: 0, squash: 0, feet: 0, lidL: 0.65, lidR: 0.65, slope: 0, pupil: 1, joy: 0, browL: 0, browR: 0, browTilt: 0, browShow: 0, mouth: 1, aL: 60, bL: -105, rL: 1, aR: 105, bR: 50, rR: 1 };
export const KEYS = Object.keys(REST) as (keyof Pose)[];

const HIP: Arm = [60, -105];
const EAR: Arm = [105, 50];
const DOWN: Arm = [34, -26, 0.6];
const OUT: Arm = [74, 26];
const CHEEK: Arm = [80, 118];
const CHIN: Arm = [60, 150];
const SHRUG: Arm = [48, 68];
const KEYBOARD: Arm = [45, -115];
const BOOK: Arm = [50, -118];
const CROSSED: Arm = [-32, -78, 1.2];

function put(p: Pose, l: Arm, r: Arm): Pose {
  'worklet';
  p.aL = l[0];
  p.bL = l[1];
  p.rL = l[2] ?? 1;
  p.aR = r[0];
  p.bR = r[1];
  p.rR = r[2] ?? 1;
  return p;
}
const lids = (p: Pose, l: number, r = l) => {
  'worklet';
  p.lidL = l;
  p.lidR = r;
};
/** One nod per beat of whatever he's listening to. */
const BEAT = Math.PI * 1.6;

export function goal(act: Act, s: number, lookX: number, lookY: number): Pose {
  'worklet';
  const sin = Math.sin;
  const p: Pose = { ...REST, x: lookX, y: lookY };
  switch (act) {
    case 'chill': {
      // Nods along; every few bars he glances at you and lifts the eyebrow.
      const bar = s % 7;
      const glance = bar > 4.6 && bar < 6.2;
      put(p, HIP, EAR);
      p.tilt = sin(s * BEAT) * 3.2;
      p.dip = Math.abs(sin(s * BEAT)) * 0.4;
      if (glance) {
        p.browR = 0.9;
        lids(p, 0.62, 0.8);
        p.tilt += 4;
      }
      return p;
    }
    case 'hey': {
      // Two quick waves, a rest, and again.
      const waving = s % 4.2 < 1.7;
      put(p, HIP, waving ? [98, 34 + sin(s * 13) * 30, 1.04] : EAR);
      p.tilt = waving ? -6 : sin(s * 1.7) * 2.5;
      p.browR = waving ? 0.8 : 0.1;
      lids(p, waving ? 0.76 : 0.65);
      return p;
    }
    case 'point': {
      const push = Math.max(0, sin(s * 4.2)) * (s % 5 < 2.9 ? 1 : 0);
      put(p, HIP, [84, 8, 1 + push * 0.07]);
      p.tilt = 4 + push * 3;
      p.x = lookX || 0.75;
      p.y = lookY || 0.15;
      p.browR = 0.35 + push * 0.4;
      return p;
    }
    case 'talk':
      put(p, [66 + sin(s * 3.1) * 14, 34 + sin(s * 4.3) * 26], s % 5 > 3.2 ? [66 + sin(s * 3.6) * 10, 44] : HIP);
      p.mouth = 0.25 + Math.abs(sin(s * 10.5) * sin(s * 6.1 + 1)) * 0.95;
      p.tilt = sin(s * 2.5) * 4;
      p.dip = Math.abs(sin(s * 5)) * 0.25;
      p.browR = Math.max(0, sin(s * 2.1)) * 0.7;
      lids(p, 0.74);
      return p;
    case 'nice': {
      // A slow nod and a wink. That's plenty.
      const t = s % 4.4;
      const wink = t > 0.3 && t < 1.05;
      put(p, OUT, EAR);
      p.dip = t < 0.3 ? 1.5 : 0;
      p.tilt = t < 1.3 ? 8 : sin(s * 1.9) * 2.5;
      lids(p, 0.68, wink ? 0 : 0.68);
      p.browR = wink ? -0.3 : 0.5;
      return p;
    }
    case 'yes': {
      // Jumps for joy, lands, dances a little, jumps again.
      const t = s % 5.4;
      const hop = (t * 1.5) % 1;
      const jumping = t < 2.66;
      p.joy = 1;
      p.browR = 0.6;
      if (jumping) {
        p.jump = hop < 0.6 ? sin((hop / 0.6) * Math.PI) : 0;
        p.squash = hop >= 0.6 ? sin(((hop - 0.6) / 0.4) * Math.PI) : 0;
        put(p, [100 + p.jump * 16, 16, 1.05], [100 + p.jump * 16, 16, 1.05]);
        p.feet = p.jump * 24;
        p.tilt = sin(s * 4.7) * 5;
      } else {
        put(p, [88 + sin(s * 9.4) * 22, 58], [88 - sin(s * 9.4) * 22, 58]);
        p.tilt = sin(s * 9.4) * 7;
        p.dip = Math.abs(sin(s * 9.4)) * 0.5;
      }
      return p;
    }
    case 'fire':
      put(p, [82 + sin(s * 11) * 26, 48], [82 - sin(s * 11) * 26, 48]);
      p.tilt = sin(s * 11) * 8;
      p.jump = Math.abs(sin(s * 11)) * 0.13;
      p.feet = sin(s * 11) * 9;
      lids(p, 0.6);
      p.slope = 10;
      p.browShow = 1;
      p.browTilt = 14;
      return p;
    case 'wow':
      put(p, CHEEK, CHEEK);
      p.jump = s < 0.32 ? sin((s / 0.32) * Math.PI) * 0.42 : 0;
      lids(p, 1.15);
      p.pupil = 0.7 + sin(s * 9) * 0.02;
      p.browL = 1;
      p.browR = 1;
      p.browShow = 1;
      return p;
    case 'hmm': {
      // Looks one way, then the other. Taps his chin.
      const side = s % 5 < 2.7 ? 1 : -1;
      put(p, HIP, [CHIN[0] + Math.max(0, sin(s * 7)) * 4, CHIN[1]]);
      p.x = 0.75 * side;
      p.y = -0.95;
      p.tilt = 6 * side;
      lids(p, side > 0 ? 0.82 : 0.64, side > 0 ? 0.64 : 0.82);
      p.browR = 0.8;
      return p;
    }
    case 'busy':
      put(p, [KEYBOARD[0], KEYBOARD[1] + sin(s * 21) * 9], [KEYBOARD[0], KEYBOARD[1] - sin(s * 21) * 9]);
      p.x = sin(s * 3) * 0.5;
      p.y = 1;
      p.dip = 0.5;
      lids(p, 0.72);
      return p;
    case 'oops':
      // Shoulders up, "happens to me too", and back.
      if (s % 5 < 2) put(p, SHRUG, SHRUG);
      else put(p, HIP, DOWN);
      p.dip = s % 5 < 2 ? -0.5 : 0.1;
      p.tilt = -6 + sin(s * 1.6);
      lids(p, 0.78);
      p.slope = -8;
      p.x = lookX || 0.15;
      p.browL = 0.7;
      p.browR = 0.7;
      p.browShow = 1;
      p.browTilt = -12;
      return p;
    case 'sad':
      put(p, DOWN, DOWN);
      p.x = s % 6 < 4 ? -0.3 : lookX;
      p.y = s % 6 < 4 ? 0.9 : lookY;
      p.dip = 1.15 + sin(s * 1.5) * 0.15;
      p.tilt = 6;
      lids(p, 0.66);
      p.slope = -15;
      p.browL = 0.2;
      p.browR = 0.2;
      p.browShow = 1;
      p.browTilt = -16;
      return p;
    case 'sulk': {
      // Arms crossed, looking anywhere but at you. Then he checks if you noticed.
      const check = s % 5.5 > 3.6 && s % 5.5 < 4.9;
      put(p, CROSSED, CROSSED);
      p.x = check ? 0.95 : -1;
      p.y = check ? 0.1 : -0.55;
      p.tilt = check ? -5 : -8;
      p.dip = s % 5.5 < 0.5 ? 1 : 0.2;
      lids(p, check ? 0.72 : 0.5, 0.5);
      p.slope = 9;
      p.browShow = 1;
      p.browTilt = 12;
      p.browR = check ? 0.8 : 0;
      return p;
    }
    case 'guilt': {
      // The saddest face there is. One eye opens to see if it's working.
      const peek = s % 6 > 3.6 && s % 6 < 5;
      put(p, DOWN, DOWN);
      p.x = peek ? 0.8 : -0.3;
      p.y = peek ? -0.1 : 0.9;
      p.dip = peek ? 0.6 : 1.3 + sin(s * 2.4) * 0.2;
      p.tilt = peek ? -3 : 8;
      lids(p, peek ? 0.35 : 0.62, peek ? 0.95 : 0.62);
      p.slope = peek ? 0 : -16;
      p.browL = 0.2;
      p.browR = peek ? 1.1 : 0.2;
      p.browShow = peek ? 0 : 1;
      p.browTilt = peek ? 0 : -17;
      return p;
    }
    case 'scheme':
      // Rubbing his hands together. He knows something.
      put(p, [20 + sin(s * 9) * 7, -125], [20 - sin(s * 9) * 7, -125]);
      p.x = sin(s * 1.5) * 0.75;
      p.y = 0.35;
      p.dip = 0.7 + sin(s * 9) * 0.12;
      p.tilt = sin(s * 1.5) * 5;
      lids(p, 0.56);
      p.slope = 12;
      p.browShow = 1;
      p.browTilt = 15;
      p.browR = Math.max(0, sin(s * 2.3)) * 0.9;
      return p;
    case 'sleep':
      put(p, DOWN, DOWN);
      lids(p, 0);
      p.tilt = 8 + sin(s * 1.5) * 2.5;
      p.dip = 0.9 + sin(s * 1.5) * 0.35;
      p.browR = -0.4;
      return p;
    case 'read': {
      // Along the line, back, and along the next; now and then something's good.
      const line = (s * 0.55) % 1;
      const good = s % 8 > 5.8 && s % 8 < 7.1;
      put(p, BOOK, BOOK);
      p.x = good ? 0 : -0.7 + line * 1.4;
      p.y = good ? 0 : 0.95;
      p.dip = good ? 0.1 : 0.7;
      p.tilt = good ? -4 : sin(s * 0.9) * 2;
      p.browR = good ? 1 : 0;
      lids(p, good ? 0.9 : 0.62);
      return p;
    }
  }
}

/** How stiff each part is, and how quickly it settles. Heads are heavier than eyelids. */
const STIFF: Partial<Record<keyof Pose, [number, number]>> = {
  jump: [900, 50],
  squash: [700, 30],
  mouth: [1100, 46],
  lidL: [380, 26],
  lidR: [380, 26],
  joy: [420, 34],
  tilt: [230, 16],
  dip: [260, 17],
  aL: [230, 17],
  aR: [230, 17],
  bL: [260, 18],
  bR: [260, 18],
};

export interface Body {
  /** Seconds he has been alive, and doing this. */
  t: number;
  s: number;
  p: Pose;
  v: Pose;
  /** The antenna, trailing behind his head. */
  wob: number;
  wobV: number;
  /** A poke squashes him and he springs back. */
  pop: number;
  popV: number;
  /** 1 open, 0 shut. */
  blink: number;
  blinkAt: number;
}

export function born(act: Act, x: number, y: number): Body {
  'worklet';
  const p = goal(act, 0.5, x, y);
  const v = { ...p };
  for (const k of KEYS) v[k] = 0;
  return { t: 0, s: 0, p, v, wob: 0, wobV: 0, pop: 0, popV: 0, blink: 1, blinkAt: 1.2 + Math.random() * 2.5 };
}

/** One frame of him, `dt` seconds long. */
export function step(b: Body, act: Act, x: number, y: number, dt: number): Body {
  'worklet';
  const to = goal(act, b.s, x, y);
  const p = { ...b.p };
  const v = { ...b.v };
  // Two half steps: the stiff ones stay steady when a frame is late.
  const h = dt / 2;
  let { wob, wobV, pop, popV } = b;
  for (let n = 0; n < 2; n++) {
    for (const k of KEYS) {
      const [stiff, damp] = STIFF[k] ?? [200, 15];
      v[k] += ((to[k] - p[k]) * stiff - v[k] * damp) * h;
      p[k] += v[k] * h;
    }
    wobV += ((v.tilt * 0.1 + p.tilt * 0.8 - v.jump * 1.2 - wob) * 130 - wobV * 6) * h;
    wob += wobV * h;
    popV += (-pop * 260 - popV * 9) * h;
    pop += popV * h;
  }
  const t = b.t + dt;
  const since = t - b.blinkAt;
  return { t, s: b.s + dt, p, v, wob, wobV, pop, popV, blink: since > 0 ? Math.min(1, Math.abs(since / 0.1 - 1)) : 1, blinkAt: since > 0.2 ? t + 1.8 + Math.random() * 2.8 : b.blinkAt };
}
