/** The week is over. Up: the new trophy is a black shape until the light goes through it. Down: the old one cracks and falls to bits. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { isShareableLeague } from '@/lib/share/types';
import { Button } from '~/components/Button';
import { OnPodium, Podium, Title } from '~/components/celebrate/Glory';
import { at, Shatter, useClock } from '~/components/celebrate/parts';
import { Buildup, hitMs, Impact, Quake, Slam } from '~/components/celebrate/Reveal';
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
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

const BREAK_AT = 720;
const DOWN_MS = 1560;

export function WeekOver({ result, onDone }: { result: WeekResult; onDone: () => void }) {
  const reduce = useReducedMotion();
  const words = resultWords(result);
  const down = result.toTier !== result.league && !words.good;
  const up = result.toTier !== result.league && words.good;
  const [landed, setLanded] = useState(reduce);
  const grand = up || result.outcome === 'CHAMPION';
  const name = grand ? 'promoted' : 'weekDone';
  const ms = down ? DOWN_MS : hitMs(name);
  useEffect(() => {
    play(name, { wait: (ms - hitMs(name)) / 1000 });
    if (down && !reduce) {
      play('crack', { wait: (BREAK_AT - 380) / 1000, level: 0.6 });
      play('crack', { wait: BREAK_AT / 1000 });
    }
    const crack = setTimeout(haptic.heavy, down ? BREAK_AT : ms);
    const land = setTimeout(
      () => {
        setLanded(true);
        haptic[words.good ? 'success' : 'press']();
      },
      reduce ? 0 : ms,
    );
    return () => {
      clearTimeout(crack);
      clearTimeout(land);
    };
  }, [name, down, reduce, ms, words.good]);
  const tone = leagueTone(landed ? result.toTier : result.league);
  return (
    <Quake tone={tone} on={landed} big={grand}>
      <View style={[styles.fill, { backgroundColor: tone }]}>
        {landed ? (
          <Landed result={result} onDone={onDone} />
        ) : !down ? (
          <Buildup tone={leagueTone(result.toTier)} ms={ms} lights={grand ? 10 : 0} lit={!grand}>
            <Trophy tier={result.toTier} size={190} />
          </Buildup>
        ) : (
          <Broken result={result} />
        )}
      </View>
    </Quake>
  );
}

const useSize = () => Math.round(Math.max(140, Math.min(230, useWindowDimensions().height * 0.27)));

function Broken({ result }: { result: WeekResult }) {
  const size = useSize();
  const t = useClock(DOWN_MS);
  const tone = leagueTone(result.league);
  const jolt = useAnimatedStyle(() => {
    const now = t.get();
    const shake = now > BREAK_AT ? Math.exp(-(now - BREAK_AT) / 140) * 12 : 0;
    return { transform: [{ translateX: Math.sin(now * 0.09) * shake }, { translateY: Math.cos(now * 0.12) * shake }] };
  });
  const dark = useAnimatedStyle(() => ({ opacity: at(t.get(), BREAK_AT + 500, 300) }));
  return (
    <Animated.View style={[styles.fill, styles.middle, jolt]} accessible={false}>
      <View style={{ marginBottom: -size * 0.15, zIndex: 1 }}>
        <Shatter size={size} from={BREAK_AT} t={t}>
          <Trophy tier={result.league} size={size} />
        </Shatter>
      </View>
      <Podium width={size * 1.12} tone={tone} />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: leagueTone(result.toTier), pointerEvents: 'none' }, dark]} />
    </Animated.View>
  );
}

function Landed({ result, onDone }: { result: WeekResult; onDone: () => void }) {
  const words = resultWords(result);
  const [spoken] = useState(() => say.week(result.outcome, result.rank));
  const size = useSize();
  const tone = leagueTone(result.toTier);
  return (
    <Stage
      corner={isShareableLeague(result.rank, result.outcome) && <ShareButton card={{ kind: 'LEAGUE', weekStart: result.weekStart.slice(0, 10) }} tone={tone} />}
      tone={tone}
      says={{ line: spoken, act: words.good ? 'rock' : 'sulk', wait: 800 }}
      footer={<Button kind="inverted" tone={tone} label={words.good ? 'Start the new week' : 'Win it back'} onPress={onDone} />}
    >
      {words.good && <Impact at={0.38} big />}
      {words.good && <Confetti pieces={70} top={0.32} />}
      <Txt size={17} weight="heavy" center color={color.onColorSoft} style={styles.front}>
        Last week&apos;s league
      </Txt>
      <Slam from={2.4}>
        <OnPodium size={size} tone={tone} blaze={words.good ? color.gold : undefined}>
          <Trophy tier={result.toTier} size={size} />
        </OnPodium>
      </Slam>
      <Animated.View entering={lively(FadeInDown.delay(180))} style={styles.words}>
        <Title size={38} tone={tone}>
          {words.title}
        </Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {words.line}
        </Txt>
      </Animated.View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  middle: { alignItems: 'center', justifyContent: 'center' },
  words: { gap: 8 },
  front: { zIndex: 1 },
});
