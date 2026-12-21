/**
 * Buys the raw notes, noises and music from ElevenLabs into .preview/sounds/raw.
 *
 *   node scripts/buy-sounds.mjs              four takes of each raw sound
 *   node scripts/buy-sounds.mjs glock pop    only these
 *   node scripts/buy-sounds.mjs --music      the music loops, two takes each
 *   node scripts/buy-sounds.mjs --stings     produced jingles, three takes each
 *
 * What's already on disk is never bought twice; delete a take to replace it.
 * The key is read from mobile/.env.local, else from ELEVENLABS_API_KEY, and is never
 * part of the app. Then run scripts/mix-sounds.mjs.
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { RAW, DRY } = require('./sounds-raw.cjs');
const { MUSIC, STINGS, STING_STYLE } = require('./sounds.cjs');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = path.join(root, '.preview/sounds/raw');

function key() {
  const file = path.join(root, '.env.local');
  const held = (fs.existsSync(file) && /^ELEVENLABS_API_KEY=(.+)$/m.exec(fs.readFileSync(file, 'utf8'))?.[1].trim().replace(/^["']|["']$/g, '')) || process.env.ELEVENLABS_API_KEY;
  if (!held) throw new Error('No key. Add ELEVENLABS_API_KEY=... to mobile/.env.local');
  return held;
}

async function ask(where, body) {
  const res = await fetch(`https://api.elevenlabs.io/v1${where}`, { method: 'POST', headers: { 'xi-api-key': key(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`ElevenLabs said ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return Buffer.from(await res.arrayBuffer());
}

const args = process.argv.slice(2);
const stings = args.includes('--stings');
const music = stings || args.includes('--music');
const names = args.filter((a) => !a.startsWith('--'));
const jobs = [];
for (const [name, s] of Object.entries(stings ? STINGS : music ? MUSIC : RAW)) {
  if (names.length > 0 && !names.includes(name)) continue;
  for (let n = 1; n <= (stings ? 3 : music ? 2 : 4); n++) {
    const file = path.join(raw, `${stings ? 'sting-' : ''}${name}-${n}.mp3`);
    if (fs.existsSync(file)) continue;
    jobs.push(async () => {
      const bytes = stings
        ? await ask('/sound-generation?output_format=mp3_44100_192', { text: `${s.prompt} ${STING_STYLE}`, duration_seconds: s.ms / 1000, prompt_influence: 0.5 })
        : music
        ? await ask('/music?output_format=mp3_44100_192', { prompt: s.prompt, music_length_ms: s.ms, force_instrumental: true })
        : await ask('/sound-generation?output_format=mp3_44100_192', { text: `${s.prompt} ${DRY}`, duration_seconds: s.secs, prompt_influence: 0.6 });
      fs.writeFileSync(file, bytes);
      console.log(path.basename(file));
    });
  }
}
fs.mkdirSync(raw, { recursive: true });
let failed = null;
await Promise.all(
  Array.from({ length: music && !stings ? 2 : 4 }, async () => {
    // One refusal means no credits or no permission, so the rest wait too.
    while (jobs.length > 0 && !failed) await jobs.shift()().catch((e) => (failed = e));
  }),
);
if (failed) {
  console.error(failed.message);
  process.exit(1);
}
