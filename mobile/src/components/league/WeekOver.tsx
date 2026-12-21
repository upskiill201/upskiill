/** The week is over: the old trophy leaves, the new one lands. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { isShareableLeague } from '@/lib/share/types';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Trophy } from '~/components/prize/Trophy';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import type { WeekResult } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { leagueTone, resultWords } from '~/lib/league';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import { color } from '~/theme/tokens';

export function WeekOver({ result, onDone }: { result: WeekResult; onDone: () => void }) {
  const reduce = useReducedMotion();
  const moves = result.toTier !== result.league;
  const [landed, setLanded] = useState(reduce || !moves);
  const words = resultWords(result);
  const [spoken] = useState(() => say.week(result.outcome, result.rank));
  const { height } = useWindowDimensions();
  const size = Math.round(Math.max(140, Math.min(230, height * 0.27)));
  useEffect(() => {
    const t = setTimeout(
      () => {
        setLanded(true);
        play(words.good ? 'promoted' : 'weekDone');
        haptic[words.good ? 'success' : 'press']();
      },
      moves && !reduce ? 1100 : 150,
    );
    return () => clearTimeout(t);
  }, [moves, reduce, words.good]);
  const tier = landed ? result.toTier : result.league;
  const tone = leagueTone(tier);
  return (
    <Stage corner={landed && isShareableLeague(result.rank, result.outcome) && <ShareButton card={{ kind: 'LEAGUE', weekStart: result.weekStart.slice(0, 10) }} tone={tone} />} tone={tone} at={0.4} says={landed ? { line: spoken, pose: words.good ? 'cheering' : 'thinking', wait: 800 } : undefined} footer={<Button kind="inverted" tone={tone} label={words.good ? 'Start the new week' : 'Win it back'} onPress={onDone} />}>
      {landed && words.good && <Confetti pieces={60} top={0.32} />}
      <Txt size={17} weight="heavy" center color={color.onColorSoft}>
        Last week&apos;s league
      </Txt>
      <View style={[styles.trophy, { height: size * 1.25 }]}>
        <Animated.View key={tier} entering={ZoomIn.springify().damping(9).stiffness(140)} exiting={ZoomOut.duration(160)}>
          <OnPodium size={size} tone={tone}>
            <Trophy tier={tier} size={size} />
          </OnPodium>
        </Animated.View>
      </View>
      {landed && (
        <Animated.View entering={FadeInDown.delay(180).springify().damping(13)} style={styles.words}>
          <Title size={38} tone={tone}>
            {words.title}
          </Title>
          <Txt size={17} weight="bold" center color={color.white}>
            {words.line}
          </Txt>
        </Animated.View>
      )}
    </Stage>
  );
}

const styles = StyleSheet.create({
  trophy: { justifyContent: 'center' },
  words: { gap: 8 },
});
