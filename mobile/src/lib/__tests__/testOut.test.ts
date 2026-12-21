import type { JumpTest, PlacementTest } from '@/lib/path/testOut';
import { landing, missesAllowed, START, step, type Outcome, type Test } from '../testOut';

const ex = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `e${i}` })) as unknown as JumpTest['exercises'];
const placement = (sizes: number[]): PlacementTest => ({ mode: 'placement', units: sizes.map((n, i) => ({ sectionId: `s${i + 1}`, title: `C${i + 1}`, exercises: ex(n) })), passPerUnit: 2, finalSectionId: 'final' });
const jump = (n: number, passMark = 0.8): JumpTest => ({ mode: 'jump', targetSectionId: 't', targetTitle: 'T', covers: [{ sectionId: 's1', title: 'C1' }], passMark, exercises: ex(n) });

/** Plays answers until there's an outcome, and says how many were asked. */
function walk(test: Test, answers: boolean[]): { o: Outcome | null; asked: number } {
  let w = START;
  for (const a of answers) {
    const r = step(test, w, a);
    w = r.walk;
    if (r.outcome) return { o: r.outcome, asked: w.asked };
  }
  return { o: null, asked: w.asked };
}
const R = true;
const W = false;

describe('finding a level', () => {
  it('stops at the first chapter that is too hard, and starts there', () => {
    expect(walk(placement([3, 3, 3]), [R, R, W, W, R, W]).o).toMatchObject({ targetSectionId: 's2', correct: 3, total: 6, passed: true });
  });
  it('starts at the beginning when the first chapter is too hard', () => {
    expect(walk(placement([3, 3]), [W, W, R]).o).toMatchObject({ targetSectionId: null, total: 3 });
  });
  it('starts at the last chapter when nothing was too hard', () => {
    const t = placement([3, 3]);
    const { o } = walk(t, [R, R, R, R, R, W]);
    expect(o?.targetSectionId).toBe('final');
    expect(landing(t, o!)).toEqual({ number: 3, title: null });
  });
  it('passes over a chapter that has no questions', () => {
    expect(walk(placement([3, 0, 3]), [R, R, R, W, W, W]).o?.targetSectionId).toBe('s3');
  });
});

describe('jumping ahead', () => {
  it('counts how many can go wrong', () => {
    expect([missesAllowed(10, 0.8), missesAllowed(12, 0.8), missesAllowed(5, 0.8), missesAllowed(3, 0.8)]).toEqual([2, 2, 1, 0]);
  });
  it('passes at the mark', () => {
    expect(walk(jump(10), [W, W, R, R, R, R, R, R, R, R])).toEqual({ o: { targetSectionId: 't', correct: 8, total: 10, passed: true }, asked: 10 });
  });
  it('stops as soon as the mark is out of reach', () => {
    expect(walk(jump(10), [W, R, W, W, R])).toEqual({ o: { targetSectionId: 't', correct: 1, total: 4, passed: false }, asked: 4 });
  });
});
