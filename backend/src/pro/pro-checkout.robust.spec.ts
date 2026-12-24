import { HttpException } from '@nestjs/common';
import { ProCheckoutService } from './pro-checkout.service';
import { ProWebhookService } from './pro-webhook.service';

/** A small stand-in for our database and Stripe that keeps real state, and can be slow. */
function world(opts: { db?: number; stripe?: number } = {}) {
  const pause = (ms = 0) => new Promise((r) => setTimeout(r, ms));
  const db = <T>(f: (a: any) => T) => jest.fn(async (a: any) => (await pause(opts.db), f(a)));
  const api = <T>(f: (...a: any[]) => T) => jest.fn(async (...a: any[]) => (await pause(opts.stripe), f(...a)));
  const attempts = new Map<string, any>();
  const claims = new Map<string, any>();
  const subs = new Map<string, any>();
  const byKey = new Map<string, any>();
  const pro = new Set<string>();
  const rows: any[] = [];

  const prisma: any = {
    user: {
      findUnique: db(() => ({ id: 'u1', email: 'a@example.com', fullName: 'A', isVerified: true, stripeCustomerId: 'cus_1', deletedAt: null })),
    },
    proCheckoutAttempt: {
      findUnique: db(({ where }) => (attempts.has(where.id) ? { ...attempts.get(where.id) } : null)),
      findUniqueOrThrow: db(({ where }) => ({ ...attempts.get(where.id) })),
      findMany: db(() => [...attempts.values()].map((a) => ({ ...a }))),
      create: db(({ data }) => {
        const row = { status: 'CREATED', createdAt: new Date(), stripeSetupIntentId: null, stripeSubscriptionId: null, lastErrorCode: null, lastDeclineCode: null, ...data };
        attempts.set(data.id, row);
        return { ...row };
      }),
      update: db(({ where, data }) => Object.assign(attempts.get(where.id), data)),
      updateMany: db(({ where, data }) => {
        const a = attempts.get(where.id);
        if (!a || a.status === 'SUCCEEDED') return { count: 0 };
        Object.assign(a, data);
        return { count: 1 };
      }),
    },
    proTrialClaim: {
      findUnique: db(({ where }) => (where.userId ? claims.get(where.userId) : [...claims.values()].find((c) => c.cardFingerprint === where.cardFingerprint)) ?? null),
      upsert: db(({ where, create, update }) => claims.set(where.userId, { ...(claims.get(where.userId) ?? create), ...update })),
      deleteMany: db(({ where }) => {
        const c = claims.get(where.userId);
        if (c?.status === 'PENDING') claims.delete(where.userId);
      }),
    },
    proSubscription: { findFirst: db(() => null), findMany: db(({ where }) => rows.filter((r) => r.status === where.status)) },
    proOffer: { findUnique: db(() => null), updateMany: db(() => ({ count: 0 })) },
  };
  const stripe: any = {
    confirmationTokens: { retrieve: api(() => ({ payment_method_preview: { card: { fingerprint: 'fp_1' } } })) },
    setupIntents: {
      create: api(() => ({ id: 'seti_1', status: 'succeeded', customer: 'cus_1', payment_method: { id: 'pm_1', card: { fingerprint: 'fp_1' } } })),
      retrieve: api(() => ({ id: 'seti_1', status: 'succeeded', customer: 'cus_1', payment_method: 'pm_1' })),
    },
    paymentMethods: { retrieve: api(() => ({ card: { fingerprint: 'fp_1' } })) },
    customers: { update: api(() => ({})), retrieve: api(() => ({ invoice_settings: { default_payment_method: 'pm_new' } })) },
    subscriptions: {
      create: api((params: any, o: any) => {
        if (byKey.has(o.idempotencyKey)) return byKey.get(o.idempotencyKey);
        const sub = { id: `sub_${subs.size + 1}`, status: params.trial_period_days ? 'trialing' : 'incomplete', trial_end: 2e9, metadata: params.metadata, latest_invoice: { amount_due: 1099, confirmation_secret: { client_secret: 'pi_secret' } } };
        subs.set(sub.id, sub);
        byKey.set(o.idempotencyKey, sub);
        return sub;
      }),
      retrieve: api((id: string) => subs.get(id)),
      list: api(() => ({ data: [...subs.values()] })),
      cancel: api(() => ({})),
      update: api(() => ({})),
    },
    invoices: { pay: api(() => ({})) },
  };
  const access: any = {
    hasPro: jest.fn(async () => (await pause(opts.db), pro.has('u1'))),
    getAccess: jest.fn(async () => (await pause(opts.db), { isPro: pro.has('u1'), status: 'TRIALING' })),
  };
  const sync: any = {
    // The real one asks the database about seven times in a row.
    applySubscription: jest.fn(async (sub: any) => {
      await pause((opts.db ?? 0) * 7);
      if (['trialing', 'active'].includes(sub.status)) pro.add('u1');
    }),
    syncSubscription: jest.fn(),
  };
  const catalog: any = { priceId: jest.fn().mockResolvedValue('price_1'), tierReady: jest.fn().mockResolvedValue(true), couponIdFor: jest.fn() };
  const events: any = { emit: jest.fn() };
  const svc = new ProCheckoutService(prisma, { stripe, ready: true } as any, catalog, access, sync, events);
  (svc as any).logger = { warn: jest.fn(), error: jest.fn(), log: jest.fn() };
  const started = () => events.emit.mock.calls.filter(([n]: any[]) => n === 'pro.trial_started').length;
  return { svc, prisma, stripe, sync, events, attempts, claims, subs, rows, pro, started };
}

const input = (over: object = {}) => ({ plan: 'MONTHLY' as const, confirmationTokenId: 'ct_1', attemptId: 'a1', expectTrial: true, ...over });
const code = (e: HttpException) => (e.getResponse() as { code: string }).code;

describe('card checkout under bad conditions', () => {
  const OLD = process.env.PRO_ENABLED;
  beforeAll(() => (process.env.PRO_ENABLED = 'true'));
  afterAll(() => (process.env.PRO_ENABLED = OLD));

  it('answers with Pro already on, so the paywall needs no second trip', async () => {
    const w = world();
    const r = await w.svc.subscribe('u1', input());
    expect(r).toMatchObject({ status: 'succeeded', trial: true, amountDueTodayMinor: 0, access: { isPro: true } });
    expect(w.claims.get('u1')).toMatchObject({ status: 'CLAIMED', stripeSubscriptionId: 'sub_1' });
  });

  it('a resend while the first is still running joins it: one card check, one trial', async () => {
    const w = world({ stripe: 15 });
    const [a, b] = await Promise.all([w.svc.subscribe('u1', input()), w.svc.subscribe('u1', input())]);
    expect(a).toEqual(b);
    expect(w.stripe.setupIntents.create).toHaveBeenCalledTimes(1);
    expect(w.subs.size).toBe(1);
  });

  it("nobody can join someone else's checkout", async () => {
    const w = world({ stripe: 15 });
    const mine = w.svc.subscribe('u1', input());
    await expect(w.svc.subscribe('u2', input())).rejects.toThrow('already used');
    await mine;
  });

  it('a resend after the answer got lost says it worked, not "already on Pro"', async () => {
    const w = world();
    await w.svc.subscribe('u1', input());
    const again = await w.svc.subscribe('u1', input());
    expect(again).toMatchObject({ status: 'succeeded', access: { isPro: true } });
    expect(w.subs.size).toBe(1);
    expect(w.started()).toBe(1);
  });

  it("the request, the paywall's finalize and Stripe's webhook at once make one trial, announced once", async () => {
    const w = world({ stripe: 5 });
    w.attempts.set('a1', { id: 'a1', userId: 'u1', plan: 'MONTHLY', trial: true, status: 'REQUIRES_ACTION', stripeSetupIntentId: 'seti_1', createdAt: new Date() });
    await Promise.all([w.svc.finalize('u1', 'a1'), w.svc.finalize(null, 'a1'), w.svc.subscribe('u1', input())]);
    expect(w.subs.size).toBe(1);
    expect(w.started()).toBe(1);
  });

  it('two tabs with two attempts still give one trial', async () => {
    const w = world({ stripe: 5 });
    await Promise.allSettled([w.svc.subscribe('u1', input()), w.svc.subscribe('u1', input({ attemptId: 'a2' }))]);
    expect(w.subs.size).toBe(1);
  });

  it('a Stripe error after the card passed never reads as a refusal, and finishes on the next ask', async () => {
    const w = world();
    const create = w.stripe.subscriptions.create.getMockImplementation();
    w.stripe.subscriptions.create.mockRejectedValue({ type: 'StripeAPIError' });
    const err = await w.svc.subscribe('u1', input()).catch((e) => e);
    expect(code(err)).toBe('CARD_CHECK_PENDING');
    expect(w.attempts.get('a1').status).not.toBe('FAILED');
    w.stripe.subscriptions.create.mockImplementation(create);
    await expect(w.svc.finalize('u1', 'a1')).resolves.toMatchObject({ isPro: true });
    expect(w.subs.size).toBe(1);
  });

  it('finds the subscription Stripe made even though it answered with an error', async () => {
    const w = world();
    const create = w.stripe.subscriptions.create.getMockImplementation();
    w.stripe.subscriptions.create.mockImplementationOnce(async (...a: any[]) => {
      await create(...a);
      throw { type: 'StripeConnectionError' };
    });
    await w.svc.subscribe('u1', input());
    expect(w.subs.size).toBe(1);
  });

  it('a bank still deciding is not a refusal', async () => {
    const w = world();
    w.stripe.setupIntents.create.mockResolvedValue({ id: 'seti_1', status: 'processing' });
    expect(code(await w.svc.subscribe('u1', input()).catch((e) => e))).toBe('CARD_CHECK_PENDING');
    expect(w.attempts.get('a1').status).toBe('CREATED');
  });

  it('after a refusal with no reason, the next try asks the bank to check with them', async () => {
    const w = world();
    w.stripe.setupIntents.create.mockRejectedValueOnce({ type: 'StripeCardError', code: 'card_declined', decline_code: 'generic_decline' });
    expect((await w.svc.subscribe('u1', input()).catch((e) => e)).getStatus()).toBe(402);
    expect(w.stripe.setupIntents.create.mock.calls[0][0].payment_method_options).toBeUndefined();
    await w.svc.subscribe('u1', input({ attemptId: 'a2' }));
    expect(w.stripe.setupIntents.create.mock.calls[1][0].payment_method_options).toEqual({ card: { request_three_d_secure: 'any' } });
    // And a resend of the refused one repeats the refusal without touching the card.
    expect((await w.svc.subscribe('u1', input()).catch((e) => e)).getStatus()).toBe(402);
    expect(w.stripe.setupIntents.create).toHaveBeenCalledTimes(2);
  });

  it('paying for a new plan ends the one whose payment keeps failing', async () => {
    const w = world();
    w.rows.push({ status: 'PAST_DUE', stripeSubscriptionId: 'sub_old' });
    await w.svc.subscribe('u1', input({ expectTrial: false }));
    expect(w.stripe.subscriptions.cancel).not.toHaveBeenCalledWith('sub_old', expect.anything());
    w.subs.get('sub_1').status = 'active';
    await w.svc.finalize('u1', 'a1');
    expect(w.stripe.subscriptions.cancel).toHaveBeenCalledWith('sub_old', { prorate: false });
  });

  it('waits for a payment that clears a moment later', async () => {
    const w = world();
    await w.svc.subscribe('u1', input({ expectTrial: false }));
    setTimeout(() => (w.subs.get('sub_1').status = 'active'), 900);
    await expect(w.svc.finalize('u1', 'a1')).resolves.toMatchObject({ isPro: true });
  });

  it('an updated card is used at once for the payment that failed', async () => {
    const w = world();
    w.prisma.proSubscription.findFirst.mockResolvedValue({ stripeSubscriptionId: 'sub_old', stripeCustomerId: 'cus_1' });
    const sub = { id: 'sub_old', status: 'past_due', default_payment_method: 'pm_old', latest_invoice: { id: 'in_1', status: 'open' } };
    w.subs.set('sub_old', sub);
    w.stripe.invoices.pay.mockImplementation(async () => (sub.status = 'active'));
    await expect(w.svc.retryOverdue('u1')).resolves.toEqual({ paid: true });
    expect(w.stripe.subscriptions.update).toHaveBeenCalledWith('sub_old', { default_payment_method: 'pm_new' });
    expect(w.stripe.invoices.pay).toHaveBeenCalledWith('in_1', { payment_method: 'pm_new' });
  });

  it('charges nothing when no payment is overdue', async () => {
    const w = world();
    await w.svc.retryOverdue('u1');
    expect(w.stripe.invoices.pay).not.toHaveBeenCalled();
  });
});

describe('Stripe updates', () => {
  const make = (create: jest.Mock) => {
    const svc = new ProWebhookService({ processedWebhookEvent: { create, deleteMany: jest.fn().mockResolvedValue({}) } } as any, {} as any, {} as any, {} as any, {} as any, {} as any);
    jest.spyOn(svc, 'verify').mockReturnValue({ id: 'evt_1', type: 'x' } as any);
    jest.spyOn(svc, 'dispatch').mockResolvedValue();
    return svc;
  };
  it('are sent again when our database was away, not lost', async () => {
    await expect(make(jest.fn().mockRejectedValue({ code: 'P1001' })).handle(Buffer.from(''), 's')).rejects.toBeDefined();
  });
  it('are handled once', async () => {
    const svc = make(jest.fn().mockRejectedValue({ code: 'P2002' }));
    await expect(svc.handle(Buffer.from(''), 's')).resolves.toMatchObject({ duplicate: true });
    expect(svc.dispatch).not.toHaveBeenCalled();
  });
});

describe('waiting time', () => {
  it('asks the database and Stripe far fewer times in a row', async () => {
    process.env.PRO_ENABLED = 'true';
    const w = world({ db: 20, stripe: 60 });
    const t = Date.now();
    await w.svc.subscribe('u1', input());
    const ms = Date.now() - t;
    console.info(`checkout with 20 ms database and 60 ms Stripe: ${ms} ms`);
    expect(ms).toBeLessThan(900);
  });
});
