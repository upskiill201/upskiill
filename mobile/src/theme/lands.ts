/** Each land's palette, mixed from the tokens as JourneyMap.module.css does, with richer ground for a full-screen map. */
import type { LandId } from '@/lib/path/journey';
import { color as t, mix, tint } from './tokens';

const shared = {
  ink: t.ink,
  white: t.white,
  trunk: mix(t.amber, 42, t.ink),
  trunkLight: mix(t.amber, 60, t.ink),
  rock: tint(t.textMuted, 70),
  rockLight: tint(t.textMuted, 35),
  rockDeep: tint(t.textMuted, 70),
  dirt: tint(t.amber, 34),
  dirtEdge: mix(t.amber, 83, t.ink),
  dirtLine: tint(t.amber, 14),
  water: tint(t.brand, 52),
  waterDeep: tint(t.brand, 74),
  waterLight: tint(t.brand, 18),
  wood: mix(t.amber, 65, t.ink),
  woodLight: tint(t.amber, 88),
  roof: t.red,
  red: t.red,
  yellow: t.amber,
  purple: t.purple,
  orange: mix(t.amber, 60, t.red),
  dry: mix(t.amber, 76, t.ink),
  ice: tint(t.brand, 28),
  iceDeep: tint(t.brand, 45),
  lava: mix(t.red, 70, t.amber),
  lavaHot: tint(t.amber, 75),
};

export type LandPalette = typeof shared & {
  ground: string;
  patch: string;
  leaf: string;
  leafDark: string;
  leafLight: string;
  stone: string;
  stoneLight: string;
};

const green = t.green;
export const LAND: Record<LandId, LandPalette> = {
  meadow: { ...shared, ground: tint(green, 42), patch: tint(green, 56), leaf: mix(green, 94, t.ink), leafDark: mix(green, 66, t.ink), leafLight: tint(green, 55), stone: mix(green, 55, t.textMuted), stoneLight: tint(t.textMuted, 35) },
  forest: { ...shared, ground: tint(green, 62), patch: tint(green, 76), leaf: mix(green, 80, t.ink), leafDark: mix(green, 52, t.ink), leafLight: tint(green, 94), stone: mix(green, 57, t.textMuted), stoneLight: tint(t.textMuted, 35) },
  canyon: {
    ...shared,
    ground: tint(t.amber, 46),
    patch: tint(t.amber, 60),
    leaf: mix(green, 82, t.ink),
    leafDark: mix(green, 45, t.ink),
    leafLight: tint(green, 55),
    rock: mix(t.red, 52, t.amber),
    rockLight: tint(t.amber, 62),
    rockDeep: mix(t.red, 60, t.ink),
    stone: mix(t.amber, 75, t.ink),
    stoneLight: tint(t.amber, 62),
  },
  snow: {
    ...shared,
    ground: tint(t.brand, 20),
    patch: tint(t.brand, 32),
    leaf: mix(green, 59, t.ink),
    leafDark: mix(green, 34, t.ink),
    leafLight: tint(green, 48),
    rock: mix(t.brand, 22, t.textMuted),
    rockLight: tint(t.brand, 10),
    stone: mix(t.brand, 50, t.textMuted),
    stoneLight: tint(t.brand, 10),
  },
  summit: {
    ...shared,
    ground: mix(t.ink, 72, t.purple),
    patch: mix(t.ink, 58, t.purple),
    leaf: mix(green, 40, t.ink),
    leafDark: mix(green, 30, t.ink),
    leafLight: mix(green, 50, t.ink),
    rock: tint(t.ink, 82),
    rockLight: tint(t.ink, 62),
    stone: tint(t.ink, 45),
    stoneLight: tint(t.ink, 62),
  },
};
