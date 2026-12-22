/** What a thing in the shop looks like: a picture for the shelf, and the real thing, on you, up close. */
import { memo, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Burst } from '~/components/Confetti';
import { Tap } from '~/components/Tap';
import { Chunky } from '~/components/celebrate/Glory';
import { Face } from '~/components/Face';
import { CHEST_SKIN, ChestArt, ChestSkin, type ChestTier } from '~/components/prize/Honors';
import { ICE } from '~/components/prize/kit';
import { Living } from '~/components/prize/Living';
import { POTIONS } from '~/components/prize/Potions';
import { Txt } from '~/components/Txt';
import { Backdrop } from '~/components/wear/Backdrop';
import { FxArt } from '~/components/wear/FxArt';
import { XpEffect } from '~/components/wear/XpEffect';
import { useMe } from '~/lib/queries';
import { type ShopItem, useWorn } from '~/lib/shop';
import { color, mix, tint } from '~/theme/tokens';

type Shown = Pick<ShopItem, 'art' | 'category'>;

export const tierOf = (art: string): ChestTier => (art === 'chest-gold' ? 'GOLD' : art === 'chest-silver' ? 'SILVER' : 'BRONZE');

export const ShopChest = memo(function ShopChest({ art, size, state = 'locked' }: { art: string; size: number; state?: 'locked' | 'ready' }) {
  return (
    <ChestSkin.Provider value={CHEST_SKIN[tierOf(art)]}>
      <ChestArt state={state} size={size} />
    </ChestSkin.Provider>
  );
});

export function MyFace({ size, frame, turning }: { size: number; frame?: string | null; turning?: boolean }) {
  const { data: me } = useMe();
  return <Face userId={me?.id ?? 'me'} url={me?.avatarUrl} size={size} frame={frame} turning={turning} />;
}

/** The picture for a shelf, a set or a prize card. */
export const Look = memo(function Look({ item, size }: { item: Shown; size: number }) {
  const { art, category } = item;
  if (category === 'FRAME')
    return (
      <View style={[styles.middle, { width: size, height: size }]}>
        <MyFace size={size * 0.7} frame={art} />
      </View>
    );
  if (category === 'BACKGROUND')
    return (
      <View style={[styles.view, { width: size, height: size, borderRadius: size * 0.22 }]}>
        <Backdrop art={art} still />
      </View>
    );
  if (category === 'CHEST') return <ShopChest art={art} size={size} />;
  if (category === 'CELEBRATION_FX' || category === 'XP_FX') return <FxArt art={art} size={size} />;
  const Potion = POTIONS[art];
  return Potion ? <Potion size={size} /> : <Art name={art === 'freeze' ? 'ice' : 'heart'} size={size} />;
});

const NIGHT = mix(color.indigo, 56, color.ink);
const PANEL_H = 220;

/** Plays an effect over and over, the way it will look for real. */
function Playing({ item }: { item: Shown }) {
  const reduce = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTurn((n) => n + 1), 4200);
    return () => clearInterval(t);
  }, [reduce, turn]);
  const xp = item.category === 'XP_FX';
  return (
    <Tap accessibilityRole="button" accessibilityLabel="Play it again" onPress={() => setTurn((n) => n + 1)} style={[styles.panel, styles.middle, { backgroundColor: NIGHT }]} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {reduce ? (
        <FxArt art={item.art} size={150} />
      ) : xp ? (
        <View style={item.art === 'xpfx-combo' ? styles.xpHigh : styles.xp}>
          <View style={styles.middle}>
            <Art name="xp" size={78} />
            <View style={styles.sum}>
              <Chunky size={34} s={ICE}>
                +20
              </Chunky>
            </View>
          </View>
          <XpEffect key={turn} art={item.art} combo={4} wait={420} />
        </View>
      ) : (
        <>
          <Txt size={30} weight="display" leading={1.1} center color={color.white} maxFontSizeMultiplier={1}>
            Lesson complete!
          </Txt>
          {width > 0 && <Burst key={turn} art={item.art} pieces={26} width={width} height={PANEL_H} top={0.45} />}
        </>
      )}
    </Tap>
  );
}

/** The real thing: your own face in the frame, your profile in the place, the effect playing. */
export function TryOn({ item }: { item: Shown }) {
  const worn = useWorn();
  switch (item.category) {
    case 'FRAME':
    case 'BACKGROUND': {
      const place = item.category === 'BACKGROUND' ? item.art : worn.BACKGROUND;
      return (
        <View style={[styles.panel, styles.middle]}>
          {place ? <Backdrop art={place} height={PANEL_H} /> : <View style={[StyleSheet.absoluteFill, styles.plain]} />}
          <View style={styles.lift}>
            <MyFace size={118} frame={item.category === 'FRAME' ? item.art : worn.FRAME} turning />
          </View>
        </View>
      );
    }
    case 'CELEBRATION_FX':
    case 'XP_FX':
      return <Playing item={item} />;
    default:
      return (
        <View style={[styles.middle, styles.alone]}>
          <Living size={150}>
            <Look item={item} size={150} />
          </Living>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  middle: { alignItems: 'center', justifyContent: 'center' },
  view: { overflow: 'hidden' },
  panel: { height: PANEL_H, borderRadius: 28, overflow: 'hidden', alignSelf: 'stretch' },
  plain: { backgroundColor: tint(color.brand, 24) },
  lift: { marginBottom: 14 },
  alone: { height: 172 },
  xp: { marginTop: 60 },
  xpHigh: { marginBottom: 88 },
  sum: { marginTop: -16 },
});
