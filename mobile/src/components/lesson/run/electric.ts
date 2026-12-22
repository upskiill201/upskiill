/** How lightning is drawn: a crooked line, and that line with some body to it. */
import { seeded } from '@/lib/path/journey';

export type Point = readonly [number, number];

/** From one place to another, never straight. */
export function crooked(seed: number, from: Point, to: Point, steps: number, wander: number): Point[] {
  const r = seeded(seed);
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const long = Math.hypot(dx, dy) || 1;
  return Array.from({ length: steps + 1 }, (_, i) => {
    if (i === 0) return from;
    if (i === steps) return to;
    const p = (i + (r() - 0.5) * 0.5) / steps;
    const off = (i % 2 ? 1 : -1) * (0.45 + r() * 0.55) * wander;
    return [from[0] + dx * p - (dy / long) * off, from[1] + dy * p + (dx / long) * off] as const;
  });
}

const f = (n: number) => n.toFixed(1);
export const line = (points: readonly Point[]) => `M${points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;

/** Cut from paper: wide where it starts, thinner as it falls, with sharp corners. */
export function blade(points: readonly Point[], from: number, to: number): string {
  const side = (s: 1 | -1) =>
    points.map(([x, y], i) => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const w = (from + (to - from) * (i / (points.length - 1))) / 2;
      return [x - ((b[1] - a[1]) / long) * w * s, y + ((b[0] - a[0]) / long) * w * s] as const;
    });
  return `${line([...side(1), ...side(-1).reverse()])}Z`;
}

/** The great one: a pillar with torn edges. */
export function pillar(seed: number, x: number, top: number, bottom: number, wide: number): string {
  const r = seeded(seed);
  const rows = 7;
  const edge = (s: 1 | -1) =>
    Array.from({ length: rows }, (_, i) => {
      const y = top + ((bottom - top) * i) / rows;
      const w = (wide / 2) * (1.18 - (i / rows) * 0.36);
      return [
        [x + s * w * (0.8 + r() * 0.12), y],
        [x + s * w * (1.02 + r() * 0.2), y + ((bottom - top) / rows) * (0.82 + r() * 0.14)],
      ] as const;
    }).flat();
  return `${line([...edge(1), [x + wide * 0.3, bottom], [x - wide * 0.3, bottom], ...edge(-1).reverse()])}Z`;
}
