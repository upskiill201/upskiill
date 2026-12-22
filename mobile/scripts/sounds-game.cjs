/**
 * The loud half of Teyro: answers, runs, stakes and wins. Plucky, punchy and
 * bright, played on the synths in scripts/synth.cjs with the real band behind.
 *
 *   m.s(voice, note, at, level, { len, pan, cut })   a synth note
 *   m.d(drum, at, level, { rate, pan })              a synth drum
 *   takes: how many versions there are, so none plays twice in a row. play(m, take)
 *
 * Every win builds, hits, then settles, and each one has its own key and band.
 */
const TOUCH = { loud: -24.5, room: 0 };
const SMALL = { loud: -20, room: 0.08 };
const BIG = { loud: -15.5, room: 0.18, wide: true };

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** Moves a note, or a chord of them, up or down by semitones. */
const up = (notes, by) =>
  notes
    .split(' ')
    .map((x) => {
      const [, l, a, o] = /^([A-G])([#b]?)(-?\d)$/.exec(x);
      const n = LETTER[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0) + (Number(o) + 1) * 12 + by;
      return NAMES[n % 12] + (Math.floor(n / 12) - 1);
    })
    .join(' ');
const seq = (m, voice, notes, from, gap, level, o = {}) => notes.split(' ').forEach((x, i, all) => m.s(voice, x, from + i * gap, level * (0.7 + (0.3 * i) / all.length), { pan: i % 2 ? 0.25 : -0.25, ...o }));

/** The hit everything has been building to. */
const hit = (m, at, chord, root, v = 1, len = 1.2) => {
  m.d('slam', at, 0.55 * v);
  m.fx('clap', at, 0.4 * v);
  m.fx('crash', at, 0.2 * v);
  m.s('sub', root, at, 0.6 * v);
  m.chord('brass', chord, at, 0.17 * v, { len: Math.min(0.7, len), cut: 6000 });
  chord.split(' ').forEach((x, i, all) => m.s('pluck', x, at + i * 0.006, 0.3 * v, { pan: (i / all.length - 0.4) * 1.2 }));
  m.chord('strings', chord, at, 0.18 * v, { len });
};
const roll = (m, from, to, level) => {
  for (let t = from, i = 0; t < to - 0.02; t += 0.055, i++) m.d('snare', t, level * (0.25 + (0.75 * (t - from)) / (to - from)) * (i % 2 ? 0.75 : 1));
};

// ── A right answer ────────────────────────────────────────────────────
// Two notes with a real jump between them. Every answer in a row starts one
// step higher; past twelve it stays at the top and changes its sparkle.
const LOW = ['C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'B6', 'C7', 'D7', 'E7', 'F7', 'G7'];
const HIGH = ['G6', 'A6', 'B6', 'C7', 'D7', 'E7', 'G7', 'G7', 'A7', 'B7', 'C8', 'D8'];
const right = (i, extra = 0) => ({
  loud: -17.5,
  room: 0.08,
  play: (m) => {
    const [a, b] = [LOW[i], HIGH[i]];
    m.fx('pop', 0, 0.3, { rate: 1 + i * 0.03 });
    m.s('pluck', a, 0, 0.55, { len: 0.13 });
    m.n('glock', a, 0, 0.35, { len: 0.16 });
    m.n('marimba', up(a, -12), 0, 0.6, { len: 0.16 });
    m.s('pluck', b, 0.115, 0.75, { len: 0.42 });
    m.n('glock', b, 0.115, 0.6, { len: 0.6 });
    m.n('marimba', up(b, -12), 0.115, 0.7, { len: 0.35 });
    m.s('blip', up(b, -12), 0.115, 0.16);
    if (i >= 4) m.fx('clap', 0.115, 0.16 + i * 0.012);
    if (i >= 6) m.s('sub', 'C3', 0.115, 0.3, { len: 0.22 });
    if (i >= 8) m.fx('sparkle', 0.15, 0.1 + (i - 8) * 0.03, { len: 0.6 });
    if (extra) seq(m, 'blip', ['', 'C7 E7 G7 C8', 'G7 C8 G7 E7'][extra], 0.2, 0.05, 0.14);
  },
});
const right12 = Object.fromEntries(LOW.map((_, i) => [`right${i + 1}`, right(i)]));

module.exports = {
  // Touch ─────────────────────────────────────────────────────────────
  tap: { ...TOUCH, takes: 3, play: (m, k) => (m.fx('pop', 0, 1, { rate: [1, 1.12, 0.92][k] }), m.fx('thock', 0, 0.5, { rate: [1, 1.05, 0.96][k] })) },
  // Choosing an answer sounds like the part of the lesson you're in.
  select: { ...TOUCH, loud: -23.5, takes: 3, play: (m, k) => (m.fx('tick', 0, 0.35), m.n('kalimba', ['C6', 'E6', 'G5'][k], 0, 0.8, { len: 0.16 }), m.fx('pop', 0, 0.35, { rate: 1.1 })) },
  selectApply: { ...TOUCH, loud: -22.5, takes: 3, play: (m, k) => (m.s('zip', ['C6', 'D6', 'E6'][k], 0, 0.6), m.d('kick', 0, 0.3), m.fx('snap', 0.03, 0.22)) },
  selectReflect: { ...TOUCH, loud: -24, room: 0.2, takes: 3, play: (m, k) => (m.n('celesta', ['E6', 'G6', 'A6'][k], 0, 0.7, { len: 0.5 }), m.n('kalimba', ['C5', 'E5', 'F5'][k], 0, 0.4, { len: 0.3 })) },
  // A word leaves the bank, snaps into the gap, and hops back out.
  leap: { ...TOUCH, loud: -23, takes: 3, play: (m, k) => (m.fx('pop', 0, 0.6, { rate: [1.2, 1.35, 1.1][k] }), m.s('zip', ['G5', 'A5', 'C6'][k], 0.01, 0.5)) },
  snap: { ...TOUCH, loud: -22, takes: 3, play: (m, k) => (m.fx('click', 0, 0.55, { rate: [1, 1.1, 0.95][k] }), m.fx('thock', 0, 0.7), m.n('marimba', ['C6', 'D6', 'E6'][k], 0, 0.55, { len: 0.14 })) },
  hopOut: { ...TOUCH, loud: -23.5, takes: 2, play: (m, k) => (m.fx('pop', 0, 0.7, { rate: 0.85 }), m.s('zipDown', ['E5', 'D5'][k], 0.01, 0.45)) },
  match: { ...SMALL, loud: -20.5, takes: 2, play: (m, k) => (m.fx('click', 0, 0.35), seq(m, 'pluck', ['E6 B6', 'G6 C7'][k], 0, 0.06, 0.5, { len: 0.2 }), m.fx('snap', 0.06, 0.25)) },
  deal: { ...TOUCH, loud: -25, play: (m) => [0, 0.06, 0.12, 0.18].forEach((t, i) => m.fx('flick', t, 0.5, { rate: 0.95 + i * 0.09 })) },

  // Answers ───────────────────────────────────────────────────────────
  ...right12,
  right13: right(11, 1),
  right14: right(11, 2),
  wrong: {
    loud: -18,
    room: 0.05,
    takes: 3,
    play: (m, k) => {
      const [a, b, c] = [['G4', 'C#4', 'G3'], ['A4', 'D#4', 'A3'], ['F#4', 'C4', 'F#3']][k];
      m.s('bonk', a, 0, 0.8);
      m.s('blip', up(a, 12), 0, 0.3, { len: 0.12 });
      m.s('blip', up(b, 12), 0.13, 0.3, { len: 0.22 });
      m.fx('click', 0, 0.4);
      m.s(k === 1 ? 'bonk' : 'wah', b, 0.13, 0.75);
      m.n('marimba', b, 0.13, 0.5);
      m.d('tom', 0.13, 0.45, { rate: 0.9 });
      if (k === 2) m.fx('boing', 0.16, 0.25, { rate: 0.8 });
      m.s('sub', c, 0.13, 0.25);
    },
  },
  /** The run ends: everything it climbed comes tumbling down. */
  tumble: { ...SMALL, loud: -18.5, play: (m) => ('C7 A6 F6 D6 B5 G5 E5 C5'.split(' ').forEach((x, i) => (m.s('blip', x, i * 0.055, 0.42 - i * 0.02), m.n('marimba', x, i * 0.055, 0.35))), m.d('slam', 0.47, 0.4), m.fx('sizzle', 0.45, 0.45, { len: 0.8 })) },
  tumbleBig: {
    ...BIG,
    loud: -17,
    play: (m) => {
      m.fx('glass', 0, 0.6);
      'C8 B7 G7 F7 D7 C7 A6 G6 E6 D6 B5 A5 F5 D5 C5'.split(' ').forEach((x, i) => (m.s('blip', x, 0.05 + i * 0.05, 0.36), m.n('marimba', up(x, -12), 0.05 + i * 0.05, 0.4, { pan: i % 2 ? 0.4 : -0.4 })));
      m.fx('coins', 0.25, 0.3, { len: 0.9, rate: 0.85 });
      m.d('slam', 0.84, 0.8);
      m.s('wah', 'C3', 0.86, 0.7);
      m.fx('sizzle', 0.9, 0.4, { len: 0.9 });
    },
  },

  // The run ───────────────────────────────────────────────────────────
  // Each rung: a pull upwards that peaks at the very end, then the hit.
  run2: { ...SMALL, loud: -19, play: (m) => (m.fx('fire', 0, 0.55, { len: 0.6 }), seq(m, 'pluck', 'G5 C6 E6', 0.05, 0.07, 0.5)) },
  /** The bar fills to bursting, lets go, and at ten brings the sky down. */
  surge: { ...SMALL, loud: -21, takes: 2, play: (m, k) => (m.d('buzz', 0, 0.5, { rate: [1.5, 1.7][k], len: 0.24 }), seq(m, 'blip', ['C6 E6 G6 C7', 'D6 F#6 A6 D7'][k], 0, 0.04, 0.16)) },
  bolt: { ...BIG, loud: -17, takes: 2, play: (m, k) => (m.d('crack', 0, 0.85, { rate: [1, 1.12][k] }), m.fx('zap', 0.02, 0.6), m.d('slam', 0.05, 0.65), m.d('buzz', 0.12, 0.22, { rate: 1.2 }), m.d('rumble', 0.08, 0.35, { len: 0.9 }), m.n('glock', ['C7', 'E7'][k], 0.06, 0.25, { len: 0.5 })) },
  thunder: { ...BIG, loud: -15, play: (m) => (m.d('crack', 0, 1), m.d('crack', 0.07, 0.7, { rate: 0.7 }), m.fx('zap', 0.02, 0.6), m.d('slam', 0.04, 1), m.d('slam', 0.2, 0.6, { rate: 0.8 }), m.d('rumble', 0.05, 0.9), m.d('buzz', 0.16, 0.3, { rate: 0.9 }), m.fx('glass', 0.42, 0.3, { rate: 1.1 }), m.d('crack', 0.45, 0.35, { rate: 1.3 })) },
  run3: {
    ...BIG,
    loud: -17,
    play: (m) => {
      m.fx('whoosh', 0.34, 0.55, { end: true });
      seq(m, 'pluck', 'C5 E5 G5 C6 E6', 0.08, 0.052, 0.3);
      hit(m, 0.36, 'C5 E5 G5 C6', 'C2', 0.7, 0.7);
      m.fx('fire', 0.34, 0.35, { len: 0.7 });
    },
  },
  run5: {
    ...BIG,
    loud: -16,
    play: (m) => {
      m.fx('whoosh', 0.5, 0.6, { end: true });
      m.fx('riser', 0.5, 0.25, { end: true, len: 0.5 });
      seq(m, 'pluck', 'F5 A5 C6 F6 G5 B5 D6 G6', 0.04, 0.056, 0.32);
      hit(m, 0.52, 'G4 C5 E5 G5 C6', 'C2', 0.9, 0.9);
      m.fx('fire', 0.5, 0.5, { len: 0.9 });
      [0.68, 0.78].forEach((t) => m.fx('clap', t, 0.32));
      m.s('lead', 'G6', 0.68, 0.16, { len: 0.1 });
      m.s('lead', 'C7', 0.78, 0.2, { len: 0.35 });
    },
  },
  run7: {
    ...BIG,
    play: (m) => {
      m.fx('riser', 0.62, 0.35, { end: true, len: 0.62 });
      m.fx('whoosh', 0.62, 0.5, { end: true });
      roll(m, 0.12, 0.62, 0.35);
      seq(m, 'blip', 'C6 D6 E6 F6 G6 A6 B6 C7 D7 E7', 0.06, 0.054, 0.26);
      hit(m, 0.64, 'Ab4 C5 Eb5 Ab5 C6', 'G#1', 0.95, 0.35);
      hit(m, 0.9, 'Bb4 D5 F5 Bb5 D6', 'A#1', 0.95, 0.35);
      hit(m, 1.16, 'C5 E5 G5 C6 E6', 'C2', 1.05, 1);
      m.fx('zap', 1.16, 0.25);
    },
  },
  run10: {
    ...BIG,
    loud: -14.8,
    play: (m) => {
      m.fx('riser', 0.74, 0.45, { end: true, len: 0.74 });
      m.fx('whoosh', 0.74, 0.55, { end: true });
      roll(m, 0.05, 0.74, 0.45);
      seq(m, 'pluck', 'C5 G5 C6 E6 D5 A5 D6 F6 E5 B5 E6 G6', 0.04, 0.056, 0.32);
      m.d('slam', 0.76, 0.9);
      hit(m, 0.76, 'G4 C5 E5 G5 C6 E6', 'C1', 1.15, 1.6);
      m.n('choir', 'C5', 0.76, 0.22, { len: 1.3 });
      m.n('choir', 'G5', 0.76, 0.18, { len: 1.3 });
      seq(m, 'lead', 'E6 G6 C7 G6 C7 E7', 0.92, 0.075, 0.2, { len: 0.1 });
      m.fx('ice', 0.78, 0.3);
      [0.92, 1.07, 1.22].forEach((t) => (m.fx('clap', t, 0.35), m.d('kick', t, 0.4)));
    },
  },
  run15: {
    ...BIG,
    loud: -14.5,
    play: (m) => {
      m.fx('riser', 0.9, 0.5, { end: true, len: 0.9 });
      roll(m, 0.05, 0.9, 0.5);
      [0, 0.22, 0.44, 0.62, 0.76].forEach((t, i) => (m.d('tom', t, 0.6, { rate: 0.9 + i * 0.1 }), m.n('choir', ['C5', 'D5', 'E5', 'F5', 'G5'][i], t, 0.24, { len: 0.24 })));
      hit(m, 0.92, 'Ab4 C5 Eb5 Ab5 Eb6', 'G#1', 1, 0.3);
      hit(m, 1.16, 'Bb4 D5 F5 Bb5 F6', 'A#1', 1, 0.3);
      hit(m, 1.42, 'C5 E5 G5 C6 E6 G6', 'C1', 1.3, 2);
      ['C5', 'E5', 'G5'].forEach((x) => m.n('choir', x, 1.42, 0.2, { len: 1.7 }));
      seq(m, 'lead', 'C7 B6 C7 E7 G7 E7 G7 C8', 1.58, 0.08, 0.2, { len: 0.12 });
      m.fx('confetti', 1.46, 0.4);
      m.fx('shimmer', 1.5, 0.25);
    },
  },

  // Stakes ────────────────────────────────────────────────────────────
  /** Bank it, or let it ride? */
  offer: { ...BIG, loud: -18, play: (m) => (m.d('beat', 0, 0.9), m.d('beat', 0.16, 0.6), m.d('beat', 0.6, 0.9), m.d('beat', 0.76, 0.6), m.n('strings', 'G4', 0, 0.3, { len: 1.1 }), m.n('strings', 'Ab4', 0, 0.22, { len: 1.1 }), seq(m, 'pluck', 'G5 Ab5 G5 B5', 0.1, 0.15, 0.3)) },
  bank: {
    ...BIG,
    loud: -16.5,
    play: (m) => {
      m.fx('register', 0, 0.6);
      m.fx('coins', 0.12, 0.45, { len: 1 });
      hit(m, 0.16, 'C5 E5 G5 C6', 'C2', 0.7, 0.8);
      seq(m, 'pluck', 'E6 G6 C7', 0.2, 0.07, 0.3);
      m.fx('lock', 0.5, 0.3);
    },
  },
  ride: { ...BIG, loud: -16.5, play: (m) => (m.fx('fire', 0, 0.6, { len: 1 }), m.fx('riser', 0.55, 0.4, { end: true, len: 0.5 }), seq(m, 'lead', 'A5 C6 E6 A6', 0.1, 0.1, 0.2, { len: 0.12 }), hit(m, 0.56, 'A4 C5 E5 A5', 'A1', 0.85, 0.6), m.d('tom', 0.72, 0.6), m.d('tom', 0.84, 0.7, { rate: 0.85 })) },
  crack: { ...SMALL, loud: -17.5, takes: 2, play: (m, k) => (m.fx('glass', 0, 0.8, { rate: [0.9, 0.78][k] }), m.d('slam', 0, 0.45), m.fx('coins', 0.1, 0.35, { len: 0.7, rate: 0.8 }), seq(m, 'zipDown', 'G5 E5 C5', 0.12, 0.08, 0.35)) },
  /** Something different is about to happen. */
  surprise: { ...BIG, loud: -17, play: (m) => ([0, 0.05, 0.1, 0.16, 0.23, 0.32, 0.43].forEach((t, i) => (m.fx('click', t, 0.5, { rate: 1.1 + i * 0.05 }), m.s('blip', up('C5', i * 2), t, 0.22))), hit(m, 0.58, 'D5 F#5 A5 D6', 'D2', 0.85, 0.7), m.fx('zap', 0.58, 0.35), seq(m, 'pluck', 'A6 D7 F#7', 0.66, 0.07, 0.25)) },
  ticking: { ...TOUCH, loud: -24, takes: 2, play: (m, k) => m.fx('tick', 0, 1, { rate: [1.15, 0.95][k] }) },
  comeback: { ...BIG, loud: -16.5, play: (m) => (m.s('wah', 'E4', 0, 0.35, { len: 0.2 }), seq(m, 'pluck', 'E5 G5 B5 E6 G6 B6', 0.18, 0.06, 0.34), m.fx('whoosh', 0.55, 0.4, { end: true }), hit(m, 0.56, 'C5 E5 G5 C6 E6', 'C2', 0.95, 0.9), m.fx('clap', 0.74, 0.35)) },

  // The lesson's rooms ─────────────────────────────────────────────────
  start: {
    ...BIG,
    loud: -16.5,
    play: (m) => {
      m.fx('whoosh', 0.3, 0.4, { end: true });
      seq(m, 'pluck', 'C5 G5 D6', 0.02, 0.09, 0.4);
      hit(m, 0.32, 'C5 E5 G5 D6', 'C2', 0.75, 0.9);
      seq(m, 'pluck', 'E6 G6', 0.5, 0.1, 0.35);
    },
  },
  /** Three, two, one: and the go. */
  countIn: { ...SMALL, loud: -18.5, play: (m) => (m.d('tom', 0, 0.7), m.s('blip', 'C5', 0, 0.4), m.n('marimba', 'C5', 0, 0.6)) },
  countGo: { ...BIG, loud: -15.8, play: (m) => (hit(m, 0, 'C5 E5 G5 C6', 'C2', 1, 0.9), m.s('lead', 'C6', 0, 0.3, { len: 0.4 }), m.fx('whoosh', 0.02, 0.3), seq(m, 'pluck', 'G6 C7', 0.1, 0.08, 0.3)) },
  /** Apply: the bell goes, and it's a game now. */
  gate: {
    ...BIG,
    loud: -15.8,
    play: (m) => {
      [0, 0.11, 0.22].forEach((t, i) => (m.d('tom', t, 0.7, { rate: 1.25 - i * 0.14 }), m.d('snare', t, 0.3)));
      m.fx('whoosh', 0.42, 0.4, { end: true });
      hit(m, 0.44, 'A4 E5 A5 C6', 'A1', 1, 0.4);
      hit(m, 0.68, 'C5 G5 C6 E6', 'C2', 1, 0.8);
      seq(m, 'lead', 'E6 E6 G6', 0.68, 0.1, 0.24, { len: 0.09 });
      m.fx('zap', 0.44, 0.3);
    },
  },
  /** Reflect: the lights go down, and somebody asks you something. */
  gateReflect: {
    ...BIG,
    loud: -19,
    room: 0.4,
    play: (m) => {
      m.chord('strings', 'F3 C4 A4', 0, 0.35, { len: 1.6 });
      m.n('choir', 'A4', 0.1, 0.14, { len: 1.5 });
      ['C5', 'F5', 'A5', 'E6', 'D6'].forEach((x, i) => m.n('celesta', x, 0.08 + i * 0.19, 0.7));
      m.n('whistle', 'G6', 1.05, 0.22, { len: 0.35 });
      m.fx('shimmer', 0.3, 0.12);
    },
  },
  fill: {
    ...BIG,
    loud: -17,
    room: 0.1,
    play: (m) => {
      m.fx('riser', 1, 0.4, { end: true, len: 1 });
      'C5 D5 E5 G5 A5 C6 D6 E6 G6 A6 C7 D7 E7 G7'.split(' ').forEach((x, i) => (m.s('pluck', x, i * 0.07, 0.16 + i * 0.022, { len: 0.16, pan: i % 2 ? 0.3 : -0.3 }), m.d('hat', i * 0.07, 0.2 + i * 0.03)));
      roll(m, 0.5, 1, 0.3);
      m.fx('whoosh', 1, 0.35, { end: true });
    },
  },

  // Finishing ─────────────────────────────────────────────────────────
  /** C major, everybody running, one hit every 0.07 s until it lands. */
  complete: {
    ...BIG,
    play: (m) => {
      seq(m, 'pluck', 'G5 C6 E6 G6 F5 A5 C6 F6 G5 B5 D6 G6', 0, 0.072, 0.4, { len: 0.2 });
      'C5 F5 G5'.split(' ').forEach((x, i) => (m.n('brass', x, i * 0.288, 0.3, { len: 0.2, cut: 6000 }), m.s('sub', up(x, -36), i * 0.288, 0.5), m.d('kick', i * 0.288, 0.7), m.fx('clap', i * 0.288 + 0.144, 0.35)));
      m.fx('whoosh', 0.86, 0.45, { end: true });
      hit(m, 0.88, 'G4 C5 E5 G5 C6', 'C2', 1.15, 1.5);
      seq(m, 'lead', 'E6 D6 E6 G6', 0.98, 0.11, 0.2, { len: 0.12 });
      hit(m, 1.42, 'C5 E5 G5 C6 E6', 'C2', 0.6, 0.9);
      m.s('lead', 'C7', 1.42, 0.26, { len: 0.6 });
      m.fx('confetti', 0.9, 0.35);
    },
  },
  /** E major. It lands, holds its breath, and then the real one comes. */
  perfect: {
    ...BIG,
    loud: -14.8,
    play: (m) => {
      seq(m, 'pluck', 'E5 G#5 B5 E6 A5 C#6 E6 A6 B5 D#6 F#6 B6', 0, 0.075, 0.42, { len: 0.22 });
      'E4 A4 B4'.split(' ').forEach((x, i) => (m.n('brass', x, i * 0.3, 0.32, { len: 0.22, cut: 6000 }), m.s('sub', up(x, -24), i * 0.3, 0.5), m.d('kick', i * 0.3, 0.7), m.fx('clap', i * 0.3 + 0.15, 0.35)));
      hit(m, 0.92, 'C#5 E5 G#5 C#6', 'C#2', 0.75, 0.5);
      m.fx('riser', 1.84, 0.5, { end: true, len: 0.72 });
      roll(m, 1.2, 1.84, 0.45);
      seq(m, 'blip', 'B5 C#6 D#6 E6 F#6 G#6 A6 B6 C#7 D#7', 1.26, 0.056, 0.24);
      hit(m, 1.86, 'G#4 B4 E5 G#5 B5 E6', 'E1', 1.4, 2);
      m.d('slam', 1.86, 0.9);
      ['E5', 'G#5', 'B5'].forEach((x) => m.n('choir', x, 1.86, 0.17, { len: 1.6 }));
      seq(m, 'lead', 'E7 B6 E7 G#7 B7', 2.02, 0.09, 0.2, { len: 0.12 });
      m.fx('confetti', 1.9, 0.4);
      m.fx('shimmer', 2, 0.28);
    },
  },
  stat: { ...SMALL, loud: -19.5, takes: 3, play: (m, k) => (m.fx('pop', 0, 0.8), m.d('kick', 0, 0.35), m.s('pluck', ['C6', 'E6', 'G6'][k], 0.02, 0.6, { len: 0.2 })) },
  // Counting up: sixteen ticks that climb, played faster than you can count.
  ...Object.fromEntries('C6 D6 E6 F6 G6 A6 B6 C7'.split(' ').map((x, i) => [`count${i + 1}`, { loud: -24.5, room: 0, play: (m) => (m.fx('tick', 0, 0.45), m.s('blip', x, 0, 0.4, { len: 0.05 }), m.n('glock', x, 0, 0.4, { len: 0.1 })) }])),
  countDone: { ...SMALL, loud: -17.5, play: (m) => (m.fx('coin', 0, 0.4), m.d('kick', 0, 0.5), seq(m, 'pluck', 'C7 G7', 0, 0.07, 0.5)) },

  // Streak: F, fire and voices ─────────────────────────────────────────
  streak: {
    ...BIG,
    loud: -15.5,
    room: 0.26,
    play: (m) => {
      [0, 0.12, 0.24].forEach((t, i) => (m.fx('flick', t, 0.6, { rate: 0.8 + i * 0.1 }), m.d('tom', t, 0.4, { rate: 1 + i * 0.1 })));
      m.fx('fire', 0.36, 0.95);
      m.s('sub', 'F1', 0.38, 0.7);
      ['F4', 'A4', 'C5'].forEach((x, i) => m.n('choir', x, 0.38 + i * 0.05, 0.3, { len: 1.1 }));
      m.fx('whoosh', 0.96, 0.4, { end: true });
      seq(m, 'pluck', 'F5 A5 C6 F6 A6', 0.6, 0.075, 0.35);
      hit(m, 0.98, 'F4 A4 C5 F5 A5', 'F1', 1.15, 1.6);
      ['F5', 'A5', 'C6'].forEach((x) => m.n('choir', x, 0.98, 0.16, { len: 1.4 }));
      seq(m, 'lead', 'C7 A6 C7 F7', 1.14, 0.12, 0.17, { len: 0.14 });
    },
  },
  /** The number rolling over. */
  rollOver: { ...SMALL, loud: -19, play: (m) => ([0, 0.045, 0.09, 0.14, 0.2, 0.27].forEach((t, i) => m.fx('click', t, 0.6, { rate: 1.2 - i * 0.05 })), m.d('slam', 0.36, 0.45), m.s('pluck', 'F6', 0.36, 0.5)) },
  dayFill: { ...SMALL, loud: -21, takes: 2, play: (m, k) => (m.fx('pop', 0, 0.7, { rate: 1.1 }), m.s('pluck', ['F6', 'A6'][k], 0, 0.45, { len: 0.2 })) },

  // The board: G, a drum line ──────────────────────────────────────────
  joinBoard: {
    ...BIG,
    loud: -15.5,
    play: (m) => {
      roll(m, 0, 0.62, 0.55);
      [0, 0.16, 0.32, 0.4, 0.48].forEach((t) => m.d('tom', t, 0.45));
      hit(m, 0.66, 'G4 B4 D5 G5', 'G1', 1.1, 0.3);
      hit(m, 0.94, 'F4 A4 C5 F5', 'F1', 0.8, 0.2);
      hit(m, 1.1, 'G4 B4 D5 G5 B5', 'G1', 1.15, 1.2);
      seq(m, 'lead', 'D6 G6 B6 D7', 1.12, 0.085, 0.22, { len: 0.12 });
      m.fx('confetti', 1.12, 0.3);
    },
  },
  /** Your row, climbing past one more. */
  climb: { ...SMALL, loud: -20, takes: 3, play: (m, k) => (m.fx('swishUp', 0, 0.5), m.s('zip', ['G5', 'A5', 'B5'][k], 0.03, 0.5), m.d('kick', 0.08, 0.4)) },
  slam: { ...SMALL, loud: -16.5, play: (m) => (m.d('slam', 0, 1), m.fx('clap', 0, 0.4), m.fx('crash', 0, 0.2, { len: 0.8 })) },
  rankUp: { ...BIG, loud: -16.5, play: (m) => ([0, 0.1, 0.2].forEach((t, i) => (m.fx('swishUp', t, 0.3, { rate: 1 + i * 0.1 }), m.s('pluck', ['G5', 'B5', 'D6'][i], t, 0.4))), hit(m, 0.34, 'G4 B4 D5 G5', 'G1', 0.95, 0.8), m.s('lead', 'G6', 0.34, 0.26, { len: 0.35 })) },
  /** D major, a real brass call with drums under it. */
  promoted: {
    ...BIG,
    loud: -14.8,
    room: 0.3,
    play: (m) => {
      [['A4 D5', 0], ['A4 D5', 0.13], ['A4 D5', 0.26], ['B4 D5 G5', 0.4], ['C#5 E5 A5', 0.66]].forEach(([c, t]) => (m.chord('brass', c, t, 0.36, { len: 0.13, cut: 7000 }), m.d('snare', t, 0.45), m.fx('timpani', t, 0.4)));
      roll(m, 0.72, 0.94, 0.5);
      hit(m, 0.96, 'D4 A4 D5 F#5 A5 D6', 'D2', 1.3, 2);
      m.chord('brass', 'D5 F#5 A5', 0.96, 0.24, { len: 1.1, cut: 7000 });
      ['D5', 'F#5', 'A5'].forEach((x) => m.n('choir', x, 0.96, 0.16, { len: 1.7 }));
      seq(m, 'lead', 'A6 D7 F#7', 1.16, 0.13, 0.17, { len: 0.16 });
      [1.32, 1.46, 1.6].forEach((t) => m.fx('timpani', t, 0.5));
      m.fx('confetti', 1, 0.35);
    },
  },

  /** C: he takes off, goes up the whole scale, and arrives. The hit is at 1.0. */
  levelUp: {
    ...BIG,
    loud: -15,
    room: 0.24,
    play: (m) => {
      m.d('slam', 0, 0.5);
      m.fx('riser', 0.98, 0.45, { end: true, len: 0.98 });
      seq(m, 'pluck', 'C5 D5 E5 F5 G5 A5 B5 C6 D6 E6 F6 G6', 0.08, 0.072, 0.4);
      roll(m, 0.4, 0.96, 0.4);
      m.fx('whoosh', 0.98, 0.5, { end: true });
      hit(m, 1, 'C5 E5 G5 C6 E6', 'C2', 1.2, 1.7);
      m.chord('brass', 'C5 E5 G5', 1, 0.24, { len: 0.8, cut: 7000 });
      seq(m, 'blip', 'G6 C7 E7 G7', 1.2, 0.09, 0.3);
      m.fx('shimmer', 1.05, 0.3);
    },
  },

  // Prizes ────────────────────────────────────────────────────────────
  /** A flat, all arcade. */
  quest: { ...BIG, loud: -16.5, room: 0.08, play: (m) => (seq(m, 'blip', 'Ab5 C6 Eb6 Ab6 C7 Eb7', 0, 0.06, 0.45), seq(m, 'lead', 'Eb7 C7 Eb7', 0.4, 0.09, 0.3, { len: 0.09 }), m.s('lead', 'Ab7', 0.67, 0.26, { len: 0.4 }), [0, 0.18, 0.4, 0.67].forEach((t) => m.d('kick', t, 0.6)), [0.09, 0.49, 0.67].forEach((t) => m.fx('clap', t, 0.35)), m.s('sub', 'Ab2', 0.67, 0.5), m.fx('coin', 0.7, 0.3)) },
  /** B flat: a lid, a harp, and money. */
  chestOpen: {
    ...BIG,
    loud: -15.5,
    room: 0.26,
    play: (m) => {
      m.fx('lid', 0, 0.9);
      m.d('slam', 0.06, 0.7);
      'Bb4 C5 D5 F5 G5 Bb5 C6 D6 F6 G6 Bb6 C7 D7 F7 G7 Bb7'.split(' ').forEach((x, i) => m.n('celesta', x, 0.1 + i * 0.038, 0.45, { pan: -0.8 + i * 0.1 }));
      m.fx('coins', 0.2, 0.6);
      hit(m, 0.74, 'Bb4 D5 F5 Bb5 D6', 'A#1', 0.95, 1.6);
      m.fx('shimmer', 0.6, 0.35);
      seq(m, 'pluck', 'D7 F7 Bb7', 0.9, 0.1, 0.25);
    },
  },
  /** E flat: noble, slow, and made of metal. */
  award: {
    ...BIG,
    loud: -16,
    room: 0.36,
    play: (m) => {
      m.fx('timpani', 0, 0.7);
      m.chord('brass', 'Eb4 Bb4', 0, 0.4, { len: 0.3, cut: 5200 });
      m.fx('timpani', 0.4, 0.6);
      m.chord('brass', 'Ab4 C5 Eb5', 0.4, 0.32, { len: 0.24, cut: 5600 });
      m.fx('whoosh', 0.76, 0.3, { end: true });
      hit(m, 0.78, 'Eb4 Bb4 Eb5 G5 Bb5', 'D#2', 1.05, 1.9);
      m.n('choir', 'G5', 0.78, 0.2, { len: 1.6 });
      m.n('glock', 'Bb6', 0.8, 0.7);
      m.n('glock', 'Eb7', 0.98, 0.7);
      m.fx('coin', 0.8, 0.3, { rate: 0.8 });
    },
  },
  /** The whole course: the longest one, and the only one that modulates. */
  course: {
    ...BIG,
    loud: -14.8,
    room: 0.32,
    play: (m) => {
      [['C5 E5 G5', 'C2', 0], ['F4 A4 C5', 'F2', 0.36], ['G4 B4 D5', 'G2', 0.72], ['A4 C5 E5', 'A2', 1.08]].forEach(([c, b, t], i) => {
        m.chord('brass', c, t, 0.26, { len: 0.3, cut: 6000 });
        m.chord('strings', c, t, 0.24, { len: 0.36 });
        m.s('sub', b, t, 0.6);
        m.d('kick', t, 0.8);
        m.fx('clap', t + 0.18, 0.4);
        seq(m, 'pluck', ['C6 E6 G6 E6', 'C6 F6 A6 F6', 'D6 G6 B6 G6', 'E6 A6 C7 E7'][i], t, 0.09, 0.32);
      });
      m.fx('riser', 1.92, 0.45, { end: true, len: 0.6 });
      roll(m, 1.44, 1.92, 0.5);
      hit(m, 1.44, 'Bb4 D5 F5 Bb5', 'A#1', 0.8, 0.45);
      hit(m, 1.94, 'D4 A4 D5 F#5 A5 D6', 'D1', 1.4, 2.4);
      ['D5', 'F#5', 'A5'].forEach((x) => m.n('choir', x, 1.94, 0.2, { len: 1.8 }));
      seq(m, 'lead', 'A6 D7 F#7 A7', 2.12, 0.13, 0.17, { len: 0.16 });
      m.fx('confetti', 1.98, 0.45);
      m.fx('shimmer', 2.1, 0.3);
    },
  },

  // People ────────────────────────────────────────────────────────────
  /** Two whistles that meet: A major. */
  friend: { ...BIG, loud: -17, play: (m) => (m.n('whistle', 'E5', 0, 0.6, { len: 0.12, pan: -0.6 }), m.n('whistle', 'A5', 0.13, 0.6, { len: 0.14, pan: -0.6 }), m.s('pluck', 'C#6', 0.28, 0.5, { len: 0.14, pan: 0.6 }), m.s('pluck', 'E6', 0.4, 0.5, { len: 0.14, pan: 0.6 }), hit(m, 0.54, 'A4 C#5 E5 A5', 'A1', 0.8, 0.8), m.fx('clap', 0.68, 0.35), m.fx('clap', 0.78, 0.35), m.s('lead', 'A6', 0.54, 0.2, { len: 0.3 })) },

  // Notifications: half a second each, and none of them alike ───────────
  noteFriend: { ...SMALL, loud: -17.5, play: (m) => (m.n('whistle', 'E5', 0, 0.6, { len: 0.12 }), m.n('whistle', 'A5', 0.14, 0.7, { len: 0.25 }), m.fx('pop', 0, 0.5)) },
  noteStreak: { ...SMALL, loud: -17.5, play: (m) => (m.fx('fire', 0, 0.6, { len: 0.5 }), seq(m, 'pluck', 'F5 C6', 0.05, 0.12, 0.6)) },
  noteLeague: { ...SMALL, loud: -17.5, play: (m) => (m.d('tom', 0, 0.6), m.d('tom', 0.11, 0.7, { rate: 1.2 }), m.chord('brass', 'G4 D5 G5', 0.22, 0.4, { len: 0.3, cut: 6000 })) },
  noteReward: { ...SMALL, loud: -17.5, play: (m) => (m.fx('coin', 0, 0.5), m.fx('coin', 0.1, 0.4, { rate: 1.25 }), seq(m, 'blip', 'Ab5 Eb6 Ab6', 0, 0.09, 0.35)) },
  noteTalk: { ...SMALL, loud: -18, play: (m) => (m.fx('pop', 0, 0.9), m.fx('pop', 0.11, 0.9, { rate: 1.3 }), m.n('kalimba', 'C6', 0.11, 0.7)) },
  noteTey: { ...SMALL, loud: -17.5, play: (m) => (seq(m, 'zip', 'C5 G5', 0, 0.12, 0.6), m.s('blip', 'C6', 0.26, 0.3), m.n('marimba', 'C6', 0.26, 0.7)) },

  // Opening the app ───────────────────────────────────────────────────
  // The moments are in src/components/launch/wake.ts: the bubble bursts at
  // 0.33, he sees you at 0.59, breathes in at 1.02 and swallows at 1.16.
  launch: {
    ...BIG,
    loud: -16,
    play: (m) => {
      m.fx('swishUp', 0.32, 0.22, { end: true, rate: 0.7 });
      m.fx('pop', 0.33, 0.9);
      m.fx('boing', 0.35, 0.28, { rate: 1.25, len: 0.3 });
      seq(m, 'blip', 'C6 E6 G6 A6 C7', 0.68, 0.048, 0.2);
      m.n('marimba', 'C5', 0.68, 0.4);
      m.n('marimba', 'G5', 0.87, 0.5);
      m.fx('whoosh', 1.15, 0.6, { end: true, len: 0.34 });
      m.d('slam', 1.16, 0.55);
      m.fx('pop', 1.17, 0.5, { rate: 0.55 });
      hit(m, 1.36, 'C5 E5 G5 C6', 'C2', 0.85, 0.9);
      m.n('glock', 'C7', 1.36, 0.7);
      m.fx('sparkle', 1.4, 0.2);
    },
  },
};
