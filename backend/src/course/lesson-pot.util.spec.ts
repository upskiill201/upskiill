import { POT_MAX, potFromTrace } from './lesson-pot.util';

const pot = (trace: string) => potFromTrace(trace, 40);

describe('potFromTrace', () => {
  it('pays more for each answer as the run grows', () => {
    expect(pot('r')).toBe(1);
    expect(pot('rrrr')).toBe(4);
    expect(pot('rrrrr')).toBe(6);
    expect(pot('rrrrrrrrrr')).toBe(17);
  });

  it('spills half on a miss, rounded against the learner, and starts the run again', () => {
    expect(pot('rrrrrw')).toBe(3);
    expect(pot('rrrrrwr')).toBe(4);
  });

  it('keeps what was banked', () => {
    expect(pot('rrrrrBw')).toBe(6);
    expect(pot('rrrrrBrw')).toBe(7);
  });

  it('pays extra for a ride that comes off, and loses everything loose when it does not', () => {
    expect(pot('rrrrrLr')).toBe(11);
    expect(pot('rrrrrLw')).toBe(0);
    expect(pot('rrrrrBrLw')).toBe(6);
  });

  it('doubles one question, and gives one spill back', () => {
    expect(pot('Drr')).toBe(3);
    expect(pot('rrrrrwCr')).toBe(7);
  });

  it('never pays more than the cap', () => {
    expect(pot('r'.repeat(40))).toBe(POT_MAX);
    expect(pot('r'.repeat(20) + 'B' + 'r'.repeat(20))).toBe(POT_MAX);
  });

  it('pays nothing for a trace that cannot be real', () => {
    expect(potFromTrace('rrrr', 3)).toBe(0);
    expect(pot('DrDr')).toBe(0);
    expect(pot('LrLrLrLr')).toBe(0);
    expect(pot('xyz')).toBe(0);
    expect(potFromTrace({ length: 3 }, 40)).toBe(0);
    expect(pot('r'.repeat(500))).toBe(0);
  });
});
