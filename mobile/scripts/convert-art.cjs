// Turns the website's illustrations (frontend/components/art/Art.tsx) into
// native SVG, so the app and the site share one set. Run: node scripts/convert-art.cjs
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../frontend/components/art/Art.tsx'), 'utf8');
const TAGS = { svg: 'Svg', g: 'G', path: 'Path', rect: 'Rect', circle: 'Circle', ellipse: 'Ellipse' };

let body = src.slice(src.indexOf('const Ground ='), src.indexOf('export function Art('));
body = body.replace(/<(\/?)(g|path|rect|circle|ellipse)\b/g, (_, s, t) => `<${s}${TAGS[t]}`);
body = body.replace(/className=\{(f|s)\(([^{}]*?(?:\[[^\]]*\][^{}]*?)*)\)\}/g, (_, fn, arg) => `{...${fn}(${arg})}`);
const topic = src.slice(src.indexOf('/** The drawing for a learning topic'));
body = body.replace('export type ArtName =', 'type DrawingName =');
if (/className|css\./.test(body)) throw new Error('unconverted: ' + body.match(/.*(className|css\.).*/)[0]);

fs.writeFileSync(
  path.join(__dirname, '../src/components/Art.tsx'),
  `/**
 * Teyro's illustrations in native SVG. Generated from the website's
 * frontend/components/art/Art.tsx by scripts/convert-art.cjs: edit there.
 */
import { memo, type ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ART } from '~/theme/art';
import { PRIZES, type PrizeName } from './prize';

type Ink = keyof typeof ART;
const f = (k: string) => ({ fill: ART[(k === 'hi' ? 'w' : k) as Ink], opacity: k === 'hi' ? 0.55 : undefined });
const s = (k: string) => ({ stroke: ART[k as Ink], fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }) as const;

${body}
/** The site's drawings, and the app's own 3D prizes, which win where both exist. */
export type ArtName = DrawingName | PrizeName;

export const Art = memo(function Art({ name, size = 56 }: { name: ArtName; size?: number }) {
  if (name in PRIZES) return PRIZES[name as PrizeName](size);
  return (
    <Svg viewBox="0 0 64 64" width={size} height={size} accessible={false}>
      {DRAWINGS[name as DrawingName]}
    </Svg>
  );
});

${topic}`,
);
