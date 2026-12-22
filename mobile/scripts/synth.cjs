/**
 * The synthetic half of the band: plucks, blips, toms and drums made from
 * scratch, so Teyro can sound like a game as well as a music box. Each voice
 * is one note as raw samples at 44.1 kHz.
 */
const R = 44100;
const TAU = Math.PI * 2;
let seed = 12345;
const noise = () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x3fffffff - 1;
};
const make = (secs, f) => {
  const d = new Float32Array(Math.round(secs * R));
  for (let i = 0; i < d.length; i++) d[i] = f(i / R, i);
  const edge = Math.min(300, d.length >> 2);
  for (let i = 0; i < edge; i++) d[d.length - 1 - i] *= i / edge;
  return d;
};

/** Adds up partials, quieter as they rise and dying sooner, like a string that was plucked hard. */
const tone = (hz, secs, { partials, decay, damp = 1, bend = 0, bendT = 0.04, vibrato = 0, attack = 0.002, spread = 0 }) => {
  const phase = new Float64Array(partials.length);
  const two = new Float64Array(partials.length);
  return make(secs, (t) => {
    const f = hz * 2 ** ((bend * Math.exp(-t / bendT) + vibrato * Math.sin(TAU * 6 * t) * Math.min(1, t * 6)) / 12);
    let v = 0;
    for (let k = 0; k < partials.length; k++) {
      const h = k + 1;
      if (f * h > 15000 || !partials[k]) continue;
      phase[k] += (TAU * f * h) / R;
      v += partials[k] * Math.sin(phase[k]) * Math.exp(-t * decay * (1 + damp * k));
      if (spread) {
        two[k] += (TAU * f * h * (1 + spread)) / R;
        v += partials[k] * 0.8 * Math.sin(two[k]) * Math.exp(-t * decay * (1 + damp * k));
      }
    }
    return v * Math.min(1, t / attack);
  });
};
const SAW = Array.from({ length: 24 }, (_, k) => 1 / (k + 1));
const SQUARE = Array.from({ length: 24 }, (_, k) => (k % 2 ? 0 : 1 / (k + 1)));

const VOICES = {
  /** A bright pluck: the sound of a right answer. */
  pluck: (hz) => tone(hz, 0.7, { partials: SAW, decay: 5.5, damp: 0.55, spread: 0.004 }),
  /** An arcade blip. */
  blip: (hz) => tone(hz, 0.24, { partials: SQUARE, decay: 11, damp: 0.12 }),
  /** The same, held: for tunes. */
  lead: (hz) => tone(hz, 0.6, { partials: SQUARE.map((v, i) => v * 0.9 + (SAW[i] ?? 0) * 0.35), decay: 3.2, damp: 0.25, vibrato: 0.18 }),
  /** Slides up into its note, or down with a negative bend. */
  zip: (hz) => tone(hz, 0.16, { partials: [1, 0.35, 0.2, 0.08], decay: 13, damp: 0.3, bend: -14, bendT: 0.03 }),
  zipDown: (hz) => tone(hz, 0.18, { partials: [1, 0.3, 0.14], decay: 12, damp: 0.3, bend: 13, bendT: 0.045 }),
  /** Hits a pipe with a rubber hammer. */
  bonk: (hz) => tone(hz, 0.4, { partials: [1, 0.55, 0.1, 0.4, 0, 0.22], decay: 9, damp: 0.6, bend: 5, bendT: 0.028 }),
  /** A sad little tuba. */
  wah: (hz) => tone(hz, 0.5, { partials: [1, 0.8, 0.7, 0.45, 0.3, 0.18, 0.1], decay: 4, damp: 0.35, bend: 1.6, bendT: 0.11, vibrato: 0.35, attack: 0.018 }),
  /** Deep and round, for under everything. */
  sub: (hz) => tone(hz, 0.6, { partials: [1, 0.5, 0.28, 0.12, 0.06], decay: 4.5, damp: 0.5, bend: 3, bendT: 0.018 }),
  /** Soft and slow: the bed. */
  pad: (hz) => tone(hz, 3, { partials: [1, 0.4, 0.22, 0.08, 0.05], decay: 0.35, damp: 0.4, spread: 0.003, attack: 0.12 }),
};

const DRUMS = {
  kick: () => make(0.32, (t) => Math.sin(TAU * (52 * t + 26 * (1 - Math.exp(-t * 34)) / 8.5)) * Math.exp(-t * 11) + noise() * 0.3 * Math.exp(-t * 260)),
  snare: () => {
    let hp = 0;
    let last = 0;
    return make(0.22, (t) => {
      const n = noise();
      hp = 0.72 * (hp + n - last);
      last = n;
      return hp * 0.9 * Math.exp(-t * 21) + Math.sin(TAU * 205 * t) * 0.5 * Math.exp(-t * 32);
    });
  },
  hat: () => {
    let hp = 0;
    let last = 0;
    return make(0.07, (t) => {
      const n = noise();
      hp = 0.35 * (hp + n - last);
      last = n;
      return hp * Math.exp(-t * 75);
    });
  },
  shake: () => {
    let hp = 0;
    let last = 0;
    return make(0.09, (t) => {
      const n = noise();
      hp = 0.5 * (hp + n - last);
      last = n;
      return hp * Math.sin(Math.min(1, t / 0.035) * Math.PI * 0.5) * Math.exp(-Math.max(0, t - 0.03) * 65);
    });
  },
  tom: () => make(0.4, (t) => Math.sin(TAU * (92 * t + 30 * (1 - Math.exp(-t * 22)) / 11)) * Math.exp(-t * 8) + noise() * 0.18 * Math.exp(-t * 120)),
  beat: () => make(0.3, (t) => Math.sin(TAU * (46 * t + 3 * (1 - Math.exp(-t * 30)))) * Math.exp(-t * 12)),
  /** The crack of it: dry, bright, and torn. */
  crack: () => {
    let hp = 0;
    let last = 0;
    return make(0.45, (t) => {
      const n = noise();
      hp = 0.8 * (hp + n - last);
      last = n;
      const tear = Math.sin(TAU * (38 + 60 * Math.exp(-t * 9)) * t) > 0.2 - t ? 1 : 0.25;
      return Math.tanh(hp * 2.6 * tear) * (Math.exp(-t * 13) + 0.35 * Math.exp(-Math.abs(t - 0.09) * 60));
    });
  },
  /** And what rolls away after it. */
  rumble: () => {
    let low = 0;
    let lower = 0;
    return make(2.1, (t) => {
      low += 0.05 * (noise() - low);
      lower += 0.09 * (low - lower);
      const roll = 0.55 + 0.45 * Math.sin(TAU * 3.1 * t + Math.sin(t * 9));
      return Math.tanh((lower * 15 + low * 3) * roll) * Math.min(1, t * 30) * Math.exp(-t * 1.9);
    });
  },
  /** Current in a wire. */
  buzz: () => make(0.5, (t) => Math.tanh(3 * Math.sin(TAU * 110 * t) * Math.sin(TAU * (900 + 1700 * t) * t) + noise() * 0.5) * (Math.sin(TAU * 27 * t) > -0.2 ? 1 : 0.15) * Math.min(1, t * 8) * (t < 0.42 ? 1 : (0.5 - t) / 0.08)),
  slam: () => make(0.7, (t) => Math.tanh(2.2 * Math.sin(TAU * (44 * t + 5 * (1 - Math.exp(-t * 26))))) * Math.exp(-t * 6.5) + noise() * 0.5 * Math.exp(-t * 55)),
};

const kept = new Map();
const keep = (id, f) => {
  if (!kept.has(id)) kept.set(id, f());
  return kept.get(id);
};
module.exports = {
  VOICES,
  DRUMS,
  voice: (name, midi) => keep(`${name}${midi}`, () => VOICES[name](440 * 2 ** ((midi - 69) / 12))),
  drum: (name) => keep(name, DRUMS[name]),
};
