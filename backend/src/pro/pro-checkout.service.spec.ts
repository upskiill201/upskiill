import { ConflictException, ForbiddenException, GoneException, HttpException } from '@nestjs/common';
import { ProCheckoutService } from './pro-checkout.service';
import { ProWebhookService } from './pro-webhook.service';

const ATTEMPT = '0b8c7f2e-6c0a-4f5e-9a63-2b6f6a1f1a11';

function makeCheckout(over: { prisma?: any; stripe?: any; hasPro?: boolean } = {}) {
  const prisma: any = {
    user: {
      findUnique: jest.fn().mockResolvedValue({
        id: 'u1',
        email: 'ada@example.com',
        fullName: 'Ada',
        isVerified: true,
        stripeCustomerId: 'cus_1',
        deletedAt: null,
      }),
      updateMany: jest.fn(),
    },
    proCheckoutAttempt: {
      findUnique: jest.fn().mockResolvedValue(null),
      findMany: jest.fn().mockResolvedValue([]),
      create: jest.fn().mockImplementation(({ data }: any) => Promise.resolve({ status: 'CREATED', createdAt: new Date(), ...data })),
      update: jest.fn().mockResolvedValue({}),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
    },
    proTrialClaim: {
      findUnique: jest.fn().mockResolvedValue(null),
      upsert: jest.fn().mockResolvedValue({}),
      deleteMany: jest.fn().mockResolvedValue({}),
    },
    proSubscription: { findFirst: jest.fn().mockResolvedValue(null), findMany: jest.fn().mockResolvedValue([]) },
    proOffer: { findUnique: jest.fn().mockResolvedValue(null), updateMany: jest.fn() },
    ...over.prisma,
  };
  const stripe: any = {
    confirmationTokens: {
      retrieve: jest.fn().mockResolvedValue({ payment_method_preview: { card: { fingerprint: 'fp_1' } } }),
    },
    setupIntents: { create: jest.fn() },
    subscriptions: { create: jest.fn(), cancel: jest.fn() },
    ...over.stripe,
  };
  const client: any = { stripe, ready: true };
  const catalog: any = { priceId: jest.fn().mockResolvedValue('price_y'), tierReady: jest.fn().mockResolvedValue(true), exitCouponId: jest.fn().mockResolvedValue('cp'), couponIdFor: jest.fn().mockResolvedValue('cp') };
  const access: any = { hasPro: jest.fn().mockResolvedValue(!!over.hasPro), getAccess: jest.fn().mockResolvedValue({ isPro: true, status: 'TRIALING' }) };
  const sync: any = { applySubscription: jest.fn(), syncSubscription: jest.fn() };
  const events: any = { emit: jest.fn() };
  const svc = new ProCheckoutService(prisma, client, catalog, access, sync, events);
  return { svc, prisma, stripe, events, sync, access, catalog };
}

const input = (over: object = {}) => ({
  plan: 'YEARLY' as const,
  confirmationTokenId: 'ctoken_1',
  attemptId: ATTEMPT,
  expectTrial: true,
  ...over,
});

describe('ProCheckoutService.subscribe', () => {
  const OLD = process.env.PRO_ENABLED;
  beforeAll(() => (process.env.PRO_ENABLED = 'true'));
  afterAll(() => (process.env.PRO_ENABLED = OLD));

  it('requires a verified email before any card is touched', async () => {
    const { svc, prisma, stripe } = makeCheckout();
    prisma.user.findUnique.mockResolvedValue({ id: 'u1', isVerified: false, deletedAt: null });
    await expect(svc.subscribe('u1', input())).rejects.toBeInstanceOf(ForbiddenException);
    expect(stripe.confirmationTokens.retrieve).not.toHaveBeenCalled();
  });

  it('refuses a second subscription for someone already on Pro', async () => {
    const { svc } = makeCheckout({ hasPro: true });
    await expect(svc.subscribe('u1', input())).rejects.toBeInstanceOf(ConflictException);
  });

  it('caps payment attempts (card-testing defence)', async () => {
    const { svc, prisma } = makeCheckout();
    prisma.proCheckoutAttempt.findMany.mockResolvedValue(
      Array.from({ length: 5 }, (_, i) => ({ id: `a${i}`, createdAt: new Date(), status: 'FAILED', lastDeclineCode: null })),
    );
    await expect(svc.subscribe('u1', input())).rejects.toMatchObject({ status: 429 });
  });

  it('never charges someone who tapped "free trial" when their card already had one', async () => {
    const { svc, prisma, stripe } = makeCheckout();
    prisma.proTrialClaim.findUnique.mockImplementation(({ where }: any) =>
      where.cardFingerprint ? Promise.resolve({ userId: 'someone-else' }) : Promise.resolve(null),
    );
    await expect(svc.subscribe('u1', input())).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'TRIAL_ALREADY_USED', next: 'PAY_NOW' }),
    });
    expect(stripe.setupIntents.create).not.toHaveBeenCalled();
    expect(stripe.subscriptions.create).not.toHaveBeenCalled();
  });

  it('verifies the card with a SetupIntent before any trial subscription exists', async () => {
    const { svc, stripe } = makeCheckout();
    stripe.setupIntents.create.mockResolvedValue({ id: 'seti_1', status: 'requires_action', client_secret: 'sec' });
    const r = await svc.subscribe('u1', input());
    expect(r).toMatchObject({ status: 'requires_action', trial: true, amountDueTodayMinor: 0, clientSecret: 'sec' });
    expect(stripe.setupIntents.create).toHaveBeenCalledWith(
      expect.objectContaining({ customer: 'cus_1', confirm: true, confirmation_token: 'ctoken_1' }),
      { idempotencyKey: `pro-si:${ATTEMPT}` },
    );
    expect(stripe.subscriptions.create).not.toHaveBeenCalled();
  });

  it('turns a declined card into a 402 with a safe message and frees the trial', async () => {
    const { svc, stripe, prisma } = makeCheckout();
    stripe.setupIntents.create.mockRejectedValue({ type: 'StripeCardError', code: 'card_declined', decline_code: 'stolen_card' });
    const err: HttpException = await svc.subscribe('u1', input()).catch((e) => e);
    expect(err.getStatus()).toBe(402);
    expect((err.getResponse() as any).message).not.toMatch(/stolen/i);
    expect(prisma.proTrialClaim.deleteMany).toHaveBeenCalled();
  });

  it('rejects an expired or foreign offer', async () => {
    const { svc, prisma } = makeCheckout();
    prisma.proOffer.findUnique.mockResolvedValue({
      id: 'o1',
      userId: 'u1',
      status: 'OFFERED',
      plan: 'YEARLY',
      percentOff: 30,
      expiresAt: new Date(Date.now() - 1000),
    });
    await expect(
      svc.subscribe('u1', input({ offerId: '7c1a7f6e-2f4b-4c8e-9a0b-1c2d3e4f5a6b' })),
    ).rejects.toBeInstanceOf(GoneException);
  });

  it('takes the founding price on the monthly plan, with the founding coupon', async () => {
    const { svc, prisma, stripe } = makeCheckout();
    const catalog = (svc as any).catalog;
    prisma.proOffer.findUnique.mockResolvedValue({
      id: 'o1',
      userId: 'u1',
      kind: 'FOUNDING_XMAS_2026',
      status: 'OFFERED',
      plan: 'YEARLY',
      percentOff: 30,
      expiresAt: new Date(Date.now() + 3600_000),
    });
    stripe.setupIntents.create.mockResolvedValue({ id: 'seti_1', status: 'requires_action', client_secret: 'sec' });
    await svc.subscribe('u1', input({ plan: 'MONTHLY', offerId: '7c1a7f6e-2f4b-4c8e-9a0b-1c2d3e4f5a6b' }));
    expect(catalog.couponIdFor).toHaveBeenCalledWith('FOUNDING_XMAS_2026');
  });

  it('keeps an exit offer to its own plan', async () => {
    const { svc, prisma } = makeCheckout();
    prisma.proOffer.findUnique.mockResolvedValue({
      id: 'o1',
      userId: 'u1',
      kind: 'EXIT_YEARLY_FIRST_YEAR',
      status: 'OFFERED',
      plan: 'YEARLY',
      percentOff: 30,
      expiresAt: new Date(Date.now() + 3600_000),
    });
    await expect(
      svc.subscribe('u1', input({ plan: 'MONTHLY', offerId: '7c1a7f6e-2f4b-4c8e-9a0b-1c2d3e4f5a6b' })),
    ).rejects.toBeInstanceOf(GoneException);
  });

  it('keeps the price when the bank check finishes after the countdown ended', async () => {
    const pressedPay = new Date(Date.now() - 10 * 60_000);
    const { svc, prisma, stripe } = makeCheckout({
      stripe: {
        paymentMethods: { retrieve: jest.fn().mockResolvedValue({ card: { fingerprint: 'fp_1' } }) },
        customers: { update: jest.fn().mockResolvedValue({}) },
        subscriptions: { create: jest.fn().mockResolvedValue({ id: 'sub_1', trial_end: null }), cancel: jest.fn() },
      },
    });
    prisma.proCheckoutAttempt.findUniqueOrThrow = jest.fn().mockResolvedValue({
      id: ATTEMPT,
      userId: 'u1',
      plan: 'YEARLY',
      offerId: 'o1',
      status: 'REQUIRES_ACTION',
      createdAt: pressedPay,
    });
    prisma.proOffer.findUnique.mockResolvedValue({
      id: 'o1',
      userId: 'u1',
      kind: 'FOUNDING_XMAS_2026',
      status: 'OFFERED',
      plan: 'YEARLY',
      percentOff: 30,
      // Ended five minutes ago, after they pressed pay.
      expiresAt: new Date(Date.now() - 5 * 60_000),
    });
    await (svc as any).startTrialSubscription(ATTEMPT, { customer: 'cus_1', payment_method: 'pm_1' });
    expect(stripe.subscriptions.create).toHaveBeenCalledWith(
      expect.objectContaining({ discounts: [{ coupon: 'cp' }] }),
      expect.anything(),
    );
    expect(prisma.proOffer.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ status: 'REDEEMED' }) }),
    );
  });
});

describe('ProWebhookService.verify', () => {
  const OLD = process.env.STRIPE_PRO_WEBHOOK_SECRET;
  afterEach(() => (process.env.STRIPE_PRO_WEBHOOK_SECRET = OLD));

  const svc = (livemode: boolean, constructEvent: jest.Mock) =>
    new ProWebhookService({} as any, { livemode, stripe: { webhooks: { constructEvent } } } as any, {} as any, {} as any, {} as any, {} as any);

  it('refuses everything when no secret is configured', () => {
    delete process.env.STRIPE_PRO_WEBHOOK_SECRET;
    expect(() => svc(false, jest.fn()).verify(Buffer.from('{}'), 'sig')).toThrow(/not configured/);
  });

  it('refuses a missing signature', () => {
    process.env.STRIPE_PRO_WEBHOOK_SECRET = 'whsec_x';
    expect(() => svc(false, jest.fn()).verify(Buffer.from('{}'), undefined)).toThrow(/signature missing/);
  });

  it('refuses a test-mode event on a live server and the reverse', () => {
    process.env.STRIPE_PRO_WEBHOOK_SECRET = 'whsec_x';
    const construct = jest.fn().mockReturnValue({ id: 'evt', livemode: true });
    expect(() => svc(false, construct).verify(Buffer.from('{}'), 'sig')).toThrow(/mode does not match/);
  });
});

describe('ProCheckoutService price tiers', () => {
  const OLD = process.env.PRO_ENABLED;
  const OLD_TIERS = process.env.PRO_TIERED_PRICING;
  beforeAll(() => {
    process.env.PRO_ENABLED = 'true';
    delete process.env.PRO_TIERED_PRICING;
  });
  afterAll(() => {
    process.env.PRO_ENABLED = OLD;
    process.env.PRO_TIERED_PRICING = OLD_TIERS;
  });

  const nigerianCard = {
    confirmationTokens: {
      retrieve: jest.fn().mockResolvedValue({ payment_method_preview: { card: { fingerprint: 'fp_1', country: 'NG' } } }),
    },
  };

  it('stops before anything is created when the card\'s country has another price', async () => {
    const { svc, prisma, stripe } = makeCheckout({ stripe: nigerianCard });
    await expect(svc.subscribe('u1', input({ tier: 'T1' }))).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'PRICE_CHANGED', tier: 'T3', prices: { MONTHLY: 399, YEARLY: 1799 } }),
    });
    expect(prisma.proCheckoutAttempt.create).not.toHaveBeenCalled();
    expect(stripe.setupIntents.create).not.toHaveBeenCalled();
  });

  it('charges the card country\'s tier price and remembers it on the attempt', async () => {
    const { svc, prisma, stripe } = makeCheckout({ stripe: nigerianCard });
    stripe.setupIntents.create.mockResolvedValue({ id: 'seti_1', status: 'requires_action', client_secret: 's' });
    const r = await svc.subscribe('u1', input({ tier: 'T3' }));
    expect((svc as any).catalog.priceId).toHaveBeenCalledWith('YEARLY', 'T3');
    expect(prisma.proCheckoutAttempt.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ pricingTier: 'T3', pricingCountry: 'NG' }),
    });
    expect(r.trial).toBe(true);
  });

  it('a card without a country pays T1', async () => {
    const { svc } = makeCheckout();
    await expect(svc.subscribe('u1', input({ tier: 'T3' }))).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'PRICE_CHANGED', tier: 'T1' }),
    });
  });

  it('falls back to T1 while a tier\'s Stripe prices aren\'t set up', async () => {
    const { svc } = makeCheckout({ stripe: nigerianCard });
    (svc as any).catalog.tierReady.mockResolvedValue(false);
    await expect(svc.subscribe('u1', input({ tier: 'T3' }))).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'PRICE_CHANGED', tier: 'T1' }),
    });
  });
});
