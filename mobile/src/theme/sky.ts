/** The sky and land of Tey's world at each time of day. */
import { LAND, type LandPalette } from './lands';
import { color as t, mix, tint } from './tokens';

export type SkyTime = 'morning' | 'day' | 'evening' | 'night';

export const SKY: Record<SkyTime, [string, string, string]> = {
  morning: [tint(t.brand, 52), tint(t.violet, 34), tint(t.amber, 40)],
  day: [tint(t.brand, 86), tint(t.brand, 48), tint(t.brand, 12)],
  evening: [mix(t.indigo, 62, t.ink), mix(t.red, 48, t.violet), tint(t.amber, 72)],
  night: [t.ink, mix(t.brandDeep, 34, t.ink), mix(t.indigo, 58, t.ink)],
};

/** Skies dark enough to need white words on them. */
export const isDark = (s: SkyTime) => s === 'evening' || s === 'night';

/** Where the sun (or moon) stands, as fractions of the screen. */
export const SUN: Record<SkyTime, { x: number; y: number }> = {
  morning: { x: 0.76, y: 0.3 },
  day: { x: 0.82, y: 0.13 },
  evening: { x: 0.62, y: 0.36 },
  night: { x: 0.8, y: 0.16 },
};

const dim = (p: LandPalette, pct: number, by: string) => Object.fromEntries(Object.entries(p).map(([k, c]) => [k, mix(c, pct, by)])) as LandPalette;

const dayLand = LAND.meadow;
const g = t.green;
const base = {
  far: tint(t.brand, 34),
  farShade: tint(t.brand, 46),
  snow: t.white,
  mid: tint(g, 58),
  midShade: tint(g, 70),
  near: tint(g, 82),
  nearShade: mix(g, 88, t.ink),
  road: tint(t.amber, 34),
  roadEdge: tint(t.amber, 66),
};
export type Ground = typeof base;
const dimGround = (pct: number, by: string) => Object.fromEntries(Object.entries(base).map(([k, c]) => [k, mix(c, pct, by)])) as Ground;

const dusk = mix(t.indigo, 60, t.ink);
export const WORLD: Record<'light' | 'dark', { ground: Ground; props: LandPalette }> = {
  light: { ground: base, props: dayLand },
  dark: { ground: dimGround(46, dusk), props: dim(dayLand, 52, dusk) },
};

/** The sky outside right now. */
export function skyNow(hour = new Date().getHours()): SkyTime {
  if (hour >= 5 && hour < 10) return 'morning';
  if (hour >= 10 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}
