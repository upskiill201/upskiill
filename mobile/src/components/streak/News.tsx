/** Streak news that can't wait: a freeze saved it, or it ended and can still come back. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { ICE } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { timeLeft, useNow } from '~/lib/habits';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { color, mix } from '~/theme/tokens';
import { useRepair, type Offer } from './Repair';

const NIGHT = mix(color.indigo, 45, color.ink);

const useHero = () => Math.round(Math.max(130, Math.min(210, useWindowDimensions().height * 0.25)));

function Words({ title, line, tone }: { title: string; line: string; tone: string }) {
  return (
    <Animated.View entering={FadeInDown.delay(260).springify().damping(13)} style={styles.words}>
      <Title size={36} tone={tone}>
        {title}
      </Title>
      <Txt size={17} weight="bold" center color={color.white}>
        {line}
      </Txt>
    </Animated.View>
  );
}

export function StreakSaved({ days, freezesLeft, onDone }: { days: number; freezesLeft: number; onDone: () => void }) {
  const [spoken] = useState(() => say.streakSaved(days));
  const size = useHero();
  useEffect(() => {
    play('streakSaved');
    haptic.success();
  }, []);
  return (
    <Stage tone={color.brandDeep} at={0.36} says={{ line: spoken, pose: 'cheering', wait: 1100 }} footer={<Button kind="inverted" tone={color.brandDeep} label="Thaw it with a lesson" onPress={onDone} />}>
      <Animated.View entering={ZoomIn.springify().damping(9).stiffness(140)}>
        <OnPodium size={size} tone={color.brandDeep} glow={ICE.m}>
          <Art name="ice" size={size} />
        </OnPodium>
      </Animated.View>
      <Words tone={color.brandDeep} title={`A freeze saved your ${days}-day streak`} line={`You missed a day, and it held. ${freezesLeft === 0 ? 'That was your last freeze.' : `You have ${freezesLeft} left.`}`} />
    </Stage>
  );
}

export function StreakEnded({ offer, onRepaired, onDone }: { offer: Offer; onRepaired: (days: number) => void; onDone: () => void }) {
  const [spoken] = useState(say.streakLost);
  const size = useHero();
  const r = useRepair(offer, onRepaired);
  const left = timeLeft(offer.expiresAt, useNow());
  useEffect(() => {
    play('streakLost');
    haptic.warning();
  }, []);
  return (
    <Stage
      tone={NIGHT}
      at={0.36}
      says={{ line: spoken, pose: 'thinking', wait: 1100 }}
      footer={
        <View>
          {r.error && (
            <Txt weight="bold" center color={color.white} accessibilityLiveRegion="polite">
              {r.error}
            </Txt>
          )}
          {r.affordable && <Button kind="inverted" tone={NIGHT} label={r.label} busy={r.busy} onPress={() => void r.repair()} />}
          <Button kind={r.affordable ? 'plain' : 'inverted'} tone={NIGHT} label="Start a new one" onPress={onDone} />
        </View>
      }
    >
      <Animated.View entering={ZoomIn.springify().damping(12).stiffness(120)}>
        <OnPodium size={size} tone={NIGHT} glow={color.amber}>
          <Art name="pace5" size={size} />
        </OnPodium>
      </Animated.View>
      <Words
        tone={NIGHT}
        title={`Your ${offer.lostStreak}-day streak ended`}
        line={r.affordable ? `You can bring it back${left ? ` for the next ${left}` : ''}, as if you never missed a day.` : `Bringing it back costs ${offer.costCoins} Coins, and you need ${r.short} more.${left ? ` The offer lasts ${left}.` : ''}`}
      />
    </Stage>
  );
}

const styles = StyleSheet.create({
  words: { gap: 10 },
});
