import { AccountDeletionService } from './account-deletion.service';

jest.mock('../auth/firebase-admin', () => {
  const deleteUser = jest.fn().mockResolvedValue(undefined);
  return { firebaseAdmin: { auth: () => ({ getUserByEmail: jest.fn().mockResolvedValue({ uid: 'fb1' }), deleteUser }) } };
});

type Opts = { role?: string; courses?: number; customer?: string | null; pro?: string[]; listed?: string[]; cancel?: (id: string) => Promise<unknown>; seat?: { squadId: string; role: string } | null; next?: { id: string } | null };

function setup(o: Opts = {}) {
  const order: string[] = [];
  const many = () => ({ deleteMany: jest.fn().mockResolvedValue({}), updateMany: jest.fn().mockResolvedValue({}) });
  const tx = {
    squadMember: { findUnique: jest.fn().mockResolvedValue(o.seat ?? null), findFirst: jest.fn().mockResolvedValue(o.next ?? null), delete: jest.fn(), update: jest.fn() },
    squad: { delete: jest.fn() },
    community: many(),
    proSubscription: many(),
    learningPresence: many(),
    networkEvent: many(),
    exitSurveyResponse: many(),
    onboardingChallengeClaim: many(),
    whatsappInboundMessage: many(),
    whatsappOtp: many(),
    emailLog: many(),
    orderItem: many(),
    order: many(),
    enrollment: many(),
    user: { delete: jest.fn(async () => order.push('user')) },
  };
  const prisma = {
    user: {
      findUnique: jest.fn().mockResolvedValue({ id: 'u1', email: 'a@x.com', role: o.role ?? 'STUDENT', stripeCustomerId: o.customer ?? null, whatsappPhone: null, _count: { courses: o.courses ?? 0 } }),
    },
    coupon: { count: jest.fn().mockResolvedValue(0) },
    proSubscription: { findMany: jest.fn().mockResolvedValue((o.pro ?? []).map((stripeSubscriptionId) => ({ stripeSubscriptionId }))) },
    courseSubscription: { findMany: jest.fn().mockResolvedValue([]) },
    waitlist: { deleteMany: jest.fn().mockResolvedValue({}) },
    $transaction: jest.fn(async (fn: (t: typeof tx) => Promise<unknown>) => fn(tx)),
  };
  const cancel = jest.fn(async (id: string) => {
    order.push(`cancel ${id}`);
    return o.cancel?.(id);
  });
  const stripe = { stripe: { subscriptions: { cancel, list: jest.fn().mockResolvedValue({ data: (o.listed ?? []).map((id) => ({ id })) }) } } };
  const r2 = { deletePrefix: jest.fn().mockResolvedValue(0) };
  const service = new AccountDeletionService(prisma as never, stripe as never, r2 as never);
  return { service, prisma, tx, stripe, r2, order, cancel };
}

describe('AccountDeletionService', () => {
  it('stops every subscription before anything is deleted, including ones only Stripe knows about', async () => {
    const s = setup({ customer: 'cus_1', pro: ['sub_a'], listed: ['sub_a', 'sub_b'] });
    await s.service.deleteAccount('u1');
    expect(s.order).toEqual(['cancel sub_a', 'cancel sub_b', 'user']);
  });

  it('deletes nothing when a payment could not be stopped', async () => {
    const s = setup({ customer: 'cus_1', pro: ['sub_a'], cancel: () => Promise.reject(new Error('stripe down')) });
    await expect(s.service.deleteAccount('u1')).rejects.toMatchObject({ response: { code: 'BILLING_NOT_STOPPED' } });
    expect(s.prisma.$transaction).not.toHaveBeenCalled();
    expect(s.r2.deletePrefix).not.toHaveBeenCalled();
  });

  it('carries on when the subscription was already over', async () => {
    const s = setup({ pro: ['sub_a'], cancel: () => Promise.reject(Object.assign(new Error('No such subscription'), { code: 'resource_missing' })) });
    await s.service.deleteAccount('u1');
    expect(s.tx.user.delete).toHaveBeenCalled();
  });

  it('never asks Stripe about someone who never paid by card', async () => {
    const s = setup();
    await s.service.deleteAccount('u1');
    expect(s.stripe.stripe.subscriptions.list).not.toHaveBeenCalled();
    expect(s.tx.enrollment.deleteMany).toHaveBeenCalledWith({ where: { userId: 'u1' } });
  });

  it.each([{ role: 'ADMIN' }, { courses: 1 }])('sends teachers and the team to a person instead: %o', async (o) => {
    const s = setup(o);
    await expect(s.service.deleteAccount('u1')).rejects.toMatchObject({ response: { code: 'ACCOUNT_HAS_COURSES' } });
    expect(s.prisma.$transaction).not.toHaveBeenCalled();
  });

  it('hands the squad on when its owner leaves, and closes it when nobody is left', async () => {
    const kept = setup({ seat: { squadId: 's1', role: 'OWNER' }, next: { id: 'm2' } });
    await kept.service.deleteAccount('u1');
    expect(kept.tx.squadMember.update).toHaveBeenCalledWith({ where: { id: 'm2' }, data: { role: 'OWNER' } });
    const empty = setup({ seat: { squadId: 's1', role: 'OWNER' } });
    await empty.service.deleteAccount('u1');
    expect(empty.tx.squad.delete).toHaveBeenCalledWith({ where: { id: 's1' } });
  });

  it('still succeeds when pictures cannot be cleared', async () => {
    const s = setup();
    s.r2.deletePrefix.mockRejectedValue(new Error('no storage here'));
    await expect(s.service.deleteAccount('u1')).resolves.toEqual({ message: 'Account deleted successfully' });
  });
});
