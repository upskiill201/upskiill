/** A medal, won. Several at once share one screen, the rarest on the podium. */
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { Button } from '~/components/Button';
import { OnPodium, Title, useSmall } from '~/components/celebrate/Glory';
import { Buildup, hitMs, Impact, Quake, Slam, useHit } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Award as Drawing, AWARD_LOOK, type AwardId } from '~/components/prize/Award';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import { didIt, gradeOf, markOf, newest, useAwards, useMarkSeen, type NewAward } from '~/lib/awards';
import { say } from '~/lib/voice';
import { wild, lively } from '~/theme/motion';
import { color, deep, mix } from '~/theme/tokens';

const toneOf = (id: AwardId) => deep(mix(AWARD_LOOK[id].tone, 80, color.purple), 60);

export function AwardsWon(props: { /** At least one the app knows. */ unseen: NewAward[]; onDone: () => void }) {
  const hit = useHit('award');
  const [first] = useState(() => newest(props.unseen)[0]);
  const tone = toneOf(first.badgeId);
  return (
    <Quake tone={tone} on={hit}>
      {hit ? (
        <Won {...props} />
      ) : (
        <View style={[styles.dark, { backgroundColor: tone }]}>
          <Buildup tone={tone} ms={hitMs('award')} lights={8}>
            <Drawing id={first.badgeId} grade={gradeOf(first.tier, first.maxTier)} size={150} />
          </Buildup>
        </View>
      )}
    </Quake>
  );
}

function Won({ unseen, onDone }: { unseen: NewAward[]; onDone: () => void }) {
  // Fixed on arrival: marking them seen mustn't empty the screen.
  const [won] = useState(unseen);
  const [medals] = useState(() => newest(unseen));
  const { awards } = useAwards();
  const markSeen = useMarkSeen();
  const small = useSmall();
  const { height } = useWindowDimensions();
  const first = medals[0];
  const rest = medals.slice(1, small ? 4 : 5);
  const many = won.length > 1;
  const [spoken] = useState(() => say.award(first.tier, first.maxTier));
  const size = Math.round(Math.max(130, Math.min(230, height * (rest.length ? 0.23 : 0.28))));
  const look = AWARD_LOOK[first.badgeId];
  const tone = toneOf(first.badgeId);
  const mark = (id: AwardId, level: number) => {
    const target = awards?.find((a) => a.id === id)?.tiers[level - 1]?.target;
    return target === undefined ? undefined : markOf(id, target);
  };
  const keep = () => {
    void markSeen(won);
    onDone();
  };
  return (
    <Stage corner={<ShareButton card={{ kind: 'ACHIEVEMENT', badgeId: first.badgeId, tier: first.tier }} tone={tone} />} tone={tone} at={0.38} says={{ line: spoken, act: 'yes', wait: 1200 }} footer={<Button kind="inverted" tone={tone} label={many ? 'Keep them' : 'Keep it'} onPress={keep} />}>
      <Impact at={0.36} />
      <Confetti pieces={64} top={0.34} />
      <Slam from={2.8}>
        <OnPodium size={size} tone={tone} blaze={mix(look.tone, 60, color.gold)}>
          <Drawing id={first.badgeId} grade={gradeOf(first.tier, first.maxTier)} size={size} mark={mark(first.badgeId, first.tier)} />
        </OnPodium>
      </Slam>
      <Animated.View entering={lively(FadeInDown.delay(420))}>
        <Title tone={tone}>{many ? `${won.length} new awards!` : `${first.tierName}!`}</Title>
        <Txt size={17} weight="bold" center color={color.white}>
          {many ? 'All of them are on your profile now.' : didIt(first.description)}
        </Txt>
      </Animated.View>
      {rest.length > 0 && (
        <View style={styles.row}>
          {rest.map((n, i) => (
            <Animated.View key={n.badgeId} entering={wild(ZoomIn.delay(700 + i * 130))}>
              <Drawing id={n.badgeId} grade={gradeOf(n.tier, n.maxTier)} size={small ? 58 : 72} mark={mark(n.badgeId, n.tier)} />
            </Animated.View>
          ))}
        </View>
      )}
    </Stage>
  );
}

const styles = StyleSheet.create({ dark: { flex: 1 }, row: { flexDirection: 'row', justifyContent: 'center', gap: 10 } });
