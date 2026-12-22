/** The end of a lesson: Tey on the podium, the score ringing in, then the streak. */
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { comboRung } from '@/lib/lesson/hype';
import type { ShareCardRequest } from '@/lib/share/types';
import { ShareButton } from '~/components/share/ShareButton';
import { OnPodium, ScoreRing, TeyLine, Title } from '~/components/celebrate/Glory';
import { Buildup, hitMs, Quake, Slam, useHit } from '~/components/celebrate/Reveal';
import { actFor, Slash } from '~/components/celebrate/Slash';
import { Stage } from '~/components/celebrate/Stage';
import { Streak } from '~/components/celebrate/Streak';
import { Confetti } from '~/components/Confetti';
import { GOLD, ICE, stuff } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { Tey } from '~/components/Tey';
import { XpEffect } from '~/components/wear/XpEffect';
import { useWorn } from '~/lib/shop';
import { finishKind, say } from '~/lib/voice';
import type { LessonResult } from '~/shared/course-types';
import { wild } from '~/theme/motion';
import { color, dusk } from '~/theme/tokens';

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
  /** Their bonus came out of the pot. */
  pot?: boolean;
  /** How many questions there were: one light each before a perfect score. */
  rounds: number;
  /** The most right answers in a row. */
  bestCombo: number;
  share: ShareCardRequest | null;
  onRetry: () => void;
  onExit: () => void;
}

/** The breath, the hit, then the score. */
export function Finish(props: FinishProps) {
  const { perfect, isReview, accuracy, rounds, bestCombo } = props;
  const [slashed, setSlashed] = useState(false);
  const kind = finishKind({ isReview, perfect, run: bestCombo });
  const name = perfect ? 'perfect' : 'complete';
  const hit = useHit(name);
  const tone = perfect ? color.purple : color.brand;
  return (
    <Quake tone={hit && !slashed ? dusk(tone) : tone} on={hit} big={perfect}>
      {hit && slashed ? (
        <View style={[styles.fill, { backgroundColor: tone }]}>
          <Score {...props} />
        </View>
      ) : hit ? (
        <Slash kind={kind} title={TITLE[kind]} tone={tone} onDone={() => setSlashed(true)} />
      ) : (
        <View style={[styles.fill, { backgroundColor: tone }]}>
          <Buildup tone={tone} ms={hitMs(name)} lights={perfect && !isReview && accuracy !== null ? rounds : 0}>
            {perfect && <Art name="perfect" size={104} />}
          </Buildup>
        </View>
      )}
    </Quake>
  );
}

function Score({ save, expectedXp, accuracy, perfect, isReview, pot, bestCombo, share, onRetry, onExit }: FinishProps) {
  const worn = useWorn();
  const { height } = useWindowDimensions();
  const [onStreak, setOnStreak] = useState(false);
  const kind = finishKind({ isReview, perfect, run: bestCombo });
  const [line] = useState(() => say.lesson(kind, bestCombo));
  const [act] = useState(() => actFor(kind));

  const result = save.status === 'saved' ? save.result : null;
  if (onStreak && result?.newStreakDays) return <Streak days={result.newStreakDays} onDone={onExit} />;

  const from = result?.xpBreakdown;
  const parts = from
    ? [
        { n: from.lesson, of: 'lesson' },
        { n: from.combo, of: pot ? 'from the pot' : (comboRung(bestCombo)?.name.toLowerCase() ?? 'in a row') },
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
      <Confetti pieces={perfect ? 90 : 44} top={0.3} />
      <View style={styles.hero}>
        <TeyLine over line={spoken} wait={700} />
        <Animated.View entering={wild(ZoomIn)}>
          <OnPodium size={hero} tone={tone} glow={perfect ? color.gold : color.white} still>
            <Tey act={act} first="yes" size={hero} floating />
          </OnPodium>
        </Animated.View>
      </View>
      <Slam>
        <Title size={perfect ? 46 : 40} tone={tone}>
          {TITLE[kind]}
        </Title>
      </Slam>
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
            <Animated.View key={p.of} entering={wild(ZoomIn.delay(900 + i * 190))} style={styles.part}>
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
  fill: { flex: 1 },
  hero: { alignItems: 'center' },
  parts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 7 },
  part: { borderRadius: 16, backgroundColor: color.chip, paddingHorizontal: 12, paddingVertical: 5 },
  scores: { flexDirection: 'row', justifyContent: 'center', gap: 8, alignSelf: 'stretch' },
});
