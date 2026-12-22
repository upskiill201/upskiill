/**
 * What Tey does. Each act says where he wants to be `s` seconds in; springs
 * (step, below) carry him there, so he never snaps from one act to the next.
 *
 * An arm has a fixed reach: [shoulder, elbow, reach]. The shoulder
 * is 0 hanging down and grows outwards and up; the elbow bends on from there.
 * Drawn for the left; the right one is mirrored.
 */
export type Act = 'chill' | 'hey' | 'point' | 'talk' | 'nice' | 'yes' | 'fire' | 'wow' | 'hmm' | 'busy' | 'oops' | 'sad' | 'sleep' | 'read' | 'sulk' | 'guilt' | 'scheme' | 'zapped' | 'charge' | 'flex' | 'slam' | 'torch' | 'clap' | 'floss' | 'dab' | 'robot' | 'blown' | 'bow' | 'rock' | 'shades';
export type Mouth = 'cool' | 'grin' | 'happy' | 'wow' | 'sad' | 'flat' | 'oops' | 'sleep' | 'open' | 'sly' | 'grit';
type Arm = readonly [number, number, number?];

/** Beside the pose: what's drawn differently. */
export const LOOKS: Record<Act, { mouth: Mouth; /** Arms in front of his hoodie. */ front?: boolean; /** Sunglasses drop onto him. */ shades?: boolean; fx?: 'notes' | 'dots' | 'zzz' | 'tear' | 'stars' | 'sparks' }> = {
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
  zapped: { mouth: 'grit' },
  charge: { mouth: 'grit', front: true },
  flex: { mouth: 'sly' },
  slam: { mouth: 'grit', front: true },
  torch: { mouth: 'grin' },
  clap: { mouth: 'sly', front: true },
  floss: { mouth: 'grin', fx: 'notes' },
  dab: { mouth: 'grin', front: true },
  robot: { mouth: 'flat', fx: 'notes' },
  blown: { mouth: 'wow', fx: 'stars' },
  bow: { mouth: 'cool', front: true },
  rock: { mouth: 'happy', front: true, fx: 'sparks' },
  shades: { mouth: 'sly', front: true, shades: true },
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
  /** How far his arms have blown up. */
  buff: number;
  aL: number;
  bL: number;
  rL: number;
  aR: number;
  bR: number;
  rR: number;
}

export const REST: Pose = { x: 0, y: 0, tilt: 0, dip: 0, jump: 0, squash: 0, feet: 0, lidL: 0.65, lidR: 0.65, slope: 0, pupil: 1, joy: 0, browL: 0, browR: 0, browTilt: 0, browShow: 0, mouth: 1, buff: 0, aL: 60, bL: -105, rL: 1, aR: 105, bR: 50, rR: 1 };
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
    case 'zapped':
      // Stiff as a board, and all of it shaking.
      put(p, [96 + sin(s * 46) * 9, 20], [96 - sin(s * 46) * 9, 20]);
      p.tilt = sin(s * 52) * 7;
      p.jump = 0.12;
      p.feet = 20;
      lids(p, 1.15);
      p.pupil = 0.4;
      p.browL = 1.1;
      p.browR = 1.1;
      p.browShow = 1;
      p.browTilt = -10;
      return p;
    case 'charge': {
      // Everything he has, pulled in tight. It gets harder to hold.
      const full = Math.min(1, s / 0.7);
      put(p, [30, -88 + sin(s * 50) * 7 * full], [30, -88 - sin(s * 50) * 7 * full]);
      p.dip = 1.2 + full * 0.5;
      p.squash = 0.7 + full * 0.7;
      p.tilt = sin(s * 48) * 4 * full;
      lids(p, 0.1);
      p.slope = 12;
      p.browShow = 1;
      p.browTilt = 18;
      p.browL = -0.3;
      p.browR = -0.3;
      p.buff = full * 0.25;
      return p;
    }
    case 'flex': {
      // Look at that. No, really: look.
      const pump = Math.max(0, sin(s * 7.5));
      put(p, [97, 72 + pump * 13, 2.0], [97, 72 + pump * 13, 2.0]);
      p.buff = 1 + pump * 0.18;
      p.tilt = -7 + sin(s * 3.7) * 6;
      p.feet = 16;
      p.x = 0.35;
      lids(p, 0.5);
      p.slope = 9;
      p.browShow = 1;
      p.browTilt = 13;
      p.browR = 0.5 + pump * 0.5;
      return p;
    }
    case 'slam':
      // Fist in the floor, the other arm thrown up behind him.
      put(p, [6, -14, 1.05], [128, 14, 1.1]);
      p.squash = 1.7;
      p.dip = 1.4;
      p.tilt = -13;
      p.feet = 26;
      p.buff = 0.35;
      lids(p, 0.6);
      p.slope = 13;
      p.browShow = 1;
      p.browTilt = 17;
      return p;
    case 'torch':
      // Both fists alight and very pleased about it.
      put(p, [104 + sin(s * 11) * 12, 42, 1.08], [104 - sin(s * 11) * 12, 42, 1.08]);
      p.buff = 0.35;
      p.tilt = sin(s * 11) * 6;
      p.jump = Math.abs(sin(s * 11)) * 0.16;
      p.feet = 12;
      lids(p, 0.6);
      p.slope = 11;
      p.browShow = 1;
      p.browTilt = 15;
      return p;
    case 'clap': {
      // The slow clap. He makes you wait for each one.
      const beat = s % 0.95;
      const shut = beat < 0.16 ? sin((beat / 0.16) * Math.PI * 0.5) : Math.max(0, 1 - (beat - 0.16) / 0.5);
      put(p, [86 - shut * 64, -74 - shut * 52], [86 - shut * 64, -74 - shut * 52]);
      p.dip = 0.3 + shut * 0.5;
      p.tilt = 7;
      lids(p, 0.46);
      p.browR = 0.9;
      p.x = 0.2;
      return p;
    }
    case 'floss': {
      // Hips one way, arms the other, and no shame at all.
      const swing = sin(s * 10);
      put(p, [44 + swing * 48, -8], [44 - swing * 48, -8]);
      p.tilt = -swing * 9;
      p.x = -swing * 0.4;
      p.feet = 10 + swing * 10;
      p.jump = Math.abs(sin(s * 10)) * 0.08;
      p.squash = Math.abs(swing) * 0.4;
      p.joy = s % 4 > 2.4 ? 1 : 0;
      lids(p, 0.62);
      p.browR = 0.7;
      return p;
    }
    case 'dab': {
      // Wind up, dab, hold it, look up to see who saw. Then the other side.
      const turn = s % 4.2;
      const side = turn < 2.1 ? 1 : -1;
      const u = turn % 2.1;
      const hit = u > 0.28 && u < 1.35;
      const high: Arm = [124, 12, 1.14];
      const over: Arm = [112, 128, 0.95];
      if (hit) put(p, side > 0 ? high : over, side > 0 ? over : high);
      else put(p, HIP, HIP);
      p.tilt = hit ? 24 * side : 0;
      p.dip = hit ? 1.5 : 0;
      p.squash = u < 0.28 ? 1 : 0;
      p.joy = hit && u < 1.05 ? 1 : 0;
      p.feet = hit ? 20 : 4;
      p.browR = 0.9;
      lids(p, 0.68);
      return p;
    }
    case 'robot': {
      // He IS a robot. He still thinks this is hilarious. Every move snaps to the beat.
      const n = Math.floor(s * 2.6) % 6;
      const L: Arm[] = [[90, -90], [90, 0], [90, 90], [30, 0], [90, 90], [40, -90]];
      const Rr: Arm[] = [[90, 90], [30, 0], [90, -90], [90, 0], [90, 90], [90, -90]];
      put(p, L[n], Rr[n]);
      p.tilt = [-9, 0, 9, 0, 0, -9][n];
      p.x = [-1, 0, 1, 0, -1, 1][n];
      p.dip = n % 2 ? 0.7 : 0;
      p.feet = n % 2 ? 16 : 0;
      lids(p, 0.8);
      p.browShow = 1;
      return p;
    }
    case 'blown': {
      // Hands to his head, and there it goes.
      const u = s % 2.6;
      const gone = u > 0.55;
      const open = Math.min(1, Math.max(0, (u - 0.55) / 0.5));
      if (gone) put(p, [98 + open * 34, 40 - open * 26, 1.08], [98 + open * 34, 40 - open * 26, 1.08]);
      else put(p, CHEEK, CHEEK);
      p.jump = gone && open < 1 ? sin(open * Math.PI) * 0.5 : 0;
      p.dip = gone ? -0.7 : 1.1;
      p.tilt = gone ? sin(s * 3) * 4 : sin(s * 40) * 4;
      lids(p, gone ? 1.15 : 0.5);
      p.pupil = gone ? 0.5 : 1;
      p.browL = gone ? 1.1 : 0;
      p.browR = gone ? 1.1 : 0;
      p.browShow = 1;
      return p;
    }
    case 'bow': {
      // Thank you, thank you. No, really. Keep going.
      const u = s % 3;
      const down = u < 1.5 ? sin((u / 1.5) * Math.PI) : 0;
      put(p, [28, -112], [82 + down * 22, 12]);
      p.dip = down * 2.6;
      p.squash = down * 0.9;
      p.tilt = down * -9;
      p.y = down * 0.9;
      p.joy = down > 0.55 ? 1 : 0;
      p.browR = u > 1.6 ? 1 : 0;
      lids(p, 0.62);
      return p;
    }
    case 'rock':
      // The solo nobody asked for.
      put(p, [84, 34 + sin(s * 3) * 12], [34 + sin(s * 24) * 11, -104]);
      p.tilt = -13 + sin(s * 12) * 7;
      p.dip = 0.4 + Math.abs(sin(s * 6)) * 0.9;
      p.jump = Math.abs(sin(s * 6)) * 0.12;
      p.feet = 22;
      p.joy = 1;
      p.browR = 0.4;
      return p;
    case 'shades': {
      // Nods once the glasses land. That's all he's giving you.
      const nod = s > 0.4 ? Math.max(0, sin((s - 0.4) * 5)) : 0;
      put(p, CROSSED, CROSSED);
      p.dip = nod * 0.9;
      p.tilt = -6 + sin(s * 1.8) * 3;
      p.x = 0.2;
      p.browShow = 1;
      p.browR = 0.5 + nod * 0.5;
      p.browL = 0.5;
      return p;
    }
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
