import type { ProStatus } from '@/lib/pro/api';
import type { Me } from '~/shared/course-types';
import { gateFor } from '../pro';

const me = (proRequired: boolean) => ({ id: 'u', email: '', access: { proRequired, trialEnded: false } }) as Me;
const pro = (isPro: boolean, enabled = true) => ({ isPro, enabled }) as ProStatus;

describe('the Pro lock', () => {
  it('locks a learner without Pro and opens for one with it', () => {
    expect(gateFor(me(true), pro(false), false)).toBe('locked');
    expect(gateFor(me(true), pro(true), false)).toBe('open');
  });
  it('lets staff and creators through, and everyone when Pro is off', () => {
    expect(gateFor(me(false), pro(false), false)).toBe('open');
    expect(gateFor(me(true), pro(false, false), false)).toBe('open');
  });
  it('waits for an answer, but never locks because the server is down', () => {
    expect(gateFor(undefined, undefined, false)).toBe('checking');
    expect(gateFor(undefined, undefined, true)).toBe('open');
    expect(gateFor(me(true), pro(false), true)).toBe('locked');
  });
});
