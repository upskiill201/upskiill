/**
 * Every sound in the app, as a short score played on the real notes and noises
 * from scripts/sounds-raw.cjs. Mixed by scripts/mix-sounds.mjs.
 *
 * The rules that make them one family:
 *   - Inside a lesson everything is in C major, like the music, so nothing clashes.
 *     Outside, every big moment has a key, a band and a shape of its own.
 *   - Good goes up and gets brighter. Bad goes down and gets softer. Nothing buzzes.
 *   - Teyro's call is G up to C. "Right" is the call; the fanfares grow out of it.
 *   - Touches are noises, not notes, so a hundred of them never get tiring.
 *   - A quick build, then a held chord: the wait is what makes the win feel big.
 *
 *   m.n(instrument, note, at, level, { len, pan, cut })   cut: lowpass in Hz
 *   m.chord(instrument, 'C5 E5 G5', at, level, { len, strum })
 *   m.fx(noise, at, level, { rate, len, pan, cut, take, end })   end: finishes at `at`
 *
 * loud: how loud it ends up (dB). room: 0-1 of reverb. wide: stereo, for the big ones.
 */
const TOUCH = { loud: -25, room: 0 };
const SMALL = { loud: -21, room: 0.1 };
const BIG = { loud: -16.5, room: 0.22, wide: true };

/** One bell hit the way Teyro plays it: glass on top, wood underneath. */
const bell = (m, note, at, v = 1, o = {}) => {
  m.n('glock', note, at, 0.75 * v, o);
  m.n('kalimba', down(note), at, 0.8 * v, o);
  m.n('marimba', down(note), at, 0.45 * v, o);
};
const down = (note) => note.replace(/-?\d+$/, (o) => String(Number(o) - 1));

/** The chord a fanfare lands on, with everybody playing. */
const landing = (m, at, notes, root, v = 1, len = 1.4) => {
  m.chord('strings', notes, at, 0.32 * v, { len });
  m.chord('brass', notes, at, 0.2 * v, { len: Math.min(len, 0.9), cut: 5200 });
  m.chord('marimba', notes, at, 0.5 * v, { strum: 0.012 });
  m.n('bass', root, at, 0.75 * v, { len: 0.8 });
  m.fx('timpani', at, 0.35 * v);
  m.fx('clap', at, 0.35 * v);
  m.fx('crash', at, 0.16 * v);
};


const SOUNDS = {
  ...require('./sounds-game.cjs'),
  // Touch ─────────────────────────────────────────────────────────────
  back: { ...TOUCH, loud: -27, play: (m) => (m.fx('swishDown', 0, 0.35, { len: 0.16 }), m.fx('pop', 0.04, 0.6, { rate: 0.8 })) },
  next: { ...TOUCH, play: (m) => (m.fx('flick', 0, 0.45), m.fx('pop', 0.035, 0.8, { rate: 1.25 })) },
  tab: { ...TOUCH, play: (m) => (m.fx('thock', 0, 0.8), m.n('marimba', 'G5', 0.012, 0.55, { len: 0.16 })) },
  sheetOpen: { ...TOUCH, loud: -27, play: (m) => (m.fx('swishUp', 0, 0.7), m.fx('pop', 0.15, 0.5, { rate: 1.1 })) },
  sheetClose: { ...TOUCH, loud: -28, play: (m) => (m.fx('swishDown', 0, 0.7, { rate: 1.1 }), m.fx('thock', 0.13, 0.4)) },
  toggleOn: { ...TOUCH, loud: -23, play: (m) => (m.fx('click', 0, 0.5), m.n('kalimba', 'G5', 0, 0.6, { len: 0.12 }), m.n('kalimba', 'C6', 0.07, 0.8)) },
  toggleOff: { ...TOUCH, loud: -24, play: (m) => (m.fx('click', 0, 0.5, { rate: 0.9 }), m.n('kalimba', 'C6', 0, 0.6, { len: 0.12 }), m.n('kalimba', 'G5', 0.07, 0.7, { cut: 2500 })) },
  locked: { ...TOUCH, loud: -22, play: (m) => (m.fx('lock', 0, 0.45, { len: 0.28 }), m.n('marimba', 'E4', 0, 0.6, { cut: 1200, len: 0.1 }), m.n('marimba', 'E4', 0.11, 0.6, { cut: 1200 })) },
  error: { ...SMALL, play: (m) => (m.fx('thock', 0, 0.5), m.n('marimba', 'D5', 0, 0.8, { cut: 2200, len: 0.2 }), m.n('marimba', 'D5', 0.12, 0.5, { cut: 1800, len: 0.2 }), m.n('marimba', 'A4', 0.24, 0.8, { cut: 1600 })) },

  // Hearts ────────────────────────────────────────────────────────────
  heartLost: { ...SMALL, loud: -20, play: (m) => (m.fx('glass', 0, 0.4), m.n('kalimba', 'E5', 0.08, 0.7, { cut: 2600 }), m.n('kalimba', 'C5', 0.2, 0.7, { cut: 2000 }), m.n('strings', 'A3', 0.1, 0.2, { len: 0.5, cut: 1400 })) },
  noHearts: {
    ...BIG,
    loud: -21.5,
    play: (m) => {
      m.fx('glass', 0, 0.3);
      ['C6', 'A5', 'F5', 'E5'].forEach((x, i) => m.n('celesta', x, 0.1 + i * 0.17, 0.8, { cut: 4000 }));
      m.chord('strings', 'F3 A3 C4 E4', 0.1, 0.3, { len: 1.4, cut: 2200 });
      m.n('bass', 'F2', 0.1, 0.35, { len: 0.8, cut: 500 });
    },
  },
  // The run: one tune climbing through the lesson, and the flame that rides it.
  ...Object.fromEntries(
    ['C6', 'D6', 'E6', 'G6', 'A6', 'C7', 'D7', 'E7'].map((note, i) => [
      `step${i + 1}`,
      {
        loud: -22.5,
        room: 0.1,
        play: (m) => {
          m.fx('flick', 0, 0.28);
          m.fx('pop', 0.03, 0.35, { rate: 1 + i * 0.05 });
          m.n('marimba', down(note), 0.03, 0.75, { len: 0.22 });
          m.n('kalimba', down(note), 0.03, 0.45, { len: 0.3 });
          m.n('glock', note, 0.03, 0.22 + i * 0.03, { len: 0.35 });
        },
      },
    ]),
  ),
  fly: { ...SMALL, loud: -24, play: (m) => (m.fx('swishUp', 0, 0.45), ['G6', 'A6', 'C7', 'E7'].forEach((x, i) => m.n('glock', x, 0.1 + i * 0.07, 0.3 + i * 0.07, { len: 0.2, pan: i % 2 ? 0.3 : -0.3 }))) },
  stay: { ...SMALL, loud: -19.5, room: 0.16, play: (m) => (m.chord('marimba', 'C5 E5 G5', 0, 0.5, { strum: 0.05 }), bell(m, 'C6', 0.2, 0.7), bell(m, 'G6', 0.32, 0.9), m.chord('strings', 'C4 E4 G4', 0.1, 0.2, { len: 0.8 }), m.n('bass', 'C3', 0.2, 0.45, { len: 0.4 }), m.fx('clap', 0.32, 0.2)) },
  hint: { ...SMALL, room: 0.2, play: (m) => (m.n('celesta', 'E6', 0, 0.8), m.n('glock', 'B6', 0.07, 0.6), m.n('glock', 'E7', 0.14, 0.5), m.fx('sparkle', 0.1, 0.12)) },
  skip: { ...TOUCH, loud: -24, play: (m) => (m.fx('paper', 0, 0.7), m.fx('pop', 0.16, 0.4, { rate: 1.15 })) },
  fixMistakes: {
    ...SMALL,
    loud: -19.5,
    room: 0.15,
    play: (m) => {
      [['E5', 0], ['D5', 0.13], ['G5', 0.26], ['C6', 0.42]].forEach(([x, t]) => (m.n('marimba', x, t, 0.8), m.n('kalimba', x, t, 0.5)));
      m.n('bass', 'G2', 0.26, 0.4, { len: 0.2 });
      m.n('bass', 'C3', 0.42, 0.5, { len: 0.4 });
      m.fx('snap', 0.42, 0.25);
    },
  },

  // The lesson's big moments ──────────────────────────────────────────
  stat: { ...SMALL, play: (m) => (m.fx('pop', 0, 0.8), m.n('marimba', 'C6', 0.02, 0.6), m.n('glock', 'C7', 0.05, 0.35, { len: 0.5 })) },

  // Streak ────────────────────────────────────────────────────────────
  streakSaved: {
    ...BIG,
    loud: -18,
    play: (m) => {
      m.fx('ice', 0, 0.35);
      ['G6', 'E6', 'C7'].forEach((x, i) => m.n('celesta', x, 0.3 + i * 0.12, 0.8));
      m.chord('strings', 'C4 G4 E5', 0.3, 0.3, { len: 1.3 });
      bell(m, 'G7', 0.68, 0.6);
      m.n('bass', 'C3', 0.54, 0.4, { len: 0.5 });
      m.fx('shimmer', 0.5, 0.12);
    },
  },
  streakLost: {
    ...BIG,
    loud: -20.5,
    play: (m) => {
      m.fx('sizzle', 0, 0.4);
      ['E5', 'D5', 'C5', 'A4'].forEach((x, i) => m.n('celesta', x, 0.2 + i * 0.2, 0.8 - i * 0.08, { cut: 3600 }));
      m.chord('strings', 'F3 A3 C4', 0.2, 0.3, { len: 1.6, cut: 1900 });
    },
  },

  // Prizes ────────────────────────────────────────────────────────────
  chestTap1: { ...SMALL, loud: -20, play: (m) => (m.fx('knock', 0, 0.8), m.fx('thock', 0, 0.5), m.n('marimba', 'C5', 0.01, 0.35, { cut: 2500 })) },
  chestTap2: { ...SMALL, loud: -18.5, play: (m) => (m.fx('rattle', 0, 0.8), m.fx('knock', 0, 0.6), m.n('marimba', 'E5', 0.01, 0.4), m.n('marimba', 'G5', 0.12, 0.4)) },
  charge: { ...BIG, loud: -21, room: 0.1, play: (m) => (m.fx('riser', 0, 0.6, { len: 1.3 }), ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6', 'A6'].forEach((x, i) => m.n('kalimba', x, i * 0.125, 0.15 + i * 0.05, { len: 0.2 }))) },
  prize: { ...SMALL, loud: -19.5, play: (m) => (m.fx('pop', 0, 0.7, { rate: 1.1 }), m.fx('coin', 0.03, 0.2), m.n('glock', 'G6', 0.02, 0.5, { len: 0.4 }), m.n('glock', 'E7', 0.09, 0.6, { len: 0.6 })) },
  coins: { ...SMALL, loud: -20, play: (m) => (m.fx('coins', 0, 0.45, { len: 0.8 }), ['E6', 'G6', 'C7'].forEach((x, i) => m.n('glock', x, i * 0.07, 0.4))) },
  buy: { ...SMALL, loud: -19, room: 0.14, play: (m) => (m.fx('register', 0, 0.5), m.n('kalimba', 'G5', 0.06, 0.6), bell(m, 'C7', 0.16, 0.7), m.n('bass', 'C3', 0.16, 0.4, { len: 0.3 })) },

  // Setting off ───────────────────────────────────────────────────────
  promise: {
    ...BIG,
    loud: -18,
    play: (m) => {
      m.chord('strings', 'C4 G4 D5 E5', 0, 0.34, { len: 1.5 });
      m.n('choir', 'G5', 0.05, 0.1, { len: 1.3 });
      ['E6', 'G6', 'D7'].forEach((x, i) => m.n('celesta', x, 0.1 + i * 0.14, 0.7));
      bell(m, 'C7', 0.54, 0.8);
      m.n('bass', 'C2', 0.04, 0.4, { len: 0.8 });
      m.fx('shimmer', 0.3, 0.14);
    },
  },
  pro: {
    ...BIG,
    loud: -16.5,
    sting: true,
    play: (m) => {
      m.fx('riser', 0.62, 0.16, { end: true, len: 0.6 });
      m.chord('strings', 'F3 A3 C4 E4', 0, 0.28, { len: 0.36 });
      m.chord('strings', 'G3 B3 D4 G4', 0.32, 0.32, { len: 0.36 });
      ['F5', 'A5', 'C6', 'D6', 'G6', 'B6'].forEach((x, i) => m.n('celesta', x, i * 0.105, 0.55));
      landing(m, 0.64, 'G4 C5 E5 G5 C6', 'C2', 1.05, 2.2);
      m.n('choir', 'C5', 0.64, 0.12, { len: 1.8 });
      ['C7', 'E7', 'G7', 'C8'].forEach((x, i) => bell(m, x, 0.64 + i * 0.13, 0.75 - i * 0.12));
      m.fx('shimmer', 0.7, 0.24);
    },
  },

  // Tey's world ───────────────────────────────────────────────────────
  land: { ...SMALL, play: (m) => (m.fx('boing', 0, 0.45), m.fx('thump', 0, 0.8), m.n('marimba', 'G4', 0, 0.4, { cut: 1600 })) },
  plant: { ...SMALL, play: (m) => (m.fx('pop', 0, 0.9, { rate: 0.85 }), m.n('kalimba', 'C6', 0.03, 0.5), m.n('kalimba', 'G6', 0.1, 0.6), m.fx('sparkle', 0.08, 0.1, { len: 0.5 })) },

  // People ────────────────────────────────────────────────────────────
  like: { ...SMALL, loud: -22, play: (m) => (m.fx('pop', 0, 0.8, { rate: 1.15 }), m.n('kalimba', 'E6', 0.02, 0.5), m.n('kalimba', 'C7', 0.09, 0.6)) },
  cheer: { ...SMALL, loud: -20, room: 0.14, play: (m) => (m.fx('confetti', 0, 0.45, { len: 0.7 }), m.fx('clap', 0.12, 0.25), m.fx('clap', 0.22, 0.25), bell(m, 'G6', 0.04, 0.5), bell(m, 'C7', 0.14, 0.6)) },
  nudge: { ...SMALL, loud: -20, play: (m) => (m.fx('boing', 0, 0.4, { rate: 1.2 }), m.n('whistle', 'G5', 0.02, 0.35, { len: 0.12 }), m.n('whistle', 'C6', 0.15, 0.4, { len: 0.2 })) },
  // A chat with Tey: his text lands low and round, yours leaves quick and high.
  textIn: { ...SMALL, loud: -21.5, play: (m) => (m.fx('pop', 0, 0.7, { rate: 0.9 }), m.n('marimba', 'G5', 0.01, 0.5), m.n('kalimba', 'D6', 0.075, 0.55)) },
  textOut: { ...SMALL, loud: -22, play: (m) => (m.fx('swishUp', 0, 0.45), m.fx('pop', 0.08, 0.7, { rate: 1.35 }), m.n('kalimba', 'A6', 0.09, 0.4)) },
  key: { ...TOUCH, loud: -30, play: (m) => m.fx('tick', 0, 0.7, { rate: 1.2 }) },
  sent: { ...SMALL, loud: -20.5, play: (m) => (m.fx('paper', 0, 0.55), ['G5', 'C6', 'G6'].forEach((x, i) => m.n('kalimba', x, 0.05 + i * 0.07, 0.6))) },
  saved: { ...SMALL, loud: -20.5, room: 0.13, play: (m) => (m.fx('click', 0, 0.15), m.n('kalimba', 'C6', 0, 0.7), m.n('kalimba', 'E6', 0.08, 0.6), bell(m, 'G6', 0.16, 0.6, { len: 0.6 })) },

  // Duels and leagues ─────────────────────────────────────────────────
  duelStart: {
    ...BIG,
    loud: -17.5,
    play: (m) => {
      m.fx('whoosh', 0.28, 0.35, { end: true });
      m.fx('timpani', 0.28, 0.7);
      m.chord('brass', 'C4 G4 C5', 0.28, 0.2, { len: 0.18, cut: 4200 });
      m.fx('clap', 0.28, 0.3);
      m.fx('timpani', 0.52, 0.6);
      m.chord('brass', 'D4 A4 D5', 0.52, 0.2, { len: 0.18, cut: 4400 });
      m.chord('brass', 'G4 B4 D5 G5', 0.76, 0.22, { len: 0.6, cut: 4800 });
      m.n('bass', 'G2', 0.76, 0.7, { len: 0.5 });
      m.fx('crash', 0.76, 0.16);
      bell(m, 'G6', 0.76, 0.6);
    },
  },
  duelWin: {
    ...BIG,
    loud: -16,
    sting: true,
    play: (m) => {
      [0, 0.11, 0.22].forEach((t) => (m.chord('brass', 'G4 C5', t, 0.18, { len: 0.08, cut: 5000 }), m.fx('clap', t, 0.15), bell(m, 'G6', t, 0.5)));
      m.chord('brass', 'F4 A4 C5 F5', 0.34, 0.2, { len: 0.2, cut: 5000 });
      m.n('bass', 'F2', 0.34, 0.6, { len: 0.2 });
      bell(m, 'A6', 0.34, 0.7);
      landing(m, 0.58, 'G4 C5 E5 G5 C6', 'C2', 1.05, 1.8);
      bell(m, 'C7', 0.58, 1);
      bell(m, 'E7', 0.72, 0.6);
      bell(m, 'G7', 0.84, 0.6);
      m.fx('confetti', 0.6, 0.28);
      [0.82, 0.94, 1.18].forEach((t) => m.fx('clap', t, 0.25));
    },
  },
  duelLose: {
    ...BIG,
    loud: -21,
    play: (m) => {
      [['G5', 0], ['F5', 0.17], ['E5', 0.34], ['D5', 0.51], ['C5', 0.74]].forEach(([x, t]) => (m.n('marimba', x, t, 0.7, { cut: 3000 }), m.n('kalimba', x, t, 0.4, { cut: 3000 })));
      m.chord('strings', 'F3 A3 C4', 0, 0.22, { len: 0.7, cut: 2000 });
      // It ends on home, not in the dark: there's always a rematch.
      m.chord('strings', 'C4 E4 G4', 0.74, 0.24, { len: 0.9, cut: 2600 });
      m.n('bass', 'C3', 0.74, 0.35, { len: 0.4, cut: 700 });
    },
  },
  duelTie: {
    ...BIG,
    loud: -18,
    play: (m) => {
      ['C6', 'C6'].forEach((x, i) => bell(m, x, i * 0.14, 0.8));
      m.chord('kalimba', 'G5 C6 D6', 0.32, 0.7);
      bell(m, 'G6', 0.32, 0.7);
      m.n('bass', 'C3', 0.32, 0.5, { len: 0.4 });
      m.chord('strings', 'C4 G4 D5', 0.32, 0.24, { len: 0.9 });
      m.fx('snap', 0.46, 0.2);
    },
  },
  weekDone: { ...BIG, loud: -18.5, play: (m) => (['E5', 'G5', 'A5', 'G5'].forEach((x, i) => (m.n('marimba', x, i * 0.15, 0.7), m.n('kalimba', x, i * 0.15, 0.4))), m.chord('strings', 'C4 E4 G4', 0.3, 0.25, { len: 1 }), m.n('bass', 'C3', 0.45, 0.4, { len: 0.4 })) },
};

/**
 * Fully produced versions of the biggest moments, from ElevenLabs Music. They
 * go up against the scores above on the listening page (mix-sounds.mjs).
 */
const STING_STYLE = 'Premium polished game soundtrack production, real instruments: glockenspiel, marimba, pizzicato strings, warm brass, hand claps. Key of C major. Starts instantly on the first beat with no intro, ends on one clear ringing final chord. Instrumental, no vocals, no drum loop.';
const STINGS = {
  pro: { ms: 5000, prompt: 'A 4-second premium welcome jingle: elegant strings and harp swell into a rich golden major chord, luxurious and joyful.' },
  duelWin: { ms: 4000, prompt: 'A 3-second victory jingle: cheeky, energetic brass and claps, playful winner celebration, big final hit.' },
};

/** Loops for outside a lesson. A lesson's own music is built in layers: scripts/songs.cjs. */
const LOOP = 'Premium polished production with real instruments. Instrumental, no vocals. Steady energy from the first second to the last, no intro, no ending, no big drum fills, no tempo changes, so it loops.';
const MUSIC = {
  world: {
    ms: 64_000,
    level: -19,
    prompt: `Background music for the opening world of a playful learning app at sunrise. Warm, hopeful, curious, makes you smile. Marimba, pizzicato strings, celesta, soft shaker, round upright bass, airy string pads. 96 BPM, C major. ${LOOP}`,
  },
  duel: {
    ms: 64_000,
    level: -20,
    prompt: `A friendly quiz duel between two friends. Playful tension, cheeky, sneaky and exciting, never scary. Pizzicato strings, plucky bass, finger snaps, ticking woodblocks, muted brass stabs, light hand drums. 112 BPM, A minor moving to C major. ${LOOP}`,
  },
  glow: {
    ms: 64_000,
    level: -21,
    prompt: `The proud, happy moments after finishing something, while rewards appear one by one. Warm, sparkling, satisfied, gently triumphant. Celesta, marimba, soft claps, warm strings, round bass. 100 BPM, C major. ${LOOP}`,
  },
};

module.exports = { SOUNDS, STINGS, STING_STYLE, MUSIC };
