/**
 * The pot: bonus XP that grows while the right answers keep coming and spills
 * on a miss. A lesson keeps a trace, one letter per answer, and the pot is
 * worked out from it. The server does the same sum from the same trace
 * (backend/src/course/lesson-pot.util.ts), so what's shown is what's paid.
 *
 *   r  right first time     w  a miss       s  skipped
 *   B  bank it              L  let it ride
 *   D  double question      C  comeback
 */
export const POT_VERSION = 1;
export const POT_MAX = 25;

export const potStep = (run: number): number => (run >= 10 ? 3 : run >= 5 ? 2 : 1);
export const rideBonus = (run: number): number => (run >= 10 ? 5 : 3);

export interface Pot {
  /** Safe whatever happens. */
  banked: number;
  /** Theirs if they keep going: a miss spills some of it. */
  loose: number;
  /** Right first time, in a row. */
  run: number;
  /** What the last miss spilled. */
  spilled: number;
  riding: boolean;
  double: boolean;
  comeback: boolean;
}
export const EMPTY_POT: Pot = { banked: 0, loose: 0, run: 0, spilled: 0, riding: false, double: false, comeback: false };
export const total = (p: Pot) => p.banked + p.loose;

function next(p: Pot, letter: string): Pot {
  const over = { riding: false, double: false, comeback: false };
  switch (letter) {
    case 'L':
      return { ...p, riding: true };
    case 'D':
      return { ...p, double: true };
    case 'C':
      return { ...p, comeback: true };
    case 'B':
      return { ...p, banked: p.banked + p.loose, loose: 0 };
    case 'r': {
      const run = p.run + 1;
      const more = potStep(run) * (p.double ? 2 : 1) + (p.riding ? rideBonus(p.run) : 0) + (p.comeback ? p.spilled : 0);
      return { ...p, ...over, run, loose: Math.min(p.loose + more, POT_MAX - p.banked) };
    }
    case 'w': {
      const spilled = p.riding ? p.loose : Math.ceil(p.loose / 2);
      return { ...p, ...over, run: 0, spilled, loose: p.loose - spilled };
    }
    default:
      return { ...p, ...over, run: 0 };
  }
}
export const potOf = (trace: string): Pot => [...trace].reduce(next, EMPTY_POT);

/** Bank it or let it ride: asked at five and ten in a row, and before the last question. */
export function offerDue(trace: string, questionsLeft: number, allIn: boolean): boolean {
  const p = potOf(trace);
  if (questionsLeft < 1 || p.loose < 2 || total(p) >= POT_MAX || !trace.endsWith('r')) return false;
  // The server counts three rides at most.
  if ([...trace].filter((c) => c === 'L').length >= 3) return false;
  return p.run === 5 || p.run === 10 || (allIn && questionsLeft === 1);
}
