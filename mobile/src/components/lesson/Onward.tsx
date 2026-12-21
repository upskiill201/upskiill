/** The last thing a lesson does: open the door to the next one. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { sessionName } from '@/lib/lesson/hype';
import { Button } from '~/components/Button';
import { Chunky, OnPodium, TeyLine, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { useMusic } from '~/lib/music';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { color } from '~/theme/tokens';

export function Onward({ title, today, tone, onGo, onHome }: { /** The next lesson. */ title: string; /** Lessons finished today on this phone, this one included. */ today: number; tone: string; onGo: () => void; onHome: () => void }) {
  useMusic('glow');
  const { height } = useWindowDimensions();
  const [line] = useState(() => say.onward(today));
  useEffect(() => {
    const t = setTimeout(() => {
      play('stay');
      haptic.press();
    }, 260);
    return () => clearTimeout(t);
  }, []);
  const hero = Math.round(Math.max(110, Math.min(200, height * 0.22)));
  return (
    <Stage
      tone={tone}
      at={0.34}
      footer={
        <View>
          <Button kind="inverted" tone={tone} label="Start it now" onPress={onGo} />
          <Button kind="plain" label="Back to my path" onPress={onHome} />
        </View>
      }
    >
      <View style={styles.hero}>
        <TeyLine over line={line} />
        <Animated.View entering={ZoomIn.springify().damping(10).stiffness(150)}>
          <OnPodium size={hero} tone={tone} glow={color.white} still>
            <Tey pose="pointing" size={hero} />
          </OnPodium>
        </Animated.View>
      </View>
      {today >= 2 && (
        <Animated.View entering={ZoomIn.delay(260).springify().damping(9)}>
          <Chunky size={height < 640 ? 36 : 46}>{sessionName(today)}</Chunky>
        </Animated.View>
      )}
      <Animated.View entering={FadeInDown.delay(420).springify().damping(13)} style={styles.next}>
        <Txt size={17} weight="heavy" center color={color.onColorSoft}>
          Next lesson
        </Txt>
        <Title size={title.length > 34 ? 28 : 34} tone={tone}>
          {title}
        </Title>
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center' },
  next: { gap: 2 },
});
