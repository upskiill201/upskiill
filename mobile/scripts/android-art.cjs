/**
 * The pictures only Android needs, made from the same drawing as the app icon
 * ("The look", frontend/public/Tey Logo and icons; the icon itself is written
 * by frontend/scripts/gen-app-icons.mjs):
 *  - adaptive-icon: launchers crop it to a circle, squircle or square and may
 *    slide it about, so Tey sits in the safe middle on the brand blue.
 *  - themed-icon: his shape in one colour, for Android 13's themed icons.
 *  - notification: the same white shape, the only thing the status bar shows.
 *
 * Run: node scripts/android-art.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(require.resolve('sharp', { paths: [path.resolve(__dirname, '../../frontend')] }));

const art = path.resolve(__dirname, '../../frontend/public/Tey Logo and icons');
const out = path.resolve(__dirname, '../assets/android');
const SIZE = 1024;
/** Of the 108 an adaptive icon measures, the middle 66 is never cropped; 72 is what a launcher shows. */
const TILE = Math.round((SIZE * 70) / 108);
const clear = { r: 255, g: 255, b: 255, alpha: 0 };

const look = fs.readFileSync(path.join(art, 'tey-look.svg'));
const white = fs.readFileSync(path.join(art, 'tey-look-white.svg'));

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const tile = await sharp(look, { density: 144 }).resize(TILE, TILE).png().toBuffer();
  const pixel = await sharp(tile).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer();
  const blue = { r: pixel[0], g: pixel[1], b: pixel[2] };
  await sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: blue } }).composite([{ input: tile, gravity: 'centre' }]).png({ compressionLevel: 9 }).toFile(path.join(out, 'adaptive-icon.png'));
  const mono = await sharp(white).resize(Math.round(TILE * 0.88)).png().toBuffer();
  await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: clear } }).composite([{ input: mono, gravity: 'centre' }]).png({ compressionLevel: 9 }).toFile(path.join(out, 'themed-icon.png'));
  await sharp(white, { density: 144 }).resize(96, 96).png().toFile(path.join(out, 'notification.png'));
  console.log('Android pictures written to assets/android.');
})();
