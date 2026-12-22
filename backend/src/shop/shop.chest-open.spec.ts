import { SHOP_ITEMS } from './shop.registry';
import { ShopService } from './shop.service';
import * as chests from './shop.chests';

/** Just enough database for one chest. */
function bench(prize: string) {
  const calls: Record<string, jest.Mock> = {};
  const spy = (name: string, value: unknown = {}) => (calls[name] = jest.fn().mockResolvedValue(value));
  const profile = { xp: 5000, streakDays: 10, longestStreak: 10, leagueTier: 'GOLD', coins: 9000, lives: 5, maxLives: 5, streakFreezeBank: 0 };
  const tx = {
    studentProfile: { findUnique: spy('profile', profile), updateMany: spy('debit', { count: 1 }), update: spy('profileUpdate', profile) },
    userShopState: { findUnique: spy('state', null), upsert: spy('stateUpsert') },
    userShopItem: { findMany: spy('owned', []), upsert: spy('itemUpsert') },
    userInventory: { upsert: spy('inventory') },
    gemTransaction: { create: spy('gem') },
    shopTransaction: { create: spy('ledger'), count: spy('buys', 3) },
    userLessonProgress: { count: spy('lessons', 50) },
    userCourseProgress: { count: spy('courses', 1) },
  };
  const prisma = { $transaction: (fn: (t: typeof tx) => unknown) => fn(tx), shopTransaction: { findUnique: jest.fn().mockResolvedValue(null) } };
  const pro = { hasPro: jest.fn().mockResolvedValue(true) };
  const item = SHOP_ITEMS.find((i) => i.id === prize)!;
  const roll = jest.spyOn(chests, 'rollChest').mockReturnValue({ coins: 300, item, substituted: false, rarity: item.rarity });
  return { service: new ShopService(prisma as any, {} as any, pro as any), calls, roll };
}

describe('opening a mystery chest', () => {
  afterEach(() => jest.restoreAllMocks());

  it('really adds the slot when the prize is a Freeze Vault', async () => {
    const { service, calls } = bench('FREEZE_VAULT');
    await service.openChest('u1', 'CHEST_GOLD');
    expect(calls.stateUpsert).toHaveBeenCalledWith(expect.objectContaining({ update: { freezeCapacityBonus: { increment: 1 } } }));
    expect(calls.itemUpsert).toHaveBeenCalledTimes(1);
  });

  it('banks a freeze, starts a boost and keeps a cosmetic', async () => {
    const freeze = bench('STREAK_FREEZE');
    await freeze.service.openChest('u1', 'CHEST_BRONZE');
    expect(freeze.calls.profileUpdate).toHaveBeenCalledWith(expect.objectContaining({ data: { streakFreezeBank: { increment: 1 } } }));
    const boost = bench('XP_BOOST_2X');
    await boost.service.openChest('u1', 'CHEST_SILVER');
    expect(boost.calls.itemUpsert.mock.calls[0][0].create.expiresAt.getTime()).toBeGreaterThan(Date.now());
    const frame = bench('FRAME_EMBER');
    await frame.service.openChest('u1', 'CHEST_BRONZE');
    expect(frame.calls.itemUpsert.mock.calls[0][0].create).toMatchObject({ itemId: 'FRAME_EMBER', quantity: 1 });
  });

  it('tells the roll when hearts never run out', async () => {
    const { service, roll } = bench('STREAK_FREEZE');
    await service.openChest('u1', 'CHEST_GOLD');
    expect(roll.mock.calls[0][2]).toEqual({ unlimitedHearts: true });
  });
});
