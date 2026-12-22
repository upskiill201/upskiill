/**
 * The pot: bonus XP that grows while the right answers keep coming and spills
 * on a miss. The player reports what happened, one letter per answer, and the
 * server works the pot out for itself, so it always pays what the phone shows.
 *
 * mobile/src/lib/pot.ts is the same maths. Keep them in step: a test in
 * mobile compares the two.
 *
 *   r  right first time            w  a miss
 *   s  skipped                     B  bank it: what's in the pot is safe
 *   L  let it ride: the next right answer pays extra, a miss spills it all
 *   D  this question pays double   C  comeback: get this right and the last spill returns
 */

/** Told to the app, which only shows a pot to a server that pays one. */
export const POT_VERSION = 1;
/** The most a lesson's pot can ever pay. */
export const POT_MAX = 25;

const MAX_LETTERS = 80;
const MOST = { L: 3, D: 1, C: 1 };

/** What the nth right answer in a row puts in. */
export const potStep = (run: number): number => (run >= 10 ? 3 : run >= 5 ? 2 : 1);
/** What letting it ride adds when it comes off. */
export const rideBonus = (run: number): number => (run >= 10 ? 5 : 3);

export function potFromTrace(trace: unknown, rightFirstTime: number): number {
  if (typeof trace !== 'string' || trace.length > MAX_LETTERS) return 0;
  const used = { L: 0, D: 0, C: 0 };
  let [banked, loose, run, spilled, right] = [0, 0, 0, 0, 0];
  let [riding, double, comeback] = [false, false, false];
  for (const c of trace) {
    if (c === 'L' || c === 'D' || c === 'C') {
      used[c] += 1;
      if (used[c] > MOST[c]) return 0;
      if (c === 'L') riding = true;
      else if (c === 'D') double = true;
      else comeback = true;
    } else if (c === 'B') {
      banked += loose;
      loose = 0;
    } else if (c === 'r') {
      right += 1;
      // More right answers than the lesson says there were: not a real trace.
      if (right > rightFirstTime) return 0;
      run += 1;
      loose += potStep(run) * (double ? 2 : 1) + (riding ? rideBonus(run - 1) : 0) + (comeback ? spilled : 0);
      loose = Math.min(loose, POT_MAX - banked);
      riding = double = comeback = false;
    } else if (c === 'w') {
      spilled = riding ? loose : Math.ceil(loose / 2);
      loose -= spilled;
      run = 0;
      riding = double = comeback = false;
    } else if (c === 's') {
      run = 0;
      riding = double = comeback = false;
    } else return 0;
  }
  return banked + loose;
}
