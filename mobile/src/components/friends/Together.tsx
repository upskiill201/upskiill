/** Two faces, two torn colours, one crash in the middle: you're friends now. */
import { use, useState, type ReactNode } from 'react';
import { Modal, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Title } from '~/components/celebrate/Glory';
import { at, Blaze, Inset, pop, useClock, type Clock } from '~/components/celebrate/parts';
import { hitMs, Impact, Quake, useHit } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Face } from '~/components/Face';
import { Txt } from '~/components/Txt';
import { first } from '~/lib/network';
import { newFriend } from '~/lib/moments';
import { useMe } from '~/lib/queries';
import { useSignal } from '~/lib/signal';
import { say } from '~/lib/voice';
import type { Person } from '~/shared/network-types';
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

const TONE = color.purple;
const HIT = hitMs('friend');

/** The other half of the screen, with a torn edge down the middle. */
const torn = (w: number, h: number) => `M0 0H${w * 0.62}L${w * 0.5} ${h * 0.2}L${w * 0.6} ${h * 0.24}L${w * 0.44} ${h * 0.5}L${w * 0.55} ${h * 0.54}L${w * 0.38} ${h}H0Z`;

function Band({ t }: { t: Clock }) {
  const { width: w, height: h } = useWindowDimensions();
  const from = use(Inset);
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: -w * 1.1 * (1 - at(t.get(), 0, 210)) ** 2 - w * 1.2 * at(t.get(), HIT, 200) }] }));
  return (
    <Animated.View style={[styles.band, { left: -from.x, top: -from.y }, slide]}>
      <Svg width={w} height={h}>
        <Path d={torn(w, h)} fill={color.gold} />
        <Path d={torn(w, h)} fill={color.brand} transform="translate(-13 0)" />
      </Svg>
    </Animated.View>
  );
}

export function Together({ who, asked = false, children, onDone }: { who: Person; /** They still have to say yes. */ asked?: boolean; children?: ReactNode; onDone: () => void }) {
  const { data: me } = useMe();
  const { width: w, height: h } = useWindowDimensions();
  const hit = useHit('friend');
  const t = useClock(HIT + 900);
  const name = first(who.name);
  const [line] = useState(() => (asked ? `Meet ${name}. I have a good feeling about you two.` : say.friends(name)));
  const size = Math.round(Math.max(104, Math.min(150, h * 0.17)));
  const mine = useAnimatedStyle(() => ({ transform: [{ translateX: side(t.get(), -1, w, size) }, { rotate: `${-10 * (1 - at(t.get(), HIT, 300))}deg` }, { scale: 1 + (pop(at(t.get(), HIT, 520)) - 1) * (t.get() > HIT ? 0.22 : 0) }] }));
  const theirs = useAnimatedStyle(() => ({ transform: [{ translateX: side(t.get(), 1, w, size) }, { rotate: `${10 * (1 - at(t.get(), HIT, 300))}deg` }, { scale: 1 + (pop(at(t.get(), HIT, 520)) - 1) * (t.get() > HIT ? 0.22 : 0) }] }));
  const fire = useAnimatedStyle(() => ({ opacity: at(t.get(), HIT, 60), transform: [{ scale: Math.max(0.01, pop(at(t.get(), HIT + 40, 560))) }] }));
  return (
    <Quake tone={TONE} on={hit} big>
      <View style={[styles.fill, { backgroundColor: TONE }]}>
        <Stage
          tone={TONE}
          says={hit ? { line, act: 'floss', wait: 900 } : undefined}
          footer={hit ? <Button kind="inverted" tone={TONE} label={asked ? 'Lovely' : "Let's learn"} onPress={onDone} /> : undefined}
        >
          <Band t={t} />
          {hit && <Impact at={0.38} />}
          {hit && <Confetti pieces={50} top={0.32} />}
          <View style={[styles.pair, { height: size * 1.5, width: size * 2 }]}>
            <View style={{ position: 'absolute', left: size * 0.25, top: 0 }}>{hit && <Blaze size={size * 1.5} />}</View>
            <Animated.View style={[styles.face, { borderRadius: size }, mine]}>
              <Face userId={me?.id ?? 'me'} url={me?.avatarUrl} size={size} />
            </Animated.View>
            <Animated.View style={[styles.face, { borderRadius: size }, theirs]}>
              <Face userId={who.id} url={who.avatar} size={size} />
            </Animated.View>
            <Animated.View style={[styles.fire, { bottom: -size * 0.12 }, fire]}>
              <Art name={asked ? 'friends' : 'flame'} size={size * 0.62} />
            </Animated.View>
          </View>
          <View style={styles.words}>
            {hit && (
              <Animated.View entering={lively(FadeInDown.delay(160))} style={styles.words}>
                <Title tone={TONE}>{asked ? `We asked ${name}!` : `You and ${name}!`}</Title>
                {children ?? (
                  <Txt size={17} weight="bold" center color={color.white}>
                    {asked ? `If ${name} says yes, you'll learn side by side.` : `You're friends now. Learn on the same day and your fire grows.`}
                  </Txt>
                )}
              </Animated.View>
            )}
          </View>
        </Stage>
      </View>
    </Quake>
  );
}

/** From off the screen to just short of each other, back a little, then together. */
function side(ms: number, way: -1 | 1, w: number, size: number): number {
  'worklet';
  const come = at(ms, 0, 230);
  const back = at(ms, 230, HIT - 330);
  const crash = at(ms, HIT - 100, 100);
  const near = size * 0.42;
  return way * (near + w * 0.75 * (1 - come) ** 2 + (size * 0.35 * Math.sin((back * Math.PI) / 2) + size * 0.25) * (1 - crash * crash));
}

/** Lives over the whole app. */
export function TogetherHost() {
  const who = useSignal(newFriend);
  const close = () => newFriend.set(null);
  return (
    <Modal visible={who !== null} animationType="fade" onRequestClose={close} statusBarTranslucent>
      {who && <Together key={who.id} who={who} onDone={close} />}
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  band: { position: 'absolute', pointerEvents: 'none' },
  pair: { alignItems: 'center', justifyContent: 'center' },
  face: { position: 'absolute', borderWidth: 5, borderColor: color.white, backgroundColor: color.white },
  fire: { position: 'absolute', alignSelf: 'center' },
  words: { minHeight: 96, gap: 8 },
});
