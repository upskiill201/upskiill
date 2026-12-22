/**
 * Plays the scores in scripts/sounds.cjs on the raw takes bought by
 * scripts/buy-sounds.mjs, and saves what the app plays in assets/sounds.
 *
 *   node scripts/mix-sounds.mjs              everything
 *   node scripts/mix-sounds.mjs tap wrong    only these
 *   node scripts/mix-sounds.mjs use perfect=B2 pro=A    choose a version, then mix it
 *
 * Also writes src/lib/soundFiles.ts, the list of files the app loads.
 *
 * A is the score; B1, B2, B3 are the jingles ElevenLabs produced. The choices
 * are kept in scripts/sounds-picked.json. Needs ffmpeg on PATH.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { RAW } = require('./sounds-raw.cjs');
const { SOUNDS, STINGS, MUSIC } = require('./sounds.cjs');
const { SONGS, LAYERS } = require('./songs.cjs');
const { voice, drum } = require('./synth.cjs');
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const raw = path.join(root, '.preview/sounds/raw');
const listen = path.join(root, '.preview/sounds/listen');
const out = path.join(root, 'assets/sounds');
const pickedPath = path.join(here, 'sounds-picked.json');
const R = 44100;

// ── Reading the takes ─────────────────────────────────────────────────

function decode(file, channels = 1) {
  const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-ac', String(channels), '-ar', String(R), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}
const peakOf = (...parts) => parts.reduce((m, d) => d.reduce((a, v) => Math.max(a, Math.abs(v)), m), 1e-9);

/** Starts on the sound itself and is as loud as every other take. */
const held = new Map();
function source(name, take) {
  const id = `${name}-${take}`;
  if (!held.has(id)) {
    const d = decode(path.join(raw, `${id}.mp3`));
    const peak = peakOf(d);
    let from = d.findIndex((v) => Math.abs(v) > peak * 0.03);
    from = Math.max(0, from - 60) + Math.round((RAW[name].skip ?? 0) * R);
    held.set(id, d.slice(from).map((v) => (v / peak) * 0.9));
  }
  return held.get(id);
}

const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function midi(note) {
  const [, letter, mark, octave] = /^([A-G])([#b]?)(-?\d)$/.exec(note);
  return STEPS[letter] + (mark === '#' ? 1 : mark === 'b' ? -1 : 0) + (Number(octave) + 1) * 12;
}

// ── Playing ───────────────────────────────────────────────────────────

class Mix {
  constructor(secs = 5) {
    this.l = new Float32Array(Math.ceil(R * secs));
    this.r = new Float32Array(Math.ceil(R * secs));
  }
  put(d, rate, at, level, { len, pan = 0, cut, end } = {}) {
    let total = Math.floor((d.length - 4) / rate);
    let skip = 0;
    if (end) {
      // Lands its loudest moment exactly on the beat, and stops there.
      let top = 0;
      let best = 0;
      for (let i = 0; i < d.length; i += 64) {
        let s = 0;
        for (let k = i; k < Math.min(d.length, i + 512); k++) s += d[k] * d[k];
        if (s > best) [best, top] = [s, i + 256];
      }
      total = Math.min(total, Math.floor(top / rate) + 900);
      const room = Math.round(Math.min(at, len ?? at) * R);
      skip = Math.max(0, total - room);
      at = Math.max(0, at - (total - skip) / R);
    } else if (len) total = Math.min(total, Math.round(len * R));
    const start = Math.round(at * R);
    const count = total - skip;
    const fadeIn = skip > 0 ? 1200 : 40;
    const fadeOut = end ? 1300 : len ? Math.min(Math.round(count * 0.45), 9000) : 600;
    const gl = level * Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    const gr = level * Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    const k = cut ? 1 - Math.exp((-2 * Math.PI * cut) / R) : 1;
    let a = 0;
    let b = 0;
    for (let i = 0; i < count && start + i < this.l.length; i++) {
      const x = (skip + i) * rate;
      const j = Math.floor(x);
      const t = x - j;
      const p0 = d[j - 1] ?? 0;
      const p1 = d[j];
      const p2 = d[j + 1];
      const p3 = d[j + 2];
      let v = p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)));
      if (cut) v = b += k * ((a += k * (v - a)) - b);
      if (i < fadeIn) v *= i / fadeIn;
      if (i > count - fadeOut) v *= ((count - i) / fadeOut) ** 1.5;
      this.l[start + i] += v * gl;
      this.r[start + i] += v * gr;
    }
  }
  n(name, note, at, level, o) {
    const s = RAW[name];
    this.put(source(name, s.use), 2 ** ((midi(note) - midi(s.at) - (s.cents ?? 0) / 100) / 12), at, level, o);
  }
  s(name, note, at, level, o) {
    this.put(voice(name, midi(note)), 1, at, level, o);
  }
  d(name, at, level, { rate = 1, ...o } = {}) {
    this.put(drum(name), rate, at, level, o);
  }
  chord(name, notes, at, level, { strum = 0, ...o } = {}) {
    const all = notes.split(' ');
    // Spread across the room, so a chord sounds like several people.
    all.forEach((note, i) => this.n(name, note, at + i * strum, level, { pan: all.length > 1 ? (i / (all.length - 1) - 0.5) * 0.9 : 0, ...o }));
  }
  fx(name, at, level, { rate = 1, take, ...o } = {}) {
    this.put(source(name, take ?? RAW[name].use), rate, at, level, o);
  }
}

/** A small bright wooden room, the same one for every sound. */
const ROOM = [1, 2].map((seed) => {
  let s = seed * 7919;
  const ir = new Float32Array(Math.round(R * 0.9));
  let low = 0;
  for (let i = 0; i < ir.length; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const t = i / R;
    const k = 0.55 * Math.exp(-t * 3.5) + 0.06;
    low += k * ((s / 0x3fffffff - 1) - low);
    ir[i] = t < 0.011 ? 0 : low * Math.exp(-t * 7.5);
  }
  const e = Math.sqrt(ir.reduce((a, v) => a + v * v, 0));
  return ir.map((v) => v / e);
});

function fft(re, im, back) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let l = 2; l <= n; l <<= 1) {
    const a = ((back ? 2 : -2) * Math.PI) / l;
    for (let k = 0; k < l / 2; k++) {
      const c = Math.cos(a * k);
      const s = Math.sin(a * k);
      for (let p = k; p < n; p += l) {
        const q = p + l / 2;
        const x = re[q] * c - im[q] * s;
        const y = re[q] * s + im[q] * c;
        re[q] = re[p] - x;
        im[q] = im[p] - y;
        re[p] += x;
        im[p] += y;
      }
    }
  }
}
const N = 1 << 18;
const heard = ROOM.map((ir) => {
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  re.set(ir);
  fft(re, im);
  return [re, im];
});
function reverb(d, [hr, hi]) {
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  re.set(d);
  fft(re, im);
  for (let i = 0; i < N; i++) [re[i], im[i]] = [re[i] * hr[i] - im[i] * hi[i], re[i] * hi[i] + im[i] * hr[i]];
  fft(re, im, true);
  return re.subarray(0, d.length).map((v) => v / N);
}

// ── Finishing ─────────────────────────────────────────────────────────

/** Takes out the rumble a phone can't play, which would only eat the loudness. */
function highpass(d, hz) {
  const k = Math.exp((-2 * Math.PI * hz) / R);
  let x = 0;
  let y = 0;
  return d.map((v) => {
    y = k * (y + v - x);
    x = v;
    return y;
  });
}

/** The loudest tenth of a second, the way an ear on a phone speaker hears it. */
function loudness(l, r) {
  const [a, b] = [highpass(highpass(l, 350), 350), highpass(highpass(r, 350), 350)];
  const w = Math.round(R * 0.1);
  let sum = 0;
  let best = 1e-12;
  for (let i = 0; i < a.length; i++) {
    sum += a[i] ** 2 + b[i] ** 2;
    if (i >= w) sum -= a[i - w] ** 2 + b[i - w] ** 2;
    best = Math.max(best, sum);
  }
  return 10 * Math.log10(best / (2 * w));
}

const CEILING = 10 ** (-1.2 / 20);
/** Rounds the peaks off gently instead of clipping them. */
const soft = (v) => {
  const a = Math.abs(v);
  const knee = 0.6;
  return a < knee ? v : Math.sign(v) * (knee + (CEILING - knee) * Math.tanh((a - knee) / (CEILING - knee)));
};

function finish(l, r, loud) {
  [l, r] = [highpass(l, 45), highpass(r, 45)];
  for (let pass = 0; pass < 3; pass++) {
    const gain = 10 ** ((loud - loudness(l, r)) / 20);
    l = l.map((v) => soft(v * gain));
    r = r.map((v) => soft(v * gain));
  }
  const floor = peakOf(l, r) * 0.0025;
  let end = l.length - 1;
  while (end > 0 && Math.abs(l[end]) < floor && Math.abs(r[end]) < floor) end--;
  end = Math.min(l.length, end + 400);
  const tail = Math.min(end, 1800);
  [l, r] = [l.slice(0, end), r.slice(0, end)];
  for (let i = 0; i < tail; i++) {
    l[end - 1 - i] *= i / tail;
    r[end - 1 - i] *= i / tail;
  }
  return [l, r];
}

function score(name, take) {
  const { play, loud, room = 0 } = SOUNDS[name];
  const m = new Mix();
  play(m, take);
  let { l, r } = m;
  if (room > 0) {
    const [a, b] = [reverb(l, heard[0]), reverb(r, heard[1])];
    l = l.map((v, i) => v + a[i] * room);
    r = r.map((v, i) => v + b[i] * room);
  }
  return finish(l, r, loud);
}

function sting(name, n) {
  const d = decode(path.join(raw, `sting-${name}-${n}.mp3`), 2);
  const from = Math.max(0, Math.floor(d.findIndex((v) => Math.abs(v) > peakOf(d) * 0.02) / 2) - 60);
  const l = new Float32Array(d.length / 2 - from);
  const r = new Float32Array(l.length);
  for (let i = 0; i < l.length; i++) [l[i], r[i]] = [d[(i + from) * 2], d[(i + from) * 2 + 1]];
  return finish(l, r, SOUNDS[name].loud);
}

/** Small sounds are plain samples, so they play the instant they're touched. */
function save(file, [l, r], wide) {
  const both = new Float32Array(l.length * 2);
  for (let i = 0; i < l.length; i++) {
    both[i * 2] = l[i];
    both[i * 2 + 1] = r[i];
  }
  // No AAC: the app's sound engine would need a whole FFmpeg inside it to read that.
  const codec = wide ? ['-c:a', 'libmp3lame', '-b:a', '160k'] : ['-ac', '1', '-c:a', 'pcm_s16le'];
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(R), '-ac', '2', '-i', '-', ...codec, file], { input: Buffer.from(both.buffer) });
}

// ── Music ─────────────────────────────────────────────────────────────

/**
 * Finds the place near the end that sounds most like the beginning, to the
 * beat, and fades from one into the other, so the loop has no join.
 */
function loop(name, n) {
  const src = path.join(raw, `${name}-${n}.mp3`);
  const d = decode(src);
  const H = 441;
  const shape = [];
  for (let i = 0; i + H < d.length; i += H) {
    let s = 0;
    for (let k = i + 1; k < i + H; k++) s += (d[k] - d[k - 1]) ** 2;
    shape.push(Math.log(1e-6 + s));
  }
  const x = 200; // two seconds of fading
  const a0 = 50;
  let best = -2;
  let at = 0;
  const like = (i) => {
    let [sa, sb, aa, bb, ab] = [0, 0, 0, 0, 0];
    const w = x + 200;
    for (let k = 0; k < w; k++) {
      const p = shape[a0 + k];
      const q = shape[i + k];
      sa += p;
      sb += q;
      aa += p * p;
      bb += q * q;
      ab += p * q;
    }
    return (ab - (sa * sb) / w) / Math.sqrt((aa - sa ** 2 / w) * (bb - sb ** 2 / w));
  };
  for (let i = Math.floor(shape.length * 0.6); i + x + 260 < shape.length; i++) {
    const v = like(i);
    if (v > best) [best, at] = [v, i];
  }
  const [from, to, fade] = [(a0 * H) / R, (at * H) / R, (x * H) / R];
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-i', src, '-filter_complex',
    `[0]atrim=${from + fade}:${to + fade},asetpts=PTS-STARTPTS[a];[0]atrim=${from}:${from + fade},asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=${fade}:c1=qsin:c2=qsin,loudnorm=I=${MUSIC[name].level}:TP=-2:LRA=9,aresample=${R}`,
    '-ac', '2', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', path.join(listen, `${name}-B${n}.m4a`),
  ]);
  console.log(`${name} ${n}: loops after ${(to - from).toFixed(1)} s, match ${best.toFixed(2)}`);
}

/**
 * A song's layers, each long enough to run past the loop's end into its own
 * beginning, so the app can loop between two points inside it with no join.
 */
const LEAD_IN = 0.1;
function song(name) {
  const s = SONGS[name];
  const step = 60 / s.bpm / 4;
  const secs = step * 16 * s.chords.length;
  const L = Math.round(secs * R);
  const parts = Object.entries(LAYERS).map(([layer, write]) => {
    const m = new Mix(secs + 4);
    s.chords.forEach((_, bar) => write(m, s, bar, (i) => (bar * 16 + i + (i % 2 ? s.swing : 0)) * step, step));
    // Whatever rings on past the end belongs at the start.
    const wrap = (d) => {
      const o = d.slice(0, L);
      for (let i = L; i < d.length; i++) o[i - L] += d[i];
      return highpass(o, 45);
    };
    return [layer, wrap(m.l), wrap(m.r)];
  });
  const all = [0, 1].map((side) => parts.reduce((sum, p) => sum.map((v, i) => v + p[side + 1][i]), new Float32Array(L)));
  const gain = 10 ** ((-15 - loudness(...all)) / 20);
  for (const [layer, l, r] of parts) {
    const long = (d) => Float32Array.from({ length: L + Math.round(R * 0.4) }, (_, i) => soft(d[(i - Math.round(LEAD_IN * R) + L) % L] * gain));
    const [a, b] = [long(l), long(r)];
    const mono = a.map((v, i) => (v + b[i]) / 2);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', path.join(out, `song-${name}-${layer}.mp3`)], { input: Buffer.from(mono.buffer), maxBuffer: 1 << 28 });
  }
  return secs;
}

// ── All of it ─────────────────────────────────────────────────────────

const picked = fs.existsSync(pickedPath) ? JSON.parse(fs.readFileSync(pickedPath, 'utf8')) : {};
let names = process.argv.slice(2);
if (names[0] === 'use') {
  names = names.slice(1).map((p) => {
    const [name, version] = p.split('=');
    if (!SOUNDS[name] && !MUSIC[name]) throw new Error(`Nothing called ${name}`);
    picked[name] = version;
    return name;
  });
  fs.writeFileSync(pickedPath, `${JSON.stringify(picked, null, 2)}\n`);
}
fs.mkdirSync(listen, { recursive: true });
fs.mkdirSync(out, { recursive: true });
const wants = (name) => names.length === 0 || names.includes(name);

const ext = (s) => (s.wide ? 'mp3' : 'wav');
for (const [name, s] of Object.entries(SOUNDS)) {
  if (!wants(name)) continue;
  for (let take = 0; take < (s.takes ?? 1); take++) save(path.join(out, `${name}${s.takes ? `-${take + 1}` : ''}.${ext(s)}`), score(name, take), s.wide);
  const n = /^B(\d)$/.exec(picked[name] ?? '')?.[1];
  if (STINGS[name] && n) save(path.join(out, `${name}.${ext(s)}`), sting(name, n), s.wide);
}
for (const name of Object.keys(SONGS)) if (wants(name)) song(name);
for (const name of Object.keys(MUSIC)) {
  if (!wants(name) || !fs.existsSync(path.join(raw, `${name}-1.mp3`))) continue;
  for (let n = 1; n <= 2; n++) if (fs.existsSync(path.join(raw, `${name}-${n}.mp3`))) loop(name, n);
  fs.copyFileSync(path.join(listen, `${name}-${picked[name] ?? 'B1'}.m4a`), path.join(out, `${name}.m4a`));
}

const file = (f) => `require('~assets/sounds/${f}')`;
const lines = Object.entries(SOUNDS).map(([name, s]) => `  ${name}: [${Array.from({ length: s.takes ?? 1 }, (_, i) => file(`${name}${s.takes ? `-${i + 1}` : ''}.${ext(s)}`)).join(', ')}],`);
const songs = Object.entries(SONGS).map(([name, s]) => `  ${name}: {\n    secs: ${(60 / s.bpm / 4) * 16 * s.chords.length},\n    layers: {\n${Object.keys(LAYERS).map((l) => `      ${l}: ${file(`song-${name}-${l}.mp3`)},`).join('\n')}\n    },\n  },`);
fs.writeFileSync(
  path.join(root, 'src/lib/soundFiles.ts'),
  `/** Written by scripts/mix-sounds.mjs. Change the scores, not this. */
/* eslint-disable @typescript-eslint/no-require-imports */

/** Every sound, with all its takes. */
export const SOUND_FILES = {
${lines.join('\n')}
} satisfies Record<string, number[]>;

/** A lesson's songs: layers that start together, looping from LEAD_IN for \`secs\`. */
export const LEAD_IN = ${LEAD_IN};
export const SONG_FILES = {
${songs.join('\n')}
};
`,
);
console.log('Mixed');
