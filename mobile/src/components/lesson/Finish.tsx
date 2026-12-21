/** The end of a lesson: Tey on the podium, the score ringing in, then the streak. */
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Button } from '~/components/Button';
import { comboRung } from '@/lib/lesson/hype';
import type { ShareCardRequest } from '@/lib/share/types';
import { ShareButton } from '~/components/share/ShareButton';
import { OnPodium, ScoreRing, TeyLine, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Streak } from '~/components/celebrate/Streak';
import { Confetti } from '~/components/Confetti';
import { GOLD, ICE, stuff } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { Tey } from '~/components/Tey';
import { XpEffect } from '~/components/wear/XpEffect';
import { haptic } from '~/lib/haptics';
import { useWorn } from '~/lib/shop';
import { play } from '~/lib/sounds';
import { finishKind, say } from '~/lib/voice';
import type { LessonResult } from '~/shared/course-types';
import { color } from '~/theme/tokens';

export type SaveState = { status: 'saving' } | { status: 'saved'; result: LessonResult } | { status: 'later' } | { status: 'failed'; message: string };

const TITLE = { practice: 'Practice done!', perfect: 'Perfect lesson!', onFire: "You're on fire!", standard: 'Lesson complete!' };
const LIME = stuff(color.correct);

interface FinishProps {
  save: SaveState;
  expectedXp: number;
  /** First-try score, 0–100; null when there was no practice. */
  accuracy: number | null;
  perfect: boolean;
  isReview: boolean;
  /** The most right answers in a row. */
  bestCombo: number;
  share: ShareCardRequest | null;
  onRetry: () => void;
  onExit: () => void;
}

export function Finish({ save, expectedXp, accuracy, perfect, isReview, bestCombo, share, onRetry, onExit }: FinishProps) {
  const worn = useWorn();
  const { height } = useWindowDimensions();
  const [onStreak, setOnStreak] = useState(false);
  const kind = finishKind({ isReview, perfect, run: bestCombo });
  const [line] = useState(() => say.lesson(kind, bestCombo));
  useEffect(() => {
    play(perfect ? 'perfect' : 'complete');
    haptic.success();
  }, [perfect]);

  const result = save.status === 'saved' ? save.result : null;
  if (onStreak && result?.newStreakDays) return <Streak days={result.newStreakDays} onDone={onExit} />;

  const from = result?.xpBreakdown;
  const parts = from
    ? [
        { n: from.lesson, of: 'lesson' },
        { n: from.combo, of: comboRung(bestCombo)?.name.toLowerCase() ?? 'in a row' },
        { n: from.perfect, of: 'perfect' },
        { n: from.section, of: 'unit done' },
        { n: from.boost, of: 'XP boost' },
      ].filter((p) => p.n > 0)
    : [];

  const tone = perfect ? color.purple : color.brand;
  // What happened to the save comes before anything clever.
  const spoken = save.status === 'later' ? "You're offline, so I saved this on your phone. Your XP lands when you're back online." : save.status === 'failed' ? save.message : line;
  const hero = Math.round(Math.max(112, Math.min(210, height * (height < 640 ? 0.2 : 0.245))));
  return (
    <Stage corner={share && result && <ShareButton card={share} tone={tone} />}
      tone={tone}
      at={0.36}
      footer={
        save.status === 'failed' ? (
          <View>
            <Button kind="inverted" tone={tone} label="Try again" onPress={onRetry} />
            <Button kind="plain" label="Leave" onPress={onExit} />
          </View>
        ) : (
          <Button
            kind="inverted"
            tone={tone}
            label="Continue"
            busy={save.status === 'saving'}
            onPress={() => {
              if (result?.isFirstStreakOfDay && result.newStreakDays) setOnStreak(true);
              else onExit();
            }}
          />
        )
      }
    >
      <Confetti pieces={perfect ? 60 : 38} top={0.3} />
      <View style={styles.hero}>
        <TeyLine over line={spoken} wait={700} />
        <Animated.View entering={ZoomIn.springify().damping(10).stiffness(150)}>
          <OnPodium size={hero} tone={tone} glow={perfect ? color.gold : color.white} still>
            <Tey pose="cheering" size={hero} />
          </OnPodium>
        </Animated.View>
      </View>
      <Animated.View entering={FadeInDown.delay(160).springify().damping(13)}>
        <Title tone={tone}>{TITLE[kind]}</Title>
      </Animated.View>
      <View style={styles.scores}>
        <ScoreRing key={`xp-${result !== null}`} art="xp" value={result?.xpEarned ?? (isReview ? 0 : expectedXp)} label="XP" s={perfect ? GOLD : ICE}>
          <XpEffect art={worn.XP_FX} combo={bestCombo} />
        </ScoreRing>
        {(result?.coinsEarned ?? 0) > 0 && <ScoreRing art="coin" value={result?.coinsEarned ?? 0} label="Coins" s={GOLD} order={1} />}
        {accuracy !== null && <ScoreRing art={accuracy === 100 ? 'perfect' : 'target'} value={accuracy} sign="%" label="First try" s={perfect ? ICE : LIME} full={accuracy / 100} order={2} />}
      </View>
      {parts.length > 1 && height >= 640 && (
        <View style={styles.parts}>
          {parts.map((p, i) => (
            <Animated.View key={p.of} entering={ZoomIn.delay(900 + i * 190).springify().damping(10)} style={styles.part}>
              <Txt size={15} weight="heavy" leading={1.25} color={color.white} maxFontSizeMultiplier={1.15}>
                <Txt size={17} weight="display" color={color.gold} maxFontSizeMultiplier={1.15}>
                  {i > 0 ? '+' : ''}
                  {p.n}
                </Txt>{' '}
                {p.of}
              </Txt>
            </Animated.View>
          ))}
        </View>
      )}
    </Stage>
  );
}


const styles = StyleSheet.create({
  hero: { alignItems: 'center' },
  parts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 7 },
  part: { borderRadius: 16, backgroundColor: color.chip, paddingHorizontal: 12, paddingVertical: 5 },
  scores: { flexDirection: 'row', justifyContent: 'center', gap: 8, alignSelf: 'stretch' },
});
