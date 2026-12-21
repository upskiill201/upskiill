/** The shop: what's on the shelves for this learner, what can be done with each thing, and doing it. */
import { useCallback, useEffect, useRef, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { ChestOpenResult, CollectionClaimResult, Loadout, PendingUnlock, PurchaseResult, ShopCatalog, ShopItem, VisitResult } from '@/lib/shop/types';
import type { Stats } from '~/shared/course-types';
import { api, ApiError, OfflineError, tz } from './api';
import { useRefreshHabits } from './habits';
import { keys } from './queries';
import { useSession } from './session';
import { storage } from './storage';

export type { ShopItem, ShopCatalog };
export type Slot = 'FRAME' | 'BACKGROUND' | 'CELEBRATION_FX' | 'XP_FX';
export type Worn = Partial<Record<Slot, string | null>>;

export const shopKeys = {
  catalog: () => `/api/shop?timezoneOffset=${tz()}`,
  loadout: '/api/shop/loadout',
  fresh: '/api/shop/unlocks/pending',
  loadouts: (ids: string[]) => `/api/shop/loadouts?userIds=${[...ids].sort().join(',')}`,
};

// ── Rules ───────────────────────────────────────────────────────────────

/** These only touch hearts, which never run out on a plan with unlimited ones. Selling them would be selling nothing. */
const HEART_THINGS = new Set(['REFILL_HEARTS', 'LESSON_RETRY', 'PERFECT_SHIELD']);

export type ItemState =
  | { kind: 'buy' }
  | { kind: 'short'; by: number }
  | { kind: 'locked'; line: string; short: string; current: number; target: number }
  | { kind: 'running'; until: string }
  | { kind: 'full'; line: string }
  | { kind: 'repair' }
  | { kind: 'wear' }
  | { kind: 'worn' }
  | { kind: 'owned' }
  | { kind: 'prize' };

const XP_PER_LEVEL = 100;

/** What opens a locked thing. The app never shows levels, so they're said in XP. */
export function unlockOf(item: ShopItem, xp: number): { line: string; /** For under a picture: "30 lessons". */ short: string; current: number; target: number } {
  const { label, current, target } = item.unlock;
  const level = /^Reach level (\d+)/.exec(label);
  const short = label.replace(/^(Reach|Complete|Earn|Buy) (an? |the )?/, '').replace(/^(\d+) shop items$/, 'Buy $1 things');
  if (!level) return { line: label, short, current, target };
  const need = (Number(level[1]) - 1) * XP_PER_LEVEL;
  const words = `${need.toLocaleString('en-US')} XP`;
  return { line: `Earn ${words}`, short: words, current: Math.min(xp, need), target: need };
}

export function stateOf(item: ShopItem, { now, xp }: { now: number; xp: number }): ItemState {
  if (item.owned && item.slot) return item.equipped ? { kind: 'worn' } : { kind: 'wear' };
  // Buying a running boost again would restart its clock, not add to it.
  if (item.activeUntil && new Date(item.activeUntil).getTime() > now) return { kind: 'running', until: item.activeUntil };
  switch (item.blockedReasonCode) {
    case 'GRANTED_BY_COLLECTION':
      return { kind: 'prize' };
    case 'ALREADY_OWNED':
      return { kind: 'owned' };
    case 'LOCKED':
      return { kind: 'locked', ...unlockOf(item, xp) };
    case 'FREEZE_BANK_FULL':
      return { kind: 'full', line: "You're holding as many freezes as you can." };
    case 'AT_MAX':
      return { kind: 'full', line: "You're holding as many as you can." };
    case 'HEARTS_FULL':
      return { kind: 'full', line: 'Your hearts are already full.' };
    case 'INSUFFICIENT_COINS':
      return { kind: 'short', by: item.coinsShort };
    default:
      return item.id === 'STREAK_REPAIR' ? { kind: 'repair' } : { kind: 'buy' };
  }
}

export interface Shelves {
  powers: ShopItem[];
  /** Boosts that are working right now. */
  running: ShopItem[];
  frames: ShopItem[];
  backdrops: ShopItem[];
  celebrations: ShopItem[];
  xpEffects: ShopItem[];
  /** Cheaper until Monday. */
  weekly: ShopItem | null;
  /** Only here while the event is. */
  seasonal: ShopItem[];
  /** The next thing worth working towards. */
  goal: ShopItem | null;
}

/** The same thing costs the same wherever it's shown. */
export function dealOf(catalog: ShopCatalog): ShopItem | null {
  const item = catalog.weeklySpecial?.item;
  return item && !item.soldOut ? item : null;
}

export function shelvesOf(catalog: ShopCatalog, { now, unlimitedHearts }: { now: number; unlimitedHearts: boolean }): Shelves {
  const deal = dealOf(catalog);
  const useful = (i: ShopItem) => !(unlimitedHearts && HEART_THINGS.has(i.id));
  const of = (category: string) => (catalog.categories.find((c) => c.category === category)?.items ?? []).filter(useful).map((i) => (i.id === deal?.id ? deal : i));
  const powers = of('POWER_UP').filter((i) => i.id !== 'STREAK_REPAIR' || i.blockedReasonCode === null || i.blockedReasonCode === 'INSUFFICIENT_COINS');
  // Yours first, then what you can have, then what's still to earn.
  const order = (i: ShopItem) => (i.equipped ? 0 : i.owned ? 1 : i.unlock.unlocked && !i.grantOnly ? 2 : i.grantOnly ? 4 : 3);
  const style = (category: string) => of(category).sort((a, b) => order(a) - order(b) || a.price - b.price);
  const [frames, backdrops, celebrations, xpEffects] = ['FRAME', 'BACKGROUND', 'CELEBRATION_FX', 'XP_FX'].map(style);
  const wearable = [...frames, ...backdrops, ...celebrations, ...xpEffects].filter((i) => !i.owned && !i.grantOnly);
  // What's on sale already has a card of its own above.
  const saving = wearable.filter((i) => i.unlock.unlocked && !i.affordable && !i.eventId && i.id !== deal?.id).sort((a, b) => a.price - b.price)[0];
  const chasing = wearable.filter((i) => !i.unlock.unlocked).sort((a, b) => b.unlock.percent - a.unlock.percent)[0];
  return {
    powers,
    running: powers.filter((i) => i.activeUntil && new Date(i.activeUntil).getTime() > now),
    frames,
    backdrops,
    celebrations,
    xpEffects,
    weekly: deal && useful(deal) ? deal : null,
    seasonal: [...frames, ...backdrops, ...celebrations, ...xpEffects].filter((i) => i.eventId && i.id !== deal?.id),
    goal: saving ?? chasing ?? null,
  };
}

/** One honest line for each thing: what it does here, in this app. */
const LINES: Record<string, string> = {
  STREAK_FREEZE: 'Covers one day you miss, so your streak stays alive.',
  XP_BOOST_15: '50% more XP on every lesson, for 15 minutes.',
  XP_BOOST_2X: 'Double XP on every lesson, for 30 minutes.',
  COIN_BOOST_2X: 'Double Coins from every lesson, for 30 minutes.',
  FREEZE_VAULT: 'Room for one more streak freeze, for good.',
  STREAK_REPAIR: 'Brings back the streak you just lost.',
  REFILL_HEARTS: 'Fills your hearts right up.',
  LESSON_RETRY: 'Start a lesson again and keep your hearts.',
  PERFECT_SHIELD: 'One wrong answer costs no heart.',
  CHEST_BRONZE: 'Coins, a power-up or something to wear.',
  CHEST_SILVER: 'More Coins, and better finds.',
  CHEST_GOLD: 'The most Coins and the rarest finds.',
  FRAME_EMBER: 'Five flames for your profile picture.',
  FRAME_FROST: 'A crown of ice, for five days in a row.',
  FRAME_NEBULA: 'A planet of your own, in a ring of stardust.',
  FRAME_CIRCUIT: 'Chips and bright green wiring.',
  FRAME_STUDIO: 'Two spotlights, both on you.',
  FRAME_CHAMPION: 'Gold laurels for Gold league learners.',
  FRAME_LEGEND: 'A crown for thirty days in a row.',
  FRAME_SUPERNOVA: 'The Space set prize. Coins can’t buy it.',
  FRAME_ARCADE_GOLD: 'The Gamer set prize. Coins can’t buy it.',
  FRAME_DIRECTORS_CUT: 'The Creator set prize. Coins can’t buy it.',
  FRAME_HAUNTED: 'A pumpkin, two bats and you. Halloween only.',
  BG_AURORA: 'Northern lights over snowy hills.',
  BG_DEEP_SPACE: 'A ringed planet, a long way from home.',
  BG_ARCADE: 'A neon sunset with invaders.',
  BG_STUDIO_SET: 'Lights, camera, you.',
  BG_GOLDEN_HOUR: 'The sun going down over the sea.',
  BG_COSMIC_TEY: 'Me, drawn in stars!',
  BG_FIRST_SNOW: 'Snow that really falls. Winter Festival only.',
  FX_CONFETTI: 'Twice the paper, plus streamers.',
  FX_STAR_SHOWER: 'Shooting stars instead of confetti.',
  FX_PIXEL_BURST: 'Pixels that jump like an old arcade game.',
  FX_FILM_FLASH: 'Camera flashes and falling photos.',
  FX_PHOENIX: 'A bird of fire rises when you win.',
  FX_ANNIVERSARY: 'Fireworks. Only here in anniversary week.',
  XPFX_SPARK: 'Sparks fly while your XP counts up.',
  XPFX_COMET: 'Your XP lands like a comet.',
  XPFX_COMBO: 'Stacks up your best run of right answers.',
};
export const lineOf = (item: ShopItem): string => LINES[item.id] ?? item.description;

const SLOT_WORD: Record<Slot, string> = { FRAME: 'Around your picture', BACKGROUND: 'Behind your profile', CELEBRATION_FX: 'On every big moment', XP_FX: 'When you finish a lesson' };
export const whereOf = (item: ShopItem): string | null => (item.slot ? SLOT_WORD[item.slot] : null);

/** "Aurora Backdrop" under the heading Backdrops is just "Aurora". */
export const shortName = (item: ShopItem): string => (item.slot === 'FRAME' ? item.name.replace(/ Frame$/, '') : item.slot === 'BACKGROUND' ? item.name.replace(/ Backdrop$/, '') : item.name);

/** "2 days", "9 hours", "12 minutes". */
export function waitWords(ms: number): string {
  const word = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const mins = Math.max(1, Math.floor(ms / 60_000));
  if (mins < 60) return word(mins, 'minute');
  const hours = Math.floor(mins / 60);
  return hours < 48 ? word(hours, 'hour') : word(Math.floor(hours / 24), 'day');
}

/** What a chest can hold, biggest chance first, in plain words. */
export function oddsOf(odds: { label: string; percent: number }[]): { label: string; percent: number }[] {
  const NAME: Record<string, string> = { Coins: 'Extra Coins', 'common item': 'A common find', 'rare item': 'A rare find', 'epic item': 'An epic find', 'legendary item': 'A legendary find' };
  return odds.map((o) => ({ label: NAME[o.label] ?? o.label, percent: o.percent }));
}

// ── Reading ─────────────────────────────────────────────────────────────

export const useShop = () => useSWR<ShopCatalog>(shopKeys.catalog());
export const useFreshUnlocks = () => useSWR<PendingUnlock[]>(shopKeys.fresh, { revalidateOnFocus: false });

/** What this learner is wearing. Nothing before they have an account. */
export function useWorn(): Worn {
  const { signedIn } = useSession();
  const { data } = useSWR<Loadout>(signedIn ? shopKeys.loadout : null, { revalidateOnFocus: false });
  return data?.art ?? {};
}

/** What everyone on a board is wearing, asked for once. */
export function useWornBy(ids: string[]): Record<string, Worn> {
  const { data } = useSWR<Record<string, Worn>>(ids.length ? shopKeys.loadouts(ids) : null, { revalidateOnFocus: false, keepPreviousData: true });
  return data ?? {};
}

// ── Doing ───────────────────────────────────────────────────────────────

const post = <T>(path: string, body?: unknown) => api<T>(path, { method: 'POST', body: body ?? {} });
const newKey = () => `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

/** After anything changes hands: Coins at once, everything else from the server. */
export function useAfterShop() {
  const { mutate } = useSWRConfig();
  const refreshHabits = useRefreshHabits();
  return useCallback(
    (coins?: number) => {
      if (coins !== undefined) void mutate<Stats>(keys.stats(), (s) => s && { ...s, coins }, { revalidate: false });
      return Promise.all([mutate(shopKeys.catalog()), mutate(shopKeys.loadout), refreshHabits()]).then(() => undefined, () => undefined);
    },
    [mutate, refreshHabits],
  );
}

export type Bought = { kind: 'item'; result: PurchaseResult } | { kind: 'chest'; result: ChestOpenResult };

/**
 * Buying. One key per purchase: if the answer gets lost on the way back, the
 * next tap sends the same key, and the server never charges twice.
 */
export function useBuy() {
  const after = useAfterShop();
  const held = useRef(new Map<string, string>());
  return useCallback(
    async (item: ShopItem): Promise<Bought> => {
      const idempotencyKey = held.current.get(item.id) ?? newKey();
      held.current.set(item.id, idempotencyKey);
      const body = { itemId: item.id, idempotencyKey };
      try {
        const bought: Bought = item.category === 'CHEST' ? { kind: 'chest', result: await post<ChestOpenResult>('/api/shop/chest/open', body) } : { kind: 'item', result: await post<PurchaseResult>('/api/shop/purchase', body) };
        held.current.delete(item.id);
        void after(bought.result.coins);
        return bought;
      } catch (err) {
        if (!(err instanceof OfflineError)) held.current.delete(item.id);
        if (err instanceof ApiError) {
          // Whatever it said no to, the shelf was out of date.
          void after();
          if (/already opened/i.test(err.message)) throw new Error('That chest opened while you were offline. What it held is already yours.');
          if (err.body?.code === 'INSUFFICIENT_COINS' || /^Not enough/.test(err.message)) throw new Error("You don't have enough Coins for that yet.");
        }
        throw err;
      }
    },
    [after],
  );
}

/** Puts something on or takes it off. It changes on screen first; a refusal puts it back. */
export function useWear() {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (item: Pick<ShopItem, 'id' | 'slot' | 'art'>, on: boolean) => {
      const slot = item.slot;
      if (!slot) return;
      const put = (i: ShopItem) => (i.slot === slot ? { ...i, equipped: on && i.id === item.id } : i);
      void mutate<ShopCatalog>(
        shopKeys.catalog(),
        (c) => c && { ...c, categories: c.categories.map((g) => ({ ...g, items: g.items.map(put) })), collections: c.collections.map((g) => ({ ...g, items: g.items.map(put), rewardItem: g.rewardItem && put(g.rewardItem) })) },
        { revalidate: false },
      );
      void mutate<Loadout>(shopKeys.loadout, (l) => ({ loadout: { ...l?.loadout, [slot]: on ? item.id : null }, art: { ...l?.art, [slot]: on ? item.art : null } }) as Loadout, { revalidate: false });
      try {
        await mutate(shopKeys.loadout, post<Loadout>('/api/shop/equip', { itemId: item.id, equipped: on }), { revalidate: false });
        void mutate((k) => typeof k === 'string' && k.startsWith('/api/shop/loadouts'));
      } catch (err) {
        void mutate(shopKeys.catalog());
        void mutate(shopKeys.loadout);
        throw err;
      }
    },
    [mutate],
  );
}

export function useClaimSet() {
  const after = useAfterShop();
  return useCallback(
    async (id: string) => {
      const r = await post<CollectionClaimResult>(`/api/shop/collections/${id}/claim`);
      void after(r.coins);
      return r;
    },
    [after],
  );
}

const VISIT = 'shop:visit';
export const VISIT_LADDER = [10, 15, 20, 25, 30, 40, 60];
const dayOf = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** A few Coins for coming by, once a day. Asked for when the shop opens, not on every visit. */
export function useVisitBonus(): VisitResult | null {
  const after = useAfterShop();
  const [bonus, setBonus] = useState<VisitResult | null>(null);
  useEffect(() => {
    const today = dayOf();
    if (storage.get(VISIT) === today) return;
    let gone = false;
    post<VisitResult>(`/api/shop/visit?timezoneOffset=${tz()}`).then(
      (r) => {
        storage.set(VISIT, today);
        if (!r.rewarded) return;
        void after(r.coins);
        if (!gone) setBonus(r);
      },
      () => undefined,
    );
    return () => {
      gone = true;
    };
  }, [after]);
  return bonus;
}

/** Things that unlocked since the last visit. Seeing the shop is seeing them. */
export function useFresh(): ReadonlySet<string> {
  const { data } = useFreshUnlocks();
  const [ids, setIds] = useState<ReadonlySet<string>>(new Set());
  const { mutate } = useSWRConfig();
  const list = data?.map((u) => u.item.id).join(',');
  useEffect(() => {
    if (!list) return;
    const itemIds = list.split(',');
    const t = setTimeout(() => setIds((was) => new Set([...was, ...itemIds])), 0);
    void post('/api/shop/unlocks/seen', { itemIds }).then(
      () => mutate(shopKeys.fresh, [], { revalidate: false }),
      () => undefined,
    );
    return () => clearTimeout(t);
  }, [list, mutate]);
  return ids;
}
