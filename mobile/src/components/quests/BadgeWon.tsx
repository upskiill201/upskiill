/** The month's badge, won: it drops in, and the whole screen takes its colour. */
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { monthBadge, monthName } from '@/lib/quests/monthBadges';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Buildup, hitMs, Impact, Quake, Slam, useHit } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Txt } from '~/components/Txt';
import { say } from '~/lib/voice';
import { lively } from '~/theme/motion';
import { color, deep } from '~/theme/tokens';
import { MonthBadge, monthTone } from './MonthBadge';

interface BadgeWonProps {
  monthKey: string;
  goalDays: number;
  onDone: () => void;
}

export function BadgeWon(props: BadgeWonProps) {
  const hit = useHit('award');
  const tone = deep(monthTone(props.monthKey), 55);
  return (
    <Quake tone={tone} on={hit} big>
      <View style={[styles.fill, { backgroundColor: tone }]}>
        {hit ? (
          <Won {...props} />
        ) : (
          <Buildup tone={tone} ms={hitMs('award')} lights={8}>
            <MonthBadge monthKey={props.monthKey} state="earned" size={150} />
          </Buildup>
        )}
      </View>
    </Quake>
  );
}

function Won({ monthKey, goalDays, onDone }: BadgeWonProps) {
  const [spoken] = useState(say.badge);
  const { height } = useWindowDimensions();
  const size = Math.round(Math.max(140, Math.min(230, height * 0.27)));
  const tone = deep(monthTone(monthKey), 55);
  return (
    <Stage tone={tone} at={0.38} says={{ line: spoken, act: 'yes', wait: 1200 }} footer={<Button kind="inverted" tone={tone} label="Put it on my shelf" onPress={onDone} />}>
      <Impact at={0.36} big />
      <Confetti pieces={60} top={0.34} />
      <Slam from={2.6}>
        <OnPodium size={size} tone={tone} blaze={color.gold}>
          <MonthBadge monthKey={monthKey} state="earned" size={size} />
        </OnPodium>
      </Slam>
      <Animated.View entering={lively(FadeInDown.delay(420))}>
        <Title tone={tone}>{monthBadge(monthKey).name}</Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {goalDays} goal days in {monthName(monthKey)}. This badge is yours for good.
        </Txt>
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
