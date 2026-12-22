/** A chest that fights back: two taps wake it, the third sets it off. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { Art, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { Confetti } from '~/components/Confetti';
import { BUILD_MS, OpeningChest } from '~/components/prize/OpeningChest';
import { CHEST_SKIN, ChestSkin, type ChestTier } from '~/components/prize/Honors';
import { GOLD, ICE } from '~/components/prize/kit';
import { Living } from '~/components/prize/Living';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { lively, CALM, LIVELY } from '~/theme/motion';
import { color, mix, shade } from '~/theme/tokens';
import { Chunky, Podium, Title, useCountUp } from './Glory';
import { Blaze } from './parts';
import { Impact, Quake } from './Reveal';
import { Stage } from './Stage';

const TAPS = 3;
/** The room changes colour with every tap, hotter each time. */
const HEATED = [null, color.brand, mix(color.purple, 55, color.wrong), shade(mix(color.amber, 40, color.wrong), 90)];
const LINE = ['', 'It moved! Again!', 'One more tap!', 'Here it comes…'];

export interface Prize {
  label: string;
  art?: ArtName;
  /** A picture of its own, when it isn't one of the everyday drawings. */
  draw?: (size: number) => ReactNode;
}

interface GiftProps {
  title: string;
  /** What's inside, or how to find out: the server pays, and says what it paid. */
  prizes: Prize[] | (() => Promise<Prize[]>);
  openLine?: string;
  doneLabel?: string;
  /** A second thing to do once it's open. */
  also?: { label: string; onPress: () => void };
  /** How rare the find is: Tey gets louder. */
  rarity?: string;
  /** A chest from the shop is made of something else. */
  chest?: ChestTier;
  tone?: string;
  onDone: (won: boolean) => void;
}

export function Gift({ title, prizes, openLine = 'Save your progress to keep them.', doneLabel = 'Keep them safe', tone: own = color.purple, also, chest, rarity, onDone }: GiftProps) {
  const reduce = useReducedMotion();
  const [taps, setTaps] = useState(0);
  const [won, setWon] = useState<Prize[] | null>(Array.isArray(prizes) ? prizes : null);
  const [stuck, setStuck] = useState<string | null>(null);
  const [shut] = useState(say.chestShut);
  const lines = { shut, open: useMemo(() => say.chestOpen(rarity), [rarity]) };
  const asking = useRef(false);
  // It builds for a moment, and for as long as the answer takes.
  const [built, setBuilt] = useState(false);
  useEffect(() => {
    if (taps < TAPS) return;
    const t = setTimeout(() => setBuilt(true), reduce ? 0 : BUILD_MS);
    return () => clearTimeout(t);
  }, [taps, reduce]);
  const open = built && taps >= TAPS && won !== null;
  const building = taps >= TAPS && !open;
  const tone = open ? own : (HEATED[Math.min(taps, TAPS)] ?? own);

  const burst = useRef(false);
  useEffect(() => {
    if (!open || burst.current) return;
    burst.current = true;
    haptic.success();
    play('chestOpen');
    won?.forEach((_, i) => setTimeout(() => play('prize'), 650 + i * 170));
  }, [open, won]);

  const ask = () => {
    if (Array.isArray(prizes) || won || asking.current) return;
    asking.current = true;
    prizes()
      .then(setWon, (err: unknown) => {
        haptic.error();
        play('error');
        setTaps(0);
        setBuilt(false);
        setStuck(err instanceof Error ? err.message : "It wouldn't open. Try again in a moment.");
      })
      .finally(() => {
        asking.current = false;
      });
  };

  const tap = () => {
    if (taps >= TAPS) return;
    // Asked for on the first tap, so it's here by the third.
    ask();
    setStuck(null);
    const next = taps + 1;
    setTaps(next);
    haptic[next === 1 ? 'press' : 'heavy']();
    play(next === 1 ? 'chestTap1' : 'chestTap2');
  };
  const { height } = useWindowDimensions();
  const hero = Math.round(Math.max(236, Math.min(400, height * 0.44)));
  const box = Math.min(250, hero * 0.82);
  const one = won?.length === 1;
  const small = height < 700;
  const art = Math.round(Math.min(one ? 150 : 118, hero * (one && !small ? 0.36 : 0.3)));
  // Opened, the chest sinks back so what was in it has the light to itself.
  const back = useSharedValue(0);
  useEffect(() => {
    if (open) back.set(reduce ? 1 : withDelay(620, withSpring(1, CALM)));
  }, [open, reduce, back]);
  const sink = useAnimatedStyle(() => ({ transform: [{ scale: 1 - back.get() * (small ? 0.54 : 0.42) }] }));

  const scene = (
    <Quake tone={tone} on={taps > 0} beat={open ? TAPS + 1 : taps} big={open}>
    <View style={[styles.fill, { backgroundColor: tone }]}>
    <Stage
      tone={tone}
      at={0.42}
      says={open ? { line: lines.open, act: 'blown', wait: 1300 } : { line: stuck ?? (taps === 0 ? lines.shut : LINE[taps]), act: stuck ? 'oops' : taps === 0 ? 'scheme' : 'wow', wait: taps === 0 && !stuck ? 700 : 0 }}
      footer={
        <Animated.View key={open ? 'won' : 'shut'} entering={open ? FadeIn.delay(reduce ? 0 : 1100) : undefined} style={building && styles.hush} pointerEvents={building ? 'none' : 'auto'}>
          <Button kind="inverted" tone={tone} label={open ? doneLabel : 'Tap the chest'} onPress={open ? () => onDone(true) : tap} />
          {open && also && <Button kind="plain" label={also.label} onPress={also.onPress} />}
          {stuck && <Button kind="plain" label="Not now" onPress={() => onDone(false)} />}
        </Animated.View>
      }
    >
      {open && <Impact at={0.5} big={rarity !== undefined && !/common/i.test(rarity)} />}
      {open && <Confetti pieces={70} top={0.44} />}
      <Animated.View key={open ? 'won' : 'shut'} entering={lively(FadeInDown.delay(open && !reduce ? 220 : 0))} style={styles.words}>
        <Title size={36} tone={tone}>
          {open ? 'All yours!' : title}
        </Title>
        {open && (
          <Txt size={17} weight="bold" center color={color.onColorSoft}>
            {openLine}
          </Txt>
        )}
      </Animated.View>
      <View style={[styles.hero, { height: hero }]}>
        <View style={styles.floor}>
          <Podium width={Math.min(270, hero * 0.85)} tone={tone} />
        </View>
        <Animated.View style={[styles.chest, sink]}>
          <Pressable accessibilityRole="button" accessibilityLabel="Treasure chest" onPress={tap}>
            <OpeningChest phase={open ? 'open' : building ? 'building' : 'shut'} taps={taps} size={box} />
          </Pressable>
        </Animated.View>
        {open && (
          <View style={styles.prizes}>
            {won.map((prize, i) => (
              <Rising key={prize.label} from={hero * 0.45} toward={one ? 0 : i === 0 ? 70 : -70} wait={560 + i * 190}>
                <PrizeInLight prize={prize} size={art} number={one && !small ? 60 : 46} wait={800 + i * 190} />
              </Rising>
            ))}
          </View>
        )}
      </View>
    </Stage>
    </View>
    </Quake>
  );
  return chest ? <ChestSkin.Provider value={CHEST_SKIN[chest]}>{scene}</ChestSkin.Provider> : scene;
}

/** Thrown up out of the chest, and caught by the light. */
function Rising({ from, toward, wait, children }: { from: number; toward: number; wait: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (!reduce) t.set(withDelay(wait, withSpring(1, LIVELY)));
  }, [reduce, t, wait]);
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    return { opacity: Math.min(1, p * 5), transform: [{ translateX: toward * (1 - p) }, { translateY: from * (1 - p) }, { scale: 0.2 + 0.8 * p }] };
  });
  return <Animated.View style={[styles.prize, fly]}>{children}</Animated.View>;
}

/** The thing itself, and how much of it: "+50 Coins" is a solid +50. */
function PrizeInLight({ prize, size, number, wait }: { prize: Prize; size: number; number: number; wait: number }) {
  const [, amount, unit] = /^\+?([\d,]+) (.+)$/.exec(prize.label) ?? [];
  const n = useCountUp(Number(amount?.replace(/,/g, '') ?? 0), wait);
  return (
    <View style={styles.middle} accessible accessibilityLabel={prize.label}>
      <Blaze size={size} />
      <Living size={size}>{prize.draw?.(size) ?? (prize.art && <Art name={prize.art} size={size} />)}</Living>
      {amount ? (
        <View style={[styles.middle, styles.amount]}>
          <Chunky size={number} s={prize.art === 'ice' ? ICE : GOLD}>{`+${n.toLocaleString()}`}</Chunky>
          <Txt size={18} weight="heavy" center leading={1.2} color={color.white} style={styles.unit}>
            {unit}
          </Txt>
        </View>
      ) : (
        <Title size={number === 60 ? 28 : 22} tone={color.ink}>
          {prize.label}
        </Title>
      )}
    </View>
  );
}

/** The same chest over whatever screen you're on. */
export function GiftModal({ gift }: { gift: (GiftProps & { id: string }) | null }) {
  return (
    <Modal visible={gift !== null} animationType="fade">
      {gift && <Gift key={gift.id} {...gift} />}
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  words: { gap: 4, minHeight: 64, justifyContent: 'flex-end' },
  hero: { alignSelf: 'stretch', justifyContent: 'flex-end', alignItems: 'center' },
  floor: { position: 'absolute', bottom: -24 },
  chest: { transformOrigin: 'center bottom' },
  prizes: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 8 },
  prize: { flex: 1, maxWidth: 220, alignItems: 'center' },
  middle: { alignItems: 'center' },
  amount: { marginTop: -10 },
  unit: { marginTop: -8 },
  hush: { opacity: 0 },
});
