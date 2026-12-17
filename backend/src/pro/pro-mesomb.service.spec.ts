import { ProMesombService } from './pro-mesomb.service';

function make(founding: any) {
  const prisma: any = { proOffer: { findUnique: jest.fn().mockResolvedValue(founding) } };
  const mesomb: any = {
    createSubscription: jest.fn().mockResolvedValue({ status: 'ACTIVE', subscriptionId: 'ref_1' }),
  };
  const access: any = { getAccess: jest.fn().mockResolvedValue({ isPro: false, provider: null }) };
  const grants: any = { grantMesombPro: jest.fn(), redeemFoundingOffer: jest.fn() };
  return { svc: new ProMesombService(prisma, mesomb, access, grants), mesomb, grants };
}

const pay = { plan: 'MONTHLY' as const, phone: '677000000', service: 'MTN' };

describe('ProMesombService founding price', () => {
  const OLD = process.env.PRO_ENABLED;
  beforeAll(() => (process.env.PRO_ENABLED = 'true'));
  afterAll(() => (process.env.PRO_ENABLED = OLD));

  it('charges 30% less inside the 24 hours and makes them a founding member', async () => {
    const offer = { id: 'o1', status: 'OFFERED', percentOff: 30, expiresAt: new Date(Date.now() + 3600_000) };
    const { svc, mesomb, grants } = make(offer);
    await svc.start('u1', pay);
    expect(mesomb.createSubscription).toHaveBeenCalledWith(expect.objectContaining({ price: 9.09, couponId: 'o1' }));
    expect(grants.grantMesombPro).toHaveBeenCalledWith(expect.objectContaining({ amountUsdMinor: 909 }));
    expect(grants.redeemFoundingOffer).toHaveBeenCalledWith('u1', 'o1');
  });

  it('keeps the founding price on later payments by a founding member', async () => {
    const offer = { id: 'o1', status: 'REDEEMED', percentOff: 30, expiresAt: new Date(Date.now() - 86_400_000) };
    const { svc, mesomb } = make(offer);
    await svc.start('u1', { ...pay, plan: 'YEARLY' });
    expect(mesomb.createSubscription).toHaveBeenCalledWith(expect.objectContaining({ price: 41.99 }));
  });

  it('charges the full price once an unused window has ended', async () => {
    const offer = { id: 'o1', status: 'OFFERED', percentOff: 30, expiresAt: new Date(Date.now() - 1000) };
    const { svc, mesomb, grants } = make(offer);
    await svc.start('u1', pay);
    expect(mesomb.createSubscription).toHaveBeenCalledWith(expect.objectContaining({ price: 12.99 }));
    expect(mesomb.createSubscription.mock.calls[0][0].couponId).toBeUndefined();
    expect(grants.redeemFoundingOffer).not.toHaveBeenCalled();
  });
});
