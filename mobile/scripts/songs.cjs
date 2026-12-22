/**
 * The music inside a lesson: three short songs, each in six layers that start
 * together and are turned up and down while it plays (src/lib/music.ts).
 *
 *   bed    chords, from the first second
 *   drums  joins at 2 in a row        bass   joins at 3
 *   lead   joins at 5                 fire   joins at 10
 *   tense  the pot is big and it's all on the next answer
 *
 * All in C major or A minor, so every right answer is in tune with them.
 */
const SONGS = {
  bounce: {
    bpm: 112,
    chords: ['C4 E4 G4', 'G3 B3 D4', 'A3 C4 E4', 'F3 A3 C4', 'C4 E4 G4', 'G3 B3 D4', 'F3 A3 C4', 'G3 B3 D4'],
    roots: ['C2', 'G1', 'A1', 'F1', 'C2', 'G1', 'F1', 'G1'],
    tune: ['E5 . G5 . C6 . G5 E5', 'D5 . G5 . B5 . A5 G5', 'C5 . E5 . A5 . E5 C5', 'F5 . E5 F5 A5 . G5 .', 'E5 . G5 . C6 . E6 D6', 'B5 . G5 . D6 . B5 G5', 'A5 . C6 . F6 . E6 D6', 'B5 . D6 . G6 . . .'],
    kit: { kick: 'x...x...x...x.x.', snare: '....x.......x...', hat: '..x...x...x...x.', snap: '....x.......x..x' },
    bass: 'x..x..x.x..x..xo',
    swing: 0.12,
    bed: 'marimba',
  },
  neon: {
    bpm: 122,
    chords: ['A3 C4 E4', 'F3 A3 C4', 'C4 E4 G4', 'G3 B3 D4', 'A3 C4 E4', 'F3 A3 C4', 'D4 F4 A4', 'E4 G4 B4'],
    roots: ['A1', 'F1', 'C2', 'G1', 'A1', 'F1', 'D2', 'E2'],
    tune: ['A5 . . E5 . A5 C6 .', 'A5 . F5 . C6 . A5 .', 'G5 . . E5 . G5 C6 .', 'B5 . A5 . G5 . D5 .', 'A5 . . E5 . C6 E6 .', 'D6 . C6 . A5 . F5 .', 'F5 . A5 . D6 . C6 A5', 'B5 . . G5 E5 . . .'],
    kit: { kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...xx', snap: '.......x........' },
    bass: 'x.xx..x.x.xx..xo',
    swing: 0,
    bed: 'pluck',
  },
  strut: {
    bpm: 98,
    chords: ['F3 A3 C4 E4', 'G3 B3 D4', 'E3 G3 B3 D4', 'A3 C4 E4 G4', 'F3 A3 C4 E4', 'G3 B3 D4', 'C4 E4 G4 B4', 'C4 E4 G4'],
    roots: ['F1', 'G1', 'E1', 'A1', 'F1', 'G1', 'C2', 'C2'],
    tune: ['A5 . C6 A5 . G5 . E5', 'D5 . G5 . . B5 A5 .', 'G5 . B5 G5 . E5 . D5', 'C5 . E5 . . A5 G5 .', 'A5 . C6 E6 . C6 . A5', 'B5 . D6 . . G5 A5 .', 'G5 . E5 . C5 . E5 .', 'G5 . . . . . . .'],
    kit: { kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', snap: '....x.......x...' },
    bass: 'x..o..x...x..o..',
    swing: 0.22,
    bed: 'kalimba',
  },
};

const LAYERS = {
  bed: (m, s, bar, t, step) => {
    const notes = s.chords[bar].split(' ');
    for (const x of notes) m.s('pad', x, t(0), 0.13, { len: step * 16 });
    // A broken chord, never the same way two bars running.
    const order = bar % 2 ? [0, 2, 1, 2, 0, 1, 2, 1] : [0, 1, 2, 1, 2, 1, 0, 2];
    order.forEach((k, i) => {
      const x = notes[k % notes.length].replace(/\d/, (o) => Number(o) + 1);
      if (s.bed === 'pluck') m.s('pluck', x, t(i * 2), 0.11, { len: step * 2, cut: 2600, pan: i % 2 ? 0.3 : -0.3 });
      else m.n(s.bed, x, t(i * 2), 0.24, { len: step * 3.5, pan: i % 2 ? 0.3 : -0.3 });
    });
    for (let i = 2; i < 16; i += 4) m.d('shake', t(i), 0.16);
  },
  drums: (m, s, bar, t) => {
    [...s.kit.kick].forEach((c, i) => c === 'x' && m.d('kick', t(i), 0.75));
    [...s.kit.snare].forEach((c, i) => c === 'x' && (m.d('snare', t(i), 0.34), m.fx('clap', t(i), 0.16)));
    [...s.kit.hat].forEach((c, i) => c === 'x' && m.d('hat', t(i), 0.3, { pan: 0.2 }));
    [...s.kit.snap].forEach((c, i) => c === 'x' && m.fx('snap', t(i), 0.16));
    if (bar % 4 === 3) [12, 13, 14, 15].forEach((i, k) => m.d('tom', t(i), 0.28 + k * 0.05, { rate: 1.3 - k * 0.1 }));
  },
  bass: (m, s, bar, t, step) => {
    [...s.bass].forEach((c, i) => {
      if (c === '.') return;
      const x = c === 'o' ? s.roots[bar].replace(/\d/, (o) => Number(o) + 1) : s.roots[bar];
      m.s('sub', x.replace(/\d/, (o) => Number(o) + 1), t(i), 0.62, { len: step * 2.2 });
      m.n('bass', x, t(i), 0.35, { len: step * 2 });
    });
  },
  lead: (m, s, bar, t, step) => {
    s.tune[bar].split(' ').forEach((x, i) => {
      if (x === '.') return;
      m.s('lead', x, t(i * 2), 0.15, { len: step * 2.4, cut: 5200 });
      m.n('marimba', x, t(i * 2), 0.3, { len: step * 3 });
    });
  },
  fire: (m, s, bar, t, step) => {
    const notes = s.chords[bar].split(' ').map((x) => x.replace(/\d/, (o) => Number(o) + 2));
    for (let i = 0; i < 16; i++) {
      m.s('blip', notes[(i * (bar % 2 ? 2 : 1)) % notes.length], t(i), 0.13 + (i % 4 === 0 ? 0.06 : 0), { len: step * 0.9, pan: i % 2 ? 0.5 : -0.5 });
      m.d('hat', t(i), i % 4 === 2 ? 0.3 : 0.14, { pan: -0.3 });
    }
    m.chord('brass', s.chords[bar], t(0), 0.12, { len: step * 1.6, cut: 5200 });
    m.chord('brass', s.chords[bar], t(6), 0.1, { len: step * 1.2, cut: 5200 });
    if (bar % 4 === 0) m.fx('crash', t(0), 0.1);
  },
  tense: (m, s, bar, t, step) => {
    [0, 2, 8, 10].forEach((i, k) => m.d('beat', t(i), k % 2 ? 0.6 : 0.95));
    for (let i = 0; i < 16; i += 2) m.fx('tick', t(i), i % 4 ? 0.2 : 0.34, { rate: i % 4 ? 0.9 : 1.1 });
    m.n('strings', bar % 2 ? 'G4' : 'A4', t(0), 0.14, { len: step * 16 });
  },
};
module.exports = { SONGS, LAYERS };
