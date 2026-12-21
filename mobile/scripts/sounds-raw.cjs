/**
 * What ElevenLabs is asked for: single notes and single noises. They are the
 * instruments; scripts/sounds.cjs plays Teyro's tunes on them, so every sound
 * is in tune with the others and with the music.
 *
 *   note  one held pitch (which pitch doesn't matter, it's measured)
 *   hit   one noise
 *   long  a noise with a shape of its own
 *   use   the take that's played; at, cents: its measured pitch; skip: seconds left off its start
 */
const DRY = 'Clean dry close studio recording, high quality game audio, no voice, no music, no background noise.';

const RAW = {
  // Instruments
  marimba: { use: 1, at: 'C5', cents: 11, note: true, secs: 1.2, prompt: 'One single marimba note, middle C, soft rubber mallet, warm and round.' },
  glock: { use: 1, at: 'C7', cents: 8, note: true, secs: 1.5, prompt: 'One single glockenspiel note, high C, bright, pure and sweet.' },
  kalimba: { use: 1, at: 'C5', cents: 6, note: true, secs: 1.2, prompt: 'One single kalimba note, C5, plucked, rounded and cute.' },
  celesta: { use: 4, at: 'C5', cents: -1, note: true, secs: 1.5, prompt: 'One single celesta note, C5, sweet and magical.' },
  bass: { use: 4, at: 'C2', note: true, secs: 1.2, prompt: 'One single round bouncy synth bass note, low C2, short and punchy.' },
  brass: { use: 3, at: 'C5', cents: 2, skip: 0.12, note: true, secs: 1.5, prompt: 'One single short cheerful brass section note, unison C4, bright and tight.' },
  choir: { use: 2, at: 'C5', cents: -11, skip: 0.1, note: true, secs: 2, prompt: 'One single held choir "ahh" note, unison C4, bright, happy, smooth.' },
  strings: { use: 1, at: 'C4', skip: 0.3, note: true, secs: 2, prompt: 'One single held warm string section note, unison C4, gentle attack, smooth and steady.' },
  whistle: { use: 4, at: 'C6', cents: 40, skip: 0.12, note: true, secs: 1, prompt: 'One single short cute ocarina note, C5, pure and friendly.' },

  // Drums
  clap: { use: 2, hit: true, secs: 0.5, prompt: 'One single tight bright hand clap of a small happy group.' },
  snap: { use: 4, hit: true, secs: 0.5, prompt: 'One single crisp finger snap.' },
  crash: { use: 2, long: true, secs: 2.5, prompt: 'One single bright soft crash cymbal hit, shimmering away.' },
  timpani: { use: 3, hit: true, secs: 1.5, prompt: 'One single deep warm timpani drum hit.' },

  // Touches
  pop: { use: 3, hit: true, secs: 0.5, prompt: 'One tiny round bubble pop, cute, mouth pop, very short.' },
  tick: { use: 2, hit: true, secs: 0.5, prompt: 'One tiny crisp wooden tick, very short.' },
  thock: { use: 3, hit: true, secs: 0.5, prompt: 'One soft deep satisfying button press thock, very short.' },
  flick: { use: 2, hit: true, secs: 0.5, prompt: 'One quick light playing card flick, very short.' },
  click: { use: 1, hit: true, secs: 0.5, prompt: 'One small satisfying plastic toy switch click, very short.' },
  swishUp: { use: 3, long: true, secs: 0.5, prompt: 'One short soft airy swish, rising.' },
  swishDown: { use: 3, long: true, secs: 0.5, prompt: 'One short soft airy swish, falling.' },

  // Textures
  whoosh: { use: 2, long: true, secs: 1, prompt: 'One fast cartoon whoosh building up and up, rising in pitch, ending suddenly.' },
  riser: { use: 2, long: true, secs: 1.5, prompt: 'A magical energy charge rising steadily in pitch, sparkling, building suspense, ending suddenly.' },
  sparkle: { use: 4, long: true, secs: 1.5, prompt: 'A light shower of tiny magical sparkles, twinkling bells, fading away.' },
  shimmer: { use: 3, long: true, secs: 2.5, prompt: 'A long soft golden magical shimmer, mark tree chimes sweeping upward, fading away.' },
  confetti: { use: 3, long: true, secs: 1.2, prompt: 'One party popper pop with paper confetti fluttering down.' },
  fire: { use: 2, long: true, secs: 1.5, prompt: 'A small fire catching: one soft warm whoomph of flame igniting, then a gentle crackle.' },
  ice: { use: 3, long: true, secs: 1, prompt: 'Something freezing quickly: crisp cute ice crackle and frosty shimmer.' },
  sizzle: { use: 4, long: true, secs: 1.2, prompt: 'A small flame going out: one short soft puff and a gentle fizzle.' },

  // Things
  coin: { use: 3, hit: true, secs: 0.8, prompt: 'One shiny gold coin ding, classic happy video game pickup, short.' },
  coins: { use: 2, long: true, secs: 2, prompt: 'A generous shower of gold coins pouring and clinking, sparkling, cheerful.' },
  knock: { use: 2, hit: true, secs: 0.5, prompt: 'One knock on a small hollow wooden treasure chest with a faint jingle of coins inside.' },
  rattle: { use: 3, long: true, secs: 0.7, prompt: 'A small wooden treasure chest shaking and rattling hard, coins jingling inside.' },
  lid: { use: 3, long: true, secs: 1, prompt: 'A wooden treasure chest lid bursting open with a big springy pop.' },
  lock: { use: 3, hit: true, secs: 0.5, prompt: 'One small metal padlock jiggle, cute and short.' },
  boing: { use: 2, hit: true, secs: 0.7, prompt: 'One short soft cute cartoon spring boing.' },
  thump: { use: 3, hit: true, secs: 0.5, prompt: 'One small soft thump, a toy landing on grass.' },
  glass: { use: 2, hit: true, secs: 0.6, prompt: 'One small cute glass bubble cracking and popping, soft and short.' },
  zap: { use: 4, hit: true, secs: 0.6, prompt: 'One short playful cartoon electric power-up zap, bright.' },
  register: { use: 3, hit: true, secs: 0.9, prompt: 'One cute toy cash register cha-ching, bright and short.' },
  paper: { use: 4, long: true, secs: 0.6, prompt: 'A paper plane whooshing away quickly, light and airy.' },
};

module.exports = { RAW, DRY };
