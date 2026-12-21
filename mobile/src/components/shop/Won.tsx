/** It's yours: the moment after buying something, or finishing a set. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Chunky, Halo, OnPodium, Title, useCountUp } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Burst, Confetti } from '~/components/Confetti';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { useWorn, type ShopItem } from '~/lib/shop';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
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
    <Animated.View entering={ZoomIn.delay(520).springify().damping(11)} style={styles.coins} accessible accessibilityLabel={`Plus ${coins} Coins`}>
      <Art name="coin" size={56} />
      <Chunky size={46}>{`+${n.toLocaleString()}`}</Chunky>
    </Animated.View>
  );
}

export function Won({ won, main, also }: { won: WonThing; main: { label: string; onPress: () => void }; also?: { label: string; onPress: () => void } }) {
  const worn = useWorn();
  const { width, height } = useWindowDimensions();
  const [spoken] = useState(() => (won.coins === undefined ? say.bought(won.item.rarity ?? 'COMMON') : say.setDone()));
  useEffect(() => {
    const t = setTimeout(() => {
      play(won.coins === undefined ? 'buy' : 'award');
      haptic.success();
    }, 180);
    return () => clearTimeout(t);
  }, [won.coins]);
  const { item } = won;
  const size = Math.round(Math.max(112, Math.min(220, height * (won.coins === undefined ? 0.26 : 0.21))));
  return (
    <Stage
      tone={TONE}
      at={0.36}
      place={item.category === 'BACKGROUND' ? item.art : undefined}
      says={{ line: spoken, pose: 'cheering', wait: 1000 }}
      footer={
        <View>
          <Button kind="inverted" tone={TONE} label={main.label} onPress={main.onPress} />
          {also && <Button kind="plain" label={also.label} onPress={also.onPress} />}
        </View>
      }
    >
      {item.category === 'CELEBRATION_FX' ? <Burst art={item.art} pieces={50} width={width} height={height} top={0.36} /> : <Confetti pieces={50} top={0.36} />}
      <Animated.View entering={ZoomIn.delay(120).springify().damping(10).stiffness(150)}>
        {item.category === 'BACKGROUND' ? (
          <View>
            <Halo size={size * 1.5} c={color.white} />
            <MyFace size={size * 0.8} frame={worn.FRAME} turning />
          </View>
        ) : (
          <OnPodium size={size} tone={TONE} still={item.category === 'FRAME'}>
            {item.category === 'FRAME' ? (
              <View style={{ paddingVertical: size * 0.12 }}>
                <MyFace size={size * 0.82} frame={item.art} turning />
              </View>
            ) : (
              <Look item={item} size={size} />
            )}
          </OnPodium>
        )}
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(260).springify().damping(14)} style={styles.words}>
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
  words: { gap: 6 },
  coins: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
