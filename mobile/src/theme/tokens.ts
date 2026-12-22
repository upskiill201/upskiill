/**
 * Teyro's design tokens for the app: the only file with raw colours. Values
 * are the website's shipped ones (app/globals.css, Lesson.module.css).
 */
import { Platform } from 'react-native';

export function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** CSS color-mix(in srgb, a pct%, b). */
export function mix(a: string, pct: number, b: string): string {
  const [x, y] = [channels(a), channels(b)];
  const out = x.map((v, i) => Math.round((v * pct + y[i] * (100 - pct)) / 100));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

const base = {
  ink: '#071233',
  inkSoft: '#47567A',
  brand: '#0172FD',
  brandDark: '#0060D9',
  brandDeep: '#0050B3',
  band: '#F1F6FF',
  white: '#FFFFFF',
  black: '#000000',
  section: '#F5F7FB',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  green: '#22C55E',
  purple: '#9333EA',
  violet: '#A78BFA',
  indigo: '#6352FF',
  amber: '#F59E0B',
  red: '#EF4444',
  correct: '#58CC02',
  correctDark: '#46A302',
  correctBg: '#D7FFB8',
  correctInk: '#3F8F00',
  wrong: '#FF4B4B',
  wrongDark: '#EA2B2B',
  wrongBg: '#FFDFE0',
  wrongInk: '#D92D2D',
  selectBg: '#E6F1FF',
  gold: '#FFC800',
  goldDark: '#E0A800',
};

export const color = { ...base, scrim: 'rgba(7, 18, 51, 0.45)', gloss: 'rgba(255, 255, 255, 0.3)', onColorSoft: 'rgba(255, 255, 255, 0.85)', chip: 'rgba(255, 255, 255, 0.2)' };

/** The darker lip under a 3D button, banner or node. */
export const shade = (c: string, pct = 78) => mix(c, pct, base.black);
/** Yellow goes olive in the dark: anything golden deepens to amber instead. */
export function deep(c: string, pct: number): string {
  const [r, g, b] = channels(c);
  return r > g && g > b * 2 ? shade(mix(base.amber, 72, base.red), Math.max(pct, 76)) : shade(c, pct);
}
/** What a colour fades to at the edges of a stage. */
export function dusk(c: string): string {
  const [r, g, b] = channels(c);
  return mix(c, 46, r > g && g > b * 2 ? mix(base.ink, 52, base.red) : base.ink);
}
export const tint = (c: string, pct: number) => mix(c, pct, base.white);
export const alpha = (c: string, a: number) => `rgba(${channels(c).join(', ')}, ${a})`;

/** The shared path rules name unit colours as CSS variables. */
const UNIT_COLOR: Record<string, string> = {
  'var(--success-green)': base.green,
  'var(--color-brand)': base.brand,
  'var(--brand-purple)': base.purple,
  'var(--warning)': base.amber,
  'var(--brand-indigo)': base.indigo,
};
export const unitColor = (cssVar: string) => UNIT_COLOR[cssVar] ?? base.brand;

/** January to December: each month's badge has its own colour. */
export const MONTH = ['#3D8BFF', '#FF5C8A', '#3FC46B', '#33B5E5', '#C565F0', '#FFB020', '#FF7A2F', '#1FA2C9', '#5B6CFF', '#E0822B', '#7D8FA8', '#E8B400'] as const;

/** Plus Jakarta Sans, loaded at launch. */
export const font = {
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  heavy: 'PlusJakartaSans_800ExtraBold',
  /** Baloo 2, the website's celebration face: headlines only. */
  display: 'Baloo2_800ExtraBold',
  mono: Platform.OS === 'android' ? 'monospace' : 'Menlo',
} as const;

export const space = { xs: 8, sm: 16, md: 24, lg: 32, xl: 48 } as const;
export const radius = { input: 14, card: 20, pill: 999 } as const;
