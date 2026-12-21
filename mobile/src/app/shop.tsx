/** The shop: where Coins go. Help for your streak and XP, chests, and things to wear. */
import { router } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Modal, Pressable, RefreshControl, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ShopCollection } from '@/lib/shop/types';
import { Art } from '~/components/Art';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { GiftModal, type Prize } from '~/components/celebrate/Gift';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { page } from '~/components/Scene';
import { ItemSheet } from '~/components/shop/ItemSheet';
import { Look, MyFace, ShopChest, tierOf } from '~/components/shop/Look';
import { Price, Tag } from '~/components/shop/Price';
import { Stall } from '~/components/shop/Stall';
import { Won, type WonThing } from '~/components/shop/Won';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { Backdrop } from '~/components/wear/Backdrop';
import { useNow } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { HOME } from '~/lib/nav';
import { useStats } from '~/lib/queries';
import { lineOf, shelvesOf, shortName, stateOf, unlockOf, useAfterShop, useClaimSet, useFresh, useShop, useVisitBonus, useWear, VISIT_LADDER, waitWords, type Bought, type ShopItem } from '~/lib/shop';
import { play, playTap } from '~/lib/sounds';
import { color, mix, shade, tint } from '~/theme/tokens';

const n = (x: number) => x.toLocaleString('en-US');
/** iOS shows one sheet at a time: the last has to be gone before the next comes. */
const SWAP_MS = 320;

/** The first words on the "it's yours" screen for things that aren't worn. */
function boughtWords(item: ShopItem): { title: string; line: string } {
  switch (item.id) {
    case 'STREAK_FREEZE':
      return { title: 'Your streak is safer', line: 'Miss a day and this freeze covers it, by itself.' };
    case 'FREEZE_VAULT':
      return { title: 'One more space', line: 'You can hold one more streak freeze from now on.' };
    case 'XP_BOOST_15':
    case 'XP_BOOST_2X':
    case 'COIN_BOOST_2X':
      return { title: "It's working now!", line: lineOf(item) };
    default:
      return { title: "It's yours!", line: lineOf(item) };
  }
}

type Gift = { id: string; rarity?: string; prizes: Prize[]; openLine: string; item: ShopItem; wearable: { id: string; slot: ShopItem['slot']; art: string } | null };

export default function Shop() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { data: catalog, error, isValidating, mutate } = useShop();
  const { data: stats } = useStats();
  const now = useNow(10_000);
  const bonus = useVisitBonus();
  const fresh = useFresh();
  const refresh = useAfterShop();
  const wear = useWear();
  const claim = useClaimSet();
  const [pulling, setPulling] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [won, setWon] = useState<WonThing | null>(null);
  const [gift, setGift] = useState<Gift | null>(null);
  const [claiming, setClaiming] = useState<string | null>(null);
  const [claimError, setClaimError] = useState<string | null>(null);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(later.current), []);

  const xp = stats?.xp ?? 0;
  const coins = stats?.coins ?? catalog?.coins;
  const shelves = catalog && shelvesOf(catalog, { now, unlimitedHearts: stats?.unlimitedHearts ?? false });
  // Every price on this page comes from the same list, the sheet's too.
  const everything = shelves && catalog ? [...shelves.powers, ...shelves.frames, ...shelves.backdrops, ...shelves.celebrations, ...shelves.xpEffects, ...catalog.chests.flatMap((c) => c.item ?? []), ...catalog.collections.flatMap((c) => c.rewardItem ?? [])] : [];
  const opened = everything.find((i) => i.id === open) ?? null;
  const [openedAt, setOpenedAt] = useState(0);
  const deals = catalog?.weeklySpecial && openedAt ? Math.max(0, catalog.weeklySpecial.resetsInMs - (now - openedAt)) : (catalog?.weeklySpecial?.resetsInMs ?? 0);
  useEffect(() => {
    if (!catalog) return;
    const t = setTimeout(() => setOpenedAt(Date.now()), 0);
    return () => clearTimeout(t);
  }, [catalog]);

  const show = (item: ShopItem) => {
    haptic.tap();
    setOpen(item.id);
  };
  const next = (then: () => void) => {
    setOpen(null);
    clearTimeout(later.current);
    later.current = setTimeout(then, SWAP_MS);
  };
  const bought = (item: ShopItem, b: Bought) =>
    next(() => {
      if (b.kind === 'item') {
        setWon({ item, ...boughtWords(item) });
        return;
      }
      const { reward } = b.result;
      const found = reward.item;
      const prizes: Prize[] = [{ label: `+${n(reward.coins)} Coins`, art: 'coin' }];
      if (found) prizes.unshift({ label: found.name, draw: (size) => <Look item={found} size={size} /> });
      const boost = reward.item?.category === 'POWER_UP' && /BOOST/.test(reward.item.id);
      setGift({
        id: `${item.id}-${Date.now()}`,
        item,
        prizes,
        wearable: reward.item?.slot ? { id: reward.item.id, slot: reward.item.slot, art: reward.item.art } : null,
        rarity: reward.item?.rarity,
        openLine: reward.substituted ? 'You have everything of that kind already, so it paid Coins.' : boost ? 'Your boost has started. Use it while it lasts!' : reward.item ? 'A find, and some Coins back.' : 'Straight into your pocket.',
      });
    });
  const claimSet = async (set: ShopCollection) => {
    if (claiming) return;
    setClaiming(set.id);
    setClaimError(null);
    try {
      const r = await claim(set.id);
      if (r.rewardItem) setWon({ item: { ...r.rewardItem, category: 'FRAME' }, title: 'Set complete!', line: `You found everything in the ${set.name.replace(/ Collection$/, '')} set.`, coins: r.rewardCoins });
    } catch (err) {
      haptic.error();
      play('error');
      setClaimError(err instanceof Error ? err.message : "That didn't work. Try again in a moment.");
    } finally {
      setClaiming(null);
    }
  };
  const putOn = (item: Pick<ShopItem, 'id' | 'slot' | 'art'>) => {
    play('toggleOn');
    void wear(item, true).catch(() => undefined);
  };

  const shelf = { now, xp, fresh, onOpen: show };
  return (
    <View style={page.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            progressViewOffset={insets.top}
            onRefresh={() => {
              setPulling(true);
              void refresh().finally(() => setPulling(false));
            }}
          />
        }
      >
        <Stall />
        <View style={[page.body, styles.body]}>
          <Txt size={34} weight="display" center leading={1.1} accessibilityRole="header">
            Tey&apos;s shop
          </Txt>
          {!catalog || !shelves ? (
            error ? (
              <LoadFailed line="I couldn't open the shop. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
            ) : (
              <View style={styles.gap} accessible accessibilityLabel="Opening the shop">
                <Skeleton height={180} radius={28} />
                <Skeleton height={88} radius={24} />
                <Skeleton height={88} radius={24} />
                <Skeleton height={170} radius={28} />
              </View>
            )
          ) : (
            <>
              {bonus?.reward !== undefined && <Visit day={bonus.visitStreak} reward={bonus.reward} />}
              {shelves.running.map((i) => (
                <Pressable key={i.id} accessibilityRole="button" onPress={() => show(i)} style={styles.running}>
                  <Look item={i} size={48} />
                  <View style={styles.flex}>
                    <Txt size={18} weight="display" leading={1.15} color={color.correctInk}>
                      {i.name} is on
                    </Txt>
                    <Tag item={i} now={now} xp={xp} />
                  </View>
                  <View style={styles.use}>
                    <Button
                      tone={color.correctDark}
                      label="Use it"
                      onPress={() => {
                        play('start');
                        router.dismissTo(HOME);
                      }}
                    />
                  </View>
                </Pressable>
              ))}

              {shelves.seasonal.map((i) => (
                <Deal key={i.id} item={i} over={catalog.event?.name ?? 'Special'} note={catalog.event?.discountPercent ? `${catalog.event.discountPercent}% off almost everything` : 'Only here for now'} now={now} xp={xp} onOpen={show} />
              ))}
              {shelves.weekly && <Deal item={shelves.weekly} over="Deal of the week" note={`Goes back up in ${waitWords(deals)}`} now={now} xp={xp} onOpen={show} />}

              {shelves.goal && <Goal item={shelves.goal} coins={coins ?? 0} xp={xp} onOpen={show} />}

              <Section title="Power-ups">
                {shelves.powers.map((i, k) => (
                  <Animated.View key={i.id} entering={arrive(k)}>
                    <Pressable accessibilityRole="button" accessibilityLabel={`${i.name}. ${lineOf(i)}`} onPress={() => show(i)} style={styles.power}>
                      <Look item={i} size={66} />
                      <View style={styles.flex}>
                        <Txt size={18.5} weight="display" leading={1.15}>
                          {i.name}
                        </Txt>
                        <Txt size={13.5} weight="bold" leading={1.3} color={color.textSecondary}>
                          {lineOf(i)}
                        </Txt>
                        <View style={styles.left}>
                          <Tag item={i} now={now} xp={xp} size={15} />
                        </View>
                      </View>
                      {fresh.has(i.id) && <New />}
                    </Pressable>
                  </Animated.View>
                ))}
              </Section>

              <Section title="Mystery chests" line="Always Coins inside. Sometimes something to keep.">
                <View style={styles.chests}>
                  <View style={styles.plank} />
                  {catalog.chests.map(
                    (c) =>
                      c.item && (
                        <Pressable key={c.tier} accessibilityRole="button" accessibilityLabel={c.name} onPress={() => c.item && show(c.item)} style={styles.chest}>
                          <ShopChest art={c.item.art} size={Math.min(104, (width - 76) / 3)} state={stateOf(c.item, { now, xp }).kind === 'buy' ? 'ready' : 'locked'} />
                          <Txt size={16} weight="display" center leading={1.2} maxFontSizeMultiplier={1.15}>
                            {c.name.split(' ')[0]}
                          </Txt>
                          <Tag item={c.item} now={now} xp={xp} size={12.5} />
                          {fresh.has(c.item.id) && <New />}
                        </Pressable>
                      ),
                  )}
                </View>
              </Section>

              <Section title="Frames" line="Around your picture, on your profile and in leagues.">
                <Row items={shelves.frames} {...shelf} w={118} picture={(i) => <View style={styles.frame}><MyFace size={74} frame={i.art} /></View>} />
              </Section>
              <Section title="Backdrops" line="The place behind your profile.">
                <Row items={shelves.backdrops} {...shelf} w={172} picture={(i) => <View style={styles.place}><Backdrop art={i.art} still /></View>} />
              </Section>
              <Section title="Celebrations" line="What bursts when you win.">
                <Row items={shelves.celebrations} {...shelf} w={134} picture={(i) => <View style={[styles.fx, styles.night]}><Look item={i} size={82} /></View>} />
              </Section>
              <Section title="XP effects" line="For the end of every lesson.">
                <Row items={shelves.xpEffects} {...shelf} w={134} picture={(i) => <View style={[styles.fx, styles.sky]}><Look item={i} size={82} /></View>} />
              </Section>

              <Section title="Sets" line="Find every piece and a frame Coins can't buy is yours.">
                {claimError && (
                  <Txt size={14.5} weight="bold" color={color.wrongInk} accessibilityLiveRegion="assertive">
                    {claimError}
                  </Txt>
                )}
                {catalog.collections.map((c) => (
                  <SetCard key={c.id} set={c} busy={claiming === c.id} onOpen={show} onClaim={() => void claimSet(c)} />
                ))}
              </Section>
            </>
          )}
        </View>
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => {
          haptic.tap();
          playTap('back');
          router.back();
        }}
        style={[styles.back, { top: insets.top + 6 }]}
      >
        <Glyph name="back" size={24} color={color.ink} />
      </Pressable>
      <View style={[styles.purse, { top: insets.top + 6 }]} accessible accessibilityLabel={`You have ${coins ?? 0} Coins`}>
        <Art name="coin" size={26} />
        <Animated.View key={coins} entering={ZoomIn.springify().damping(12)}>
          <Txt size={18} weight="heavy" leading={1.25} maxFontSizeMultiplier={1.15}>
            {coins === undefined ? '–' : n(coins)}
          </Txt>
        </Animated.View>
      </View>

      {catalog && <ItemSheet item={opened} catalog={{ ...catalog, coins: coins ?? catalog.coins }} xp={xp} now={now} onClose={() => setOpen(null)} onBought={bought} />}
      <Modal visible={won !== null} animationType="fade">
        {won && (
          <Won
            won={won}
            main={
              won.item.slot
                ? {
                    label: 'Put it on',
                    onPress: () => {
                      putOn(won.item);
                      setWon(null);
                    },
                  }
                : /BOOST/.test(won.item.id)
                  ? {
                      label: 'Start a lesson',
                      onPress: () => {
                        setWon(null);
                        later.current = setTimeout(() => router.dismissTo(HOME), SWAP_MS);
                      },
                    }
                  : { label: 'Lovely', onPress: () => setWon(null) }
            }
            also={won.item.slot || /BOOST/.test(won.item.id) ? { label: won.item.slot ? 'Not now' : 'Stay in the shop', onPress: () => setWon(null) } : undefined}
          />
        )}
      </Modal>
      <GiftModal
        gift={
          gift && {
            id: gift.id,
            title: gift.item.name,
            prizes: gift.prizes,
            openLine: gift.openLine,
            rarity: gift.rarity,
            chest: tierOf(gift.item.art),
            tone: gift.item.art === 'chest-gold' ? color.brandDeep : gift.item.art === 'chest-silver' ? mix(color.brand, 70, color.green) : color.purple,
            doneLabel: gift.wearable ? 'Put it on' : 'Lovely',
            onDone: () => {
              if (gift.wearable) putOn(gift.wearable);
              setGift(null);
            },
            also: gift.wearable ? { label: 'Not now', onPress: () => setGift(null) } : undefined,
          }
        }
      />
    </View>
  );
}

function Section({ title, line, children }: { title: string; line?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View>
        <Txt size={24} weight="display" leading={1.15} accessibilityRole="header">
          {title}
        </Txt>
        {line && (
          <Txt size={14.5} weight="bold" color={color.textSecondary}>
            {line}
          </Txt>
        )}
      </View>
      {children}
    </View>
  );
}

const New = () => (
  <View style={styles.new}>
    <Txt size={12} weight="heavy" leading={1.2} color={color.white} maxFontSizeMultiplier={1}>
      New
    </Txt>
  </View>
);

/** A shelf you push along. */
function Row({ items, w, now, xp, fresh, picture, onOpen }: { items: ShopItem[]; w: number; now: number; xp: number; fresh: ReadonlySet<string>; picture: (i: ShopItem) => ReactNode; onOpen: (i: ShopItem) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row} contentContainerStyle={styles.rowIn} decelerationRate="fast" snapToInterval={w + 12}>
      {items.map((i) => {
        const shut = !i.owned && (!i.unlock.unlocked || i.grantOnly);
        return (
          <Pressable key={i.id} accessibilityRole="button" accessibilityLabel={`${i.name}. ${lineOf(i)}`} onPress={() => onOpen(i)} style={[styles.item, { width: w }]}>
            <View style={shut && styles.shut}>{picture(i)}</View>
            <Txt size={15.5} weight="display" center leading={1.2} numberOfLines={1} maxFontSizeMultiplier={1.1}>
              {shortName(i)}
            </Txt>
            <Tag item={i} now={now} xp={xp} size={12.5} />
            {fresh.has(i.id) && <New />}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** Something that won't be like this for long: the thing itself, wide, with its price on it. */
function Deal({ item, over, note, now, xp, onOpen }: { item: ShopItem; over: string; note: string; now: number; xp: number; onOpen: (i: ShopItem) => void }) {
  const place = item.category === 'BACKGROUND';
  const state = stateOf(item, { now, xp });
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${over}. ${item.name}. ${note}`} onPress={() => onOpen(item)} style={[styles.deal, place && styles.dealPale]}>
      {place && (
        <View style={styles.dealPlace}>
          <Backdrop art={item.art} height={180} />
        </View>
      )}
      {!place && (
        <View style={styles.dealLook}>
          <Look item={item} size={128} />
        </View>
      )}
      <View style={styles.ribbon}>
        <Txt size={13.5} weight="heavy" leading={1.25} color={color.ink} maxFontSizeMultiplier={1.1}>
          {over}
        </Txt>
      </View>
      <View style={styles.dealFoot}>
        <View style={styles.flex}>
          <Txt size={20} weight="display" leading={1.15} numberOfLines={1}>
            {shortName(item)}
          </Txt>
          <Txt size={13} weight="bold" color={color.textSecondary} leading={1.3}>
            {note}
          </Txt>
        </View>
        {state.kind === 'buy' || state.kind === 'short' ? <Price item={item} size={18} /> : <Tag item={item} now={now} xp={xp} size={13.5} />}
      </View>
    </Pressable>
  );
}

/** The next thing within reach, and how close it is. */
function Goal({ item, coins, xp, onOpen }: { item: ShopItem; coins: number; xp: number; onOpen: (i: ShopItem) => void }) {
  const saving = item.unlock.unlocked;
  const u = unlockOf(item, xp);
  const [have, need] = saving ? [coins, item.price] : [u.current, u.target];
  return (
    <Pressable accessibilityRole="button" onPress={() => onOpen(item)} style={styles.goal}>
      <Look item={item} size={72} />
      <View style={styles.flex}>
        <Txt size={18} weight="display" leading={1.15}>
          {saving ? `${n(need - have)} Coins from ${shortName(item)}` : `${shortName(item)} is close`}
        </Txt>
        <Txt size={13.5} weight="bold" color={color.inkSoft} style={styles.goalLine}>
          {saving ? 'Quest chests are the quickest way.' : `${u.line} to open it.`}
        </Txt>
        <Bar tone={saving ? color.gold : color.brand} back={color.white} value={have / Math.max(1, need)} label={`${n(have)} / ${n(need)}`} />
      </View>
    </Pressable>
  );
}

function Visit({ day, reward }: { day: number; reward: number }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setTimeout(() => {
      play('coins');
      haptic.success();
    }, 500);
    return () => clearTimeout(t);
  }, []);
  const today = Math.min(day, VISIT_LADDER.length) - 1;
  return (
    <Animated.View entering={reduce ? undefined : ZoomIn.delay(350).springify().damping(14)} style={styles.visit} accessible accessibilityLabel={`${reward} Coins for coming by. Day ${day}.`}>
      <View style={styles.visitTop}>
        <Art name="coin" size={46} />
        <View style={styles.flex}>
          <Txt size={21} weight="display" leading={1.15}>
            +{reward} Coins for coming by
          </Txt>
          <Txt size={13.5} weight="bold" color={color.inkSoft}>
            {today < VISIT_LADDER.length - 1 ? `Come back tomorrow for ${VISIT_LADDER[today + 1]}.` : `${reward} again tomorrow.`}
          </Txt>
        </View>
      </View>
      <View style={styles.days}>
        {VISIT_LADDER.map((c, i) => (
          <View key={c} style={[styles.day, i < today && styles.dayPast, i === today && styles.dayNow]}>
            <Txt size={13} weight="heavy" leading={1.2} color={i === today ? color.white : i < today ? color.ink : color.inkSoft} maxFontSizeMultiplier={1}>
              {c}
            </Txt>
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const SET_TONE: Record<string, string> = { SPACE: mix(color.indigo, 46, color.ink), GAMER: mix(color.purple, 60, color.ink), CREATOR: mix(color.wrong, 52, color.ink) };

function SetCard({ set, busy, onOpen, onClaim }: { set: ShopCollection; busy: boolean; onOpen: (i: ShopItem) => void; onClaim: () => void }) {
  const tone = SET_TONE[set.id] ?? color.ink;
  return (
    <View style={[styles.set, { backgroundColor: tone }]}>
      <View style={styles.setTop}>
        <View style={styles.flex}>
          <Txt size={23} weight="display" leading={1.1} color={color.white}>
            {set.name.replace(/ Collection$/, '')}
          </Txt>
          <Txt size={14} weight="bold" color={color.onColorSoft}>
            {set.claimed ? 'Complete. The frame is yours.' : `Win the frame and ${n(set.rewardCoins)} Coins.`}
          </Txt>
        </View>
        {set.rewardItem && (
          <Pressable accessibilityRole="button" accessibilityLabel={set.rewardItem.name} onPress={() => set.rewardItem && onOpen(set.rewardItem)} hitSlop={8}>
            <MyFace size={62} frame={set.rewardItem.art} />
          </Pressable>
        )}
      </View>
      <View style={styles.pieces}>
        {set.items.map((i) => (
          <Pressable key={i.id} accessibilityRole="button" accessibilityLabel={`${i.name}${i.owned ? ', yours' : ''}`} onPress={() => onOpen(i)} style={[styles.piece, !i.owned && styles.missing]}>
            <Look item={i} size={48} />
            {i.owned && (
              <View style={styles.tick}>
                <Glyph name="check" size={12} strokeWidth={4.6} color={color.white} />
              </View>
            )}
          </Pressable>
        ))}
      </View>
      {set.claimable ? <Button kind="inverted" tone={shade(tone, 100)} label="Claim the frame" busy={busy} onPress={onClaim} /> : !set.claimed && <Bar tone={color.gold} back={color.white} value={set.ownedCount / Math.max(1, set.totalCount)} label={`${set.ownedCount} / ${set.totalCount}`} />}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: 14 },
  left: { alignItems: 'flex-start', marginTop: 5 },
  body: { paddingBottom: 56 },
  back: { position: 'absolute', left: 12, width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: color.border, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  purse: { position: 'absolute', right: 12, height: 44, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 22, borderWidth: 2, borderColor: color.border, backgroundColor: color.white, paddingLeft: 9, paddingRight: 15 },
  section: { gap: 12, marginTop: 14 },
  power: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 26, backgroundColor: color.section, paddingVertical: 13, paddingLeft: 12, paddingRight: 16 },
  chests: { flexDirection: 'row', justifyContent: 'space-between', borderRadius: 28, backgroundColor: tint(color.amber, 13), paddingHorizontal: 10, paddingTop: 16, paddingBottom: 14 },
  plank: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 62, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, backgroundColor: tint(color.amber, 26) },
  chest: { flex: 1, alignItems: 'center', gap: 1 },
  row: { marginHorizontal: -20 },
  rowIn: { gap: 12, paddingHorizontal: 20, paddingTop: 6 },
  item: { alignItems: 'center', gap: 3, paddingBottom: 2 },
  shut: { opacity: 0.55 },
  frame: { width: 118, height: 118, borderRadius: 28, backgroundColor: color.section, alignItems: 'center', justifyContent: 'center' },
  place: { width: 172, height: 126, borderRadius: 26, overflow: 'hidden' },
  fx: { width: 134, height: 118, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  night: { backgroundColor: mix(color.indigo, 40, color.ink) },
  sky: { backgroundColor: tint(color.brand, 14) },
  new: { position: 'absolute', top: -5, right: -2, borderRadius: 11, backgroundColor: color.wrong, paddingHorizontal: 9, paddingVertical: 4 },
  running: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 26, backgroundColor: color.correctBg, padding: 14 },
  use: { width: 104 },
  deal: { height: 212, borderRadius: 30, overflow: 'hidden', backgroundColor: mix(color.indigo, 56, color.ink) },
  dealPale: { backgroundColor: color.section },
  // Ends behind the price, so the ground it stands on can be seen.
  dealPlace: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 38 },
  dealLook: { position: 'absolute', left: 0, right: 0, top: 8, alignItems: 'center' },
  ribbon: { position: 'absolute', left: 12, top: 12, borderRadius: 13, backgroundColor: color.gold, paddingHorizontal: 11, paddingVertical: 5 },
  dealFoot: { position: 'absolute', left: 8, right: 8, bottom: 8, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 23, backgroundColor: color.white, paddingHorizontal: 15, paddingVertical: 9 },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 26, backgroundColor: tint(color.gold, 20), padding: 14 },
  goalLine: { marginBottom: 8 },
  visit: { gap: 12, borderRadius: 28, backgroundColor: tint(color.gold, 28), padding: 16 },
  visitTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  days: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: color.white },
  dayPast: { backgroundColor: tint(color.gold, 75) },
  dayNow: { backgroundColor: color.correctDark },
  set: { gap: 14, borderRadius: 30, padding: 18 },
  setTop: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingRight: 10 },
  pieces: { flexDirection: 'row', gap: 8 },
  piece: { flex: 1, aspectRatio: 1, maxWidth: 76, borderRadius: 18, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  missing: { opacity: 0.45 },
  tick: { position: 'absolute', right: -4, top: -4, width: 22, height: 22, borderRadius: 11, backgroundColor: color.correctDark, alignItems: 'center', justifyContent: 'center' },
});
