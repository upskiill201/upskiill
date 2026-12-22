/**
 * Builds every website icon from one drawing: "The look", Tey's side-eye
 * (founder, 2026-12-22), public/Tey Logo and icons/tey-look.svg.
 *
 *  - rounded tiles (transparent corners) for tabs, the manifest and TeyMark;
 *  - full-bleed squares for apple-touch and maskable icons, since iOS and
 *    Android round those themselves. His head keeps clear of the 80% circle's
 *    middle, and what a round mask trims is only headphone and antenna edge,
 *    so the maskable one is drawn a little smaller on the same blue.
 *
 * Run: node scripts/gen-app-icons.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync as write } from 'node:fs';

const SRC = 'public/Tey Logo and icons';
const svg = readFileSync(`${SRC}/tey-look.svg`);
const BLUE = '#0172FD'; // --color-brand, the tile's own colour

/** Big enough that small sizes shrink cleanly instead of being drawn at 16 px. */
const square = await sharp(svg, { density: 144 }).resize(2048, 2048).png().toBuffer();
const master = await sharp(square)
  .composite([{ input: Buffer.from('<svg width="2048" height="2048"><rect width="2048" height="2048" rx="460"/></svg>'), blend: 'dest-in' }])
  .png()
  .toBuffer();

const tile = (size) => sharp(master).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
const full = (size) => sharp(square).resize(size, size).flatten({ background: BLUE }).png({ compressionLevel: 9 }).toBuffer();

/** An .ico holding PNGs, which every browser that still asks for one reads. */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let at = head.length;
  images.forEach(([size, png], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size, e);
    head.writeUInt8(size, e + 1);
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(png.length, e + 8);
    head.writeUInt32LE(at, e + 12);
    at += png.length;
  });
  return Buffer.concat([head, ...images.map(([, png]) => png)]);
}

for (const n of [16, 32, 48, 96]) write(`${SRC}/favicon-${n}.png`, await tile(n));
for (const n of [48, 72, 96, 144, 192]) write(`${SRC}/android-${n}.png`, await tile(n));
for (const n of [60, 76, 120, 152, 180]) write(`${SRC}/ios-${n}.png`, await tile(n));
for (const n of [512, 1024]) write(`${SRC}/png-${n}.png`, await tile(n));
const favicon = ico([[16, await tile(16)], [32, await tile(32)], [48, await tile(48)]]);
write(`${SRC}/favicon.ico`, favicon);

write('public/favicon.ico', favicon);
write('public/favicon-32.png', await tile(32));
write('public/favicon-96.png', await tile(96));
write('public/favicon.png', await tile(96));
write('public/favicon.webp', await sharp(master).resize(96, 96).webp({ quality: 92 }).toBuffer());
// Two names each. The site uses tey-look-*: a new name, because the image
// optimiser and installed apps keep the old picture for an old one. icon-*
// stays for what still asks for it (public/sw.js, saved links).
for (const name of ['icon', 'tey-look']) {
  write(`public/Icons/${name}-192.png`, await tile(192));
  write(`public/Icons/${name}-512.png`, await tile(512));
}
write('public/Icons/icon-512.webp', await sharp(master).resize(512, 512).webp({ quality: 90 }).toBuffer());
write('public/apple-touch-icon.png', await full(180));

const small = await sharp(square).resize(430, 430).png().toBuffer();
const maskable = await sharp({ create: { width: 512, height: 512, channels: 3, background: BLUE } })
  .composite([{ input: small, gravity: 'centre' }])
  .png()
  .toBuffer();
write('public/Icons/icon-512-maskable.png', maskable);
write('public/Icons/tey-look-512-maskable.png', maskable);
write('public/Icons/icon-512-maskable.webp', await sharp(maskable).webp({ quality: 90 }).toBuffer());

// The phone app's own icon files come from the same drawing.
write('../mobile/assets/icon.png', await full(1024));
write('../mobile/assets/favicon.png', await tile(48));

console.log('App icons written.');

// ── iOS launch screens ──────────────────────────────────────────────────────
// iOS shows a blank white screen while an installed web app boots unless it
// gets an apple-touch-startup-image for that exact screen size. Each one is
// Tey's tile centred on the tile's own blue — the same picture Android builds
// from the manifest (background_color + icon), and what /launch then shows,
// so opening the app is one continuous blue moment.
// [css width, css height, pixel ratio] — portrait.
const IOS_SCREENS = [
  [440, 956, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3],
  [390, 844, 3], [360, 780, 3], [375, 812, 3], [414, 896, 3], [414, 896, 2],
  [414, 736, 3], [375, 667, 2], [320, 568, 2],
  [1024, 1366, 2], [834, 1194, 2], [820, 1180, 2], [810, 1080, 2], [768, 1024, 2],
];

const { mkdirSync, writeFileSync } = await import('node:fs');
const SPLASH_BLUE = { r: 0, g: 80, b: 179, alpha: 1 }; // --color-brand-deep #0050B3
mkdirSync('public/splash', { recursive: true });
const splashes = [];
for (const [cw, ch, dpr] of IOS_SCREENS) {
  const w = cw * dpr;
  const h = ch * dpr;
  const tile = Math.round(Math.min(w, h) * 0.34);
  const art = await sharp(master).resize(tile, tile).png().toBuffer();
  const file = `splash/ios-${w}x${h}.png`;
  await sharp({ create: { width: w, height: h, channels: 4, background: SPLASH_BLUE } })
    .composite([{ input: art, left: Math.round((w - tile) / 2), top: Math.round(h * 0.44 - tile / 2) }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(`public/${file}`);
  splashes.push({
    url: `/${file}`,
    media: `(device-width: ${cw}px) and (device-height: ${ch}px) and (-webkit-device-pixel-ratio: ${dpr}) and (orientation: portrait)`,
  });
}
// Read by app/layout.tsx (appleWebApp.startupImage).
writeFileSync('lib/pwa/iosSplash.json', JSON.stringify(splashes, null, 2) + '\n');
console.log(`${splashes.length} iOS launch screens written.`);
