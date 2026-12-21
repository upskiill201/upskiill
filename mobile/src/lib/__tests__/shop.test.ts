import { dealOf, oddsOf, shelvesOf, shortName, stateOf, unlockOf, waitWords, type ShopCatalog, type ShopItem } from '../shop';

const now = Date.UTC(2026, 11, 16, 12);
const item = (id: string, over: Partial<ShopItem> = {}): ShopItem =>
  ({ id, name: id, description: 'd', category: 'FRAME', slot: 'FRAME', art: 'a', price: 100, basePrice: 100, owned: false, equipped: false, soldOut: false, grantOnly: false, eventId: null, affordable: true, coinsShort: 0, blockedReasonCode: null, activeUntil: null, unlock: { unlocked: true, label: '', current: 0, target: 0, percent: 100 }, ...over }) as ShopItem;
const power = (id: string, over: Partial<ShopItem> = {}) => item(id, { category: 'POWER_UP', slot: null, ...over });
const locked = (label: string, current: number, target: number) => ({ blockedReasonCode: 'LOCKED', unlock: { unlocked: false, label, current, target, percent: Math.round((current / target) * 100) } }) as Partial<ShopItem>;
const shop = (items: ShopItem[], weekly?: ShopItem): ShopCatalog =>
  ({ categories: ['POWER_UP', 'CHEST', 'FRAME'].map((category) => ({ category, items: items.filter((i) => i.category === category) })), collections: [], weeklySpecial: weekly ? { item: weekly, discountPercent: 25, resetsInMs: 1 } : null }) as unknown as ShopCatalog;
const see = { now, unlimitedHearts: true };

describe('what can be done with a thing', () => {
  const s = (over: Partial<ShopItem>) => stateOf(item('X', over), { now, xp: 50 });
  it('tells buying, being short, wearing and locked apart', () => {
    expect(s({}).kind).toBe('buy');
    expect(s({ blockedReasonCode: 'INSUFFICIENT_COINS', coinsShort: 40 } as Partial<ShopItem>)).toEqual({ kind: 'short', by: 40 });
    expect(s({ owned: true }).kind).toBe('wear');
    expect(s({ owned: true, equipped: true }).kind).toBe('worn');
    expect(s({ blockedReasonCode: 'GRANTED_BY_COLLECTION' } as Partial<ShopItem>).kind).toBe('prize');
  });
  it('will not sell a boost that is still running, and will once it ends', () => {
    expect(s({ slot: null, activeUntil: new Date(now + 1000).toISOString() }).kind).toBe('running');
    expect(s({ slot: null, activeUntil: new Date(now - 1000).toISOString() }).kind).toBe('buy');
  });
  it('says levels in XP and shortens the rest', () => {
    expect(unlockOf(item('X', locked('Reach level 16', 13, 16)), 1240)).toEqual({ line: 'Earn 1,500 XP', short: '1,500 XP', current: 1240, target: 1500 });
    expect(unlockOf(item('X', locked('Complete 30 lessons', 3, 30)), 0).short).toBe('30 lessons');
    expect(unlockOf(item('X', locked('Buy 3 shop items', 1, 3)), 0).short).toBe('Buy 3 things');
  });
});

describe('the shelves', () => {
  it('leaves out heart items only when hearts never run out', () => {
    const c = shop([power('REFILL_HEARTS'), power('LESSON_RETRY'), power('PERFECT_SHIELD'), power('STREAK_FREEZE')]);
    expect(shelvesOf(c, see).powers.map((i) => i.id)).toEqual(['STREAK_FREEZE']);
    expect(shelvesOf(c, { now, unlimitedHearts: false }).powers).toHaveLength(4);
  });
  it('shows streak repair only when there is something to repair', () => {
    expect(shelvesOf(shop([power('STREAK_REPAIR', { blockedReasonCode: 'NOTHING_TO_REPAIR' } as Partial<ShopItem>)]), see).powers).toHaveLength(0);
    expect(shelvesOf(shop([power('STREAK_REPAIR')]), see).powers).toHaveLength(1);
  });
  it('gives the weekly price everywhere, chests included', () => {
    const c = shop([item('A')], item('A', { price: 75 }));
    expect(shelvesOf(c, see).frames[0].price).toBe(75);
    expect(dealOf(shop([], item('CHEST_GOLD', { category: 'CHEST', slot: null, price: 75 })))?.price).toBe(75);
  });
  it('puts worn first, then yours, then for sale, then locked, then prizes', () => {
    const c = shop([item('prize', { grantOnly: true }), item('lock', locked('Complete 30 lessons', 3, 30)), item('sale'), item('mine', { owned: true }), item('on', { owned: true, equipped: true })]);
    expect(shelvesOf(c, see).frames.map((i) => i.id)).toEqual(['on', 'mine', 'sale', 'lock', 'prize']);
  });
  it('picks the cheapest thing to save for, else the closest lock', () => {
    const far = item('far', locked('Complete 30 lessons', 3, 30));
    const near = item('near', locked('Complete 20 lessons', 15, 20));
    expect(shelvesOf(shop([far, near]), see).goal?.id).toBe('near');
    expect(shelvesOf(shop([far, near, item('big', { affordable: false, price: 900 }), item('small', { affordable: false, price: 300 })]), see).goal?.id).toBe('small');
    expect(shelvesOf(shop([item('mine', { owned: true })]), see).goal).toBeNull();
  });
});

it('keeps its words short and plain', () => {
  expect(shortName(item('X', { name: 'Ember Frame' }))).toBe('Ember');
  expect([waitWords(10), waitWords(3_600_000), waitWords(4 * 86_400_000)]).toEqual(['1 minute', '1 hour', '4 days']);
  expect(oddsOf([{ label: 'Coins', percent: 45 }])[0].label).toBe('Extra Coins');
});
