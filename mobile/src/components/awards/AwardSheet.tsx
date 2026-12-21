/** One family of medals up close: every level, when it was won, and what the next one takes. */
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { AWARD_LOOK } from '~/components/prize/Award';
import { Living } from '~/components/prize/Living';
import { ShareButton } from '~/components/share/ShareButton';
import { Sheet } from '~/components/Sheet';
import { Txt } from '~/components/Txt';
import { progressLine, useMarkSeen, type Award } from '~/lib/awards';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color, tint } from '~/theme/tokens';
import { Medal } from './Medal';

export function AwardSheet({ award, onClose }: { award: Award | null; onClose: () => void }) {
  return (
    <Sheet open={award !== null} onClose={onClose} label={award ? `${award.title} award` : 'Award'}>
      {award && <Body award={award} onClose={onClose} />}
    </Sheet>
  );
}

function Body({ award, onClose }: { award: Award; onClose: () => void }) {
  const { height } = useWindowDimensions();
  const [level, setLevel] = useState(Math.max(1, award.won));
  const tier = award.tiers[level - 1];
  const markSeen = useMarkSeen();
  useEffect(() => {
    const fresh = award.tiers.filter((t) => t.isUnlocked && t.isNew);
    if (fresh.length) void markSeen(fresh.map((t) => ({ badgeId: award.id, tier: t.level })));
    // Once, for the family that was opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const size = Math.min(190, height * (height < 640 ? 0.19 : 0.23));
  const tone = AWARD_LOOK[award.id].tone;
  const medal = <Medal award={award} level={level} size={size} />;
  return (
    <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
      <View style={[styles.top, { height: size * 1.12 }]}>
        <Animated.View key={level} entering={ZoomIn.springify().damping(12).stiffness(170)}>
          {tier.isUnlocked ? <Living size={size}>{medal}</Living> : medal}
        </Animated.View>
        {tier.isUnlocked && (
          <View style={styles.corner}>
            <ShareButton key={level} card={{ kind: 'ACHIEVEMENT', badgeId: award.id, tier: tier.level }} />
          </View>
        )}
      </View>
      <View style={styles.words} accessibilityLiveRegion="polite">
        <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
          {tier.name}
        </Txt>
        <Txt size={16} weight="bold" center leading={1.35} color={color.inkSoft}>
          {tier.description}
        </Txt>
        {tier.isUnlocked && tier.unlockedAt && (
          <Txt size={15} weight="heavy" center color={color.correctInk}>
            Won on {new Date(tier.unlockedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
          </Txt>
        )}
        {!tier.isUnlocked && award.next && award.next.level !== level && (
          <Txt size={15} weight="heavy" center color={color.textSecondary}>
            Win {award.next.name} first.
          </Txt>
        )}
      </View>
      {award.next?.level === level && award.id !== 'novice' && (
        <View style={styles.bar}>
          <Bar value={award.part} tone={tone} height={22} />
          <Txt size={15} weight="heavy" center color={color.inkSoft}>
            {progressLine(award)}
          </Txt>
        </View>
      )}
      {award.tiers.length > 1 && (
        <View style={styles.levels} accessibilityRole="radiogroup">
          {award.tiers.map((t) => (
            <Pressable
              key={t.level}
              accessibilityRole="radio"
              accessibilityState={{ checked: t.level === level }}
              accessibilityLabel={`${t.name}, ${t.isUnlocked ? 'won' : 'not won yet'}`}
              onPress={() => {
                haptic.select();
                play('next');
                setLevel(t.level);
              }}
              style={[styles.level, t.level === level && { backgroundColor: tint(tone, 16) }]}
            >
              <Medal award={award} level={t.level} size={50} />
            </Pressable>
          ))}
        </View>
      )}
      <View style={styles.wide}>
        <Button label="Got it" onPress={onClose} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: { alignSelf: 'stretch', alignItems: 'center' },
  corner: { position: 'absolute', top: 0, right: 0 },
  body: { alignItems: 'center', gap: 14 },
  words: { gap: 4, alignSelf: 'stretch' },
  bar: { alignSelf: 'stretch', gap: 6 },
  levels: { flexDirection: 'row', justifyContent: 'center', alignSelf: 'stretch' },
  level: { flex: 1, maxWidth: 76, alignItems: 'center', justifyContent: 'center', minHeight: 72, borderRadius: 20 },
  wide: { alignSelf: 'stretch' },
});
