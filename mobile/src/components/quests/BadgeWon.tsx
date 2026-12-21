/** The month's badge, won: it drops in, and the whole screen takes its colour. */
import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { monthBadge, monthName } from '@/lib/quests/monthBadges';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { color, deep } from '~/theme/tokens';
import { MonthBadge, monthTone } from './MonthBadge';

export function BadgeWon({ monthKey, goalDays, onDone }: { monthKey: string; goalDays: number; onDone: () => void }) {
  useEffect(() => {
    play('award');
    haptic.success();
  }, []);
  const [spoken] = useState(say.badge);
  const { height } = useWindowDimensions();
  const size = Math.round(Math.max(140, Math.min(230, height * 0.27)));
  const tone = deep(monthTone(monthKey), 55);
  return (
    <Stage tone={tone} at={0.38} says={{ line: spoken, pose: 'cheering', wait: 1200 }} footer={<Button kind="inverted" tone={tone} label="Put it on my shelf" onPress={onDone} />}>
      <Confetti pieces={60} top={0.34} />
      <Animated.View entering={ZoomIn.delay(150).springify().damping(8).stiffness(130)}>
        <OnPodium size={size} tone={tone} glow={monthTone(monthKey)}>
          <MonthBadge monthKey={monthKey} state="earned" size={size} />
        </OnPodium>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(420).springify().damping(13)}>
        <Title tone={tone}>{monthBadge(monthKey).name}</Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {goalDays} goal days in {monthName(monthKey)}. This badge is yours for good.
        </Txt>
      </Animated.View>
    </Stage>
  );
}
