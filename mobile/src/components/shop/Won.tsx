/** It's yours: the moment after buying something, or finishing a set. */
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Chunky, Halo, OnPodium, Title, useCountUp } from '~/components/celebrate/Glory';
import { Buildup, hitMs, Impact, Quake, Slam, useHit } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Burst, Confetti } from '~/components/Confetti';
import { Txt } from '~/components/Txt';
import { useWorn, type ShopItem } from '~/lib/shop';
import { say } from '~/lib/voice';
import { wild, lively } from '~/theme/motion';
import { color } from '~/theme/tokens';
import { Look, MyFace } from './Look';

export interface WonThing {
  item: Pick<ShopItem, 'id' | 'art' | 'category' | 'slot' | 'name'> & { rarity?: string };
  title: string;
  line: string;
  /** Coins that came with it. */
  coins?: number;
}

const TONE = color.purple;

function CoinsToo({ coins }: { coins: number }) {
  const n = useCountUp(coins, 700);
  return (
    <Animated.View entering={wild(ZoomIn.delay(520))} style={styles.coins} accessible accessibilityLabel={`Plus ${coins} Coins`}>
      <Art name="coin" size={56} />
      <Chunky size={46}>{`+${n.toLocaleString()}`}</Chunky>
    </Animated.View>
  );
}

interface WonProps {
  won: WonThing;
  main: { label: string; onPress: () => void };
  also?: { label: string; onPress: () => void };
}

/** Bought: the lights go down on a black shape, then it's theirs, in full colour. The rarer it is, the longer the wait. */
export function Won(props: WonProps) {
  const { item, coins } = props.won;
  const rare = coins !== undefined || (item.rarity !== undefined && item.rarity !== 'COMMON');
  const name = rare ? 'award' : 'quest';
  const hit = useHit(name);
  return (
    <Quake tone={TONE} on={hit} big={rare}>
      <View style={[styles.fill, { backgroundColor: TONE }]}>
        {hit ? (
          <Yours {...props} rare={rare} />
        ) : (
          <Buildup tone={TONE} ms={hitMs(name)} lights={rare ? 10 : 6}>
            {item.category === 'BACKGROUND' ? <Art name="gift" size={120} /> : <Look item={item} size={150} />}
          </Buildup>
        )}
      </View>
    </Quake>
  );
}

function Yours({ won, main, also, rare }: WonProps & { rare: boolean }) {
  const worn = useWorn();
  const { width, height } = useWindowDimensions();
  const [spoken] = useState(() => (won.coins === undefined ? say.bought(won.item.rarity ?? 'COMMON') : say.setDone()));
  const { item } = won;
  const size = Math.round(Math.max(112, Math.min(220, height * (won.coins === undefined ? 0.26 : 0.21))));
  return (
    <Stage
      tone={TONE}
      at={0.36}
      place={item.category === 'BACKGROUND' ? item.art : undefined}
      says={{ line: spoken, act: rare ? 'shades' : 'nice', wait: 1000 }}
      footer={
        <View>
          <Button kind="inverted" tone={TONE} label={main.label} onPress={main.onPress} />
          {also && <Button kind="plain" label={also.label} onPress={also.onPress} />}
        </View>
      }
    >
      <Impact at={0.36} big={rare} />
      {item.category === 'CELEBRATION_FX' ? <Burst art={item.art} pieces={50} width={width} height={height} top={0.36} /> : <Confetti pieces={50} top={0.36} />}
      <Slam from={2.4}>
        {item.category === 'BACKGROUND' ? (
          <View>
            <Halo size={size * 1.5} c={color.white} />
            <MyFace size={size * 0.8} frame={worn.FRAME} turning />
          </View>
        ) : (
          <OnPodium size={size} tone={TONE} still={item.category === 'FRAME'} blaze={color.gold}>
            {item.category === 'FRAME' ? (
              <View style={{ paddingVertical: size * 0.12 }}>
                <MyFace size={size * 0.82} frame={item.art} turning />
              </View>
            ) : (
              <Look item={item} size={size} />
            )}
          </OnPodium>
        )}
      </Slam>
      <Animated.View entering={lively(FadeInDown.delay(260))} style={styles.words}>
        <Title size={38} tone={TONE}>
          {won.title}
        </Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {won.line}
        </Txt>
      </Animated.View>
      {won.coins !== undefined && <CoinsToo coins={won.coins} />}
    </Stage>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  words: { gap: 6 },
  coins: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
