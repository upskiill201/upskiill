/** The illustration palette, mixed from the tokens as the website's art.module.css does. */
import { color as t, mix, tint } from './tokens';

const violet = t.violet;
const orange = mix(t.amber, 52, t.red);
const teal = mix(t.green, 50, t.brand);
const steel = t.inkSoft;

export const ART = {
  b: t.brand,
  bd: t.brandDeep,
  bl: tint(t.brand, 42),
  sky: tint(t.brand, 16),
  g: t.green,
  gd: mix(t.green, 68, t.black),
  gl: tint(t.green, 45),
  y: tint(t.amber, 82),
  yd: mix(t.amber, 80, t.black),
  yl: tint(t.amber, 38),
  o: orange,
  od: mix(orange, 72, t.black),
  r: t.red,
  rd: mix(t.red, 70, t.black),
  p: mix(t.red, 30, tint(violet, 60)),
  pd: mix(t.red, 55, violet),
  v: t.purple,
  vd: mix(t.purple, 68, t.black),
  vl: violet,
  t: teal,
  td: mix(teal, 70, t.black),
  k: t.ink,
  kl: mix(t.ink, 72, t.brand),
  st: tint(steel, 38),
  std: tint(steel, 80),
  stl: tint(steel, 16),
  w: t.white,
  c: t.section,
  n: mix(t.brandDeep, 55, t.ink),
  sh: 'rgba(7, 18, 51, 0.12)',
  nv: mix(t.brandDeep, 58, t.ink),
  nvd: mix(t.brandDeep, 30, t.ink),
  pp: tint(t.amber, 7),
} as const;
