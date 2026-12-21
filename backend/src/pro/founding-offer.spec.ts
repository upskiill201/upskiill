import { chargeAfterTrialMinor } from '../email/jobs/pro-billing-email.processor';
import { getOrCreateExitOffer } from './exit-offer';
import { getOrCreateFoundingOffer } from './founding-offer';
import { offerView } from './pro-paywall.service';
import { PRO_FOUNDING_OFFER } from './pro.config';

const HOUR = 3_600_000;

function prismaWith(existing: any = null, counts: { paid?: number; live?: number } = {}) {
  const created: any[] = [];
  const prisma: any = {
    proOffer: {
      findUnique: jest.fn().mockResolvedValue(existing),
      create: jest.fn(({ data }: any) => {
        const row = { id: 'o1', status: 'OFFERED', ...data };
        created.push(row);
        return Promise.resolve(row);
      }),
    },
    proSubscription: {
      count: jest.fn(({ where }: any) => Promise.resolve(where.hasPaid ? counts.paid ?? 0 : counts.live ?? 0)),
    },
    user: { findUnique: jest.fn().mockResolvedValue({ signupCountry: null }) },
  };
  return { prisma, created };
}

describe('founding offer', () => {
  const OLD = process.env.PRO_FOUNDING_ENDS_AT;
  beforeEach(() => (process.env.PRO_FOUNDING_ENDS_AT = '2027-01-01T00:00:00Z'));
  afterAll(() => (process.env.PRO_FOUNDING_ENDS_AT = OLD));

  it('gives a learner who never paid 24 hours from the first time they see it', async () => {
    const { prisma } = prismaWith();
    const now = new Date('2026-12-20T10:00:00Z');
    const { offer, created } = await getOrCreateFoundingOffer(prisma, 'u1', now);
    expect(created).toBe(true);
    expect(offer).toMatchObject({ kind: PRO_FOUNDING_OFFER.kind, percentOff: 30 });
    expect(offer!.expiresAt.getTime()).toBe(now.getTime() + 24 * HOUR);
  });

  it('ends a late window at the close, never after it', async () => {
    const { prisma } = prismaWith();
    const now = new Date('2026-12-31T20:00:00Z');
    const { offer } = await getOrCreateFoundingOffer(prisma, 'u1', now);
    expect(offer!.expiresAt.toISOString()).toBe('2027-01-01T00:00:00.000Z');
  });

  it('never restarts the clock: an ended window stays ended', async () => {
    const ended = { id: 'o1', status: 'OFFERED', expiresAt: new Date('2026-12-19T10:00:00Z') };
    const { prisma } = prismaWith(ended);
    const { offer, created } = await getOrCreateFoundingOffer(prisma, 'u1', new Date('2026-12-21T10:00:00Z'));
    expect(offer).toBeNull();
    expect(created).toBe(false);
    expect(prisma.proOffer.create).not.toHaveBeenCalled();
  });

  it('returns the same live window on a revisit', async () => {
    const live = { id: 'o1', status: 'OFFERED', expiresAt: new Date('2026-12-21T10:00:00Z') };
    const { prisma } = prismaWith(live);
    const { offer } = await getOrCreateFoundingOffer(prisma, 'u1', new Date('2026-12-21T09:00:00Z'));
    expect(offer).toBe(live);
  });

  it('is only for learners who never paid and are not on Pro', async () => {
    const now = new Date('2026-12-20T10:00:00Z');
    expect((await getOrCreateFoundingOffer(prismaWith(null, { paid: 1 }).prisma, 'u1', now)).offer).toBeNull();
    expect((await getOrCreateFoundingOffer(prismaWith(null, { live: 1 }).prisma, 'u1', now)).offer).toBeNull();
  });

  it('is never offered after the close', async () => {
    const { prisma } = prismaWith();
    const { offer } = await getOrCreateFoundingOffer(prisma, 'u1', new Date('2027-01-01T00:00:01Z'));
    expect(offer).toBeNull();
    expect(prisma.proOffer.create).not.toHaveBeenCalled();
  });

  it('can be switched off', async () => {
    process.env.PRO_FOUNDING_ENDS_AT = 'off';
    const { prisma } = prismaWith();
    expect((await getOrCreateFoundingOffer(prisma, 'u1', new Date('2026-12-20T10:00:00Z'))).offer).toBeNull();
  });

  it('shows both plans at 30% off, kept on renewal', () => {
    const v = offerView({
      id: 'o1',
      kind: PRO_FOUNDING_OFFER.kind,
      plan: 'YEARLY',
      percentOff: 30,
      expiresAt: new Date(),
    } as any);
    expect(v).toMatchObject({ kind: 'FOUNDING', forever: true, plans: ['YEARLY', 'MONTHLY'] });
    expect(v.prices.YEARLY).toEqual({ fullMinor: 5999, offerMinor: 4199 });
    expect(v.prices.MONTHLY).toEqual({ fullMinor: 1299, offerMinor: 909 });
    expect(v.renewalMinor).toBe(4199);
  });

  it('charges the founding price after a monthly trial too', () => {
    expect(chargeAfterTrialMinor('MONTHLY', { plan: 'YEARLY', percentOff: 30, kind: PRO_FOUNDING_OFFER.kind })).toBe(909);
    // The exit offer still covers its own plan only.
    expect(chargeAfterTrialMinor('MONTHLY', { plan: 'YEARLY', percentOff: 30, kind: 'EXIT_YEARLY_FIRST_YEAR' })).toBe(1299);
  });
});

describe('exit offer pause', () => {
  const OLD = process.env.PRO_EXIT_PAUSED_UNTIL;
  afterAll(() => (process.env.PRO_EXIT_PAUSED_UNTIL = OLD));

  it('makes no new exit offer while paused', async () => {
    process.env.PRO_EXIT_PAUSED_UNTIL = '2999-01-01T00:00:00Z';
    const { prisma } = prismaWith();
    const r = await getOrCreateExitOffer(prisma, 'u1');
    expect(r).toEqual({ offer: null, created: false });
    expect(prisma.proOffer.create).not.toHaveBeenCalled();
  });

  it('makes them again once the pause is over', async () => {
    process.env.PRO_EXIT_PAUSED_UNTIL = '2000-01-01T00:00:00Z';
    const { prisma } = prismaWith();
    expect((await getOrCreateExitOffer(prisma, 'u1')).created).toBe(true);
  });

  it('makes none in T3, whose price is already the floor', async () => {
    process.env.PRO_EXIT_PAUSED_UNTIL = '2000-01-01T00:00:00Z';
    const { prisma } = prismaWith();
    prisma.user.findUnique.mockResolvedValue({ signupCountry: 'NG' });
    expect(await getOrCreateExitOffer(prisma, 'u1')).toEqual({ offer: null, created: false });
    expect(await getOrCreateExitOffer(prisma, 'u1', 'T3')).toEqual({ offer: null, created: false });
    expect(prisma.proOffer.create).not.toHaveBeenCalled();
  });
});
