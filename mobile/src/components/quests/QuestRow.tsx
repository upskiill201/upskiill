/** One of today's quests: what to do, how far along it is, and the chest it earns. */
import { StyleSheet, View } from 'react-native';
import { isClaimed, isDone, type DailyQuest } from '@/lib/quests/dailyQuests';
import { Art, type ArtName } from '~/components/Art';
import { Bar } from '~/components/Bar';
import { Txt } from '~/components/Txt';
import { color } from '~/theme/tokens';
import { Chest } from './Chest';

const DRAWN: Record<string, ArtName> = { CORRECT_ANSWERS: 'target', ACCURATE_LESSON: 'search', PERFECT_LESSON: 'perfect', LEARN_MINUTES: 'clock', XP_EARNED: 'xp', STREAK_ACTIVE: 'flame' };

export function QuestRow({ quest, from, last, glass, onOpen }: { quest: DailyQuest; /** Progress to grow from, after a lesson. */ from?: number; last?: boolean; /** On a celebration stage: light on dark. */ glass?: boolean; onOpen: () => void }) {
  const done = isDone(quest);
  const claimed = isClaimed(quest);
  const target = Math.max(1, quest.targetValue);
  const now = Math.min(quest.currentProgress, target);
  const prize = `${quest.reward.amount} ${quest.reward.type === 'XP' ? 'XP' : 'Coins'}`;
  return (
    <View style={[styles.row, !last && styles.line, !last && glass && styles.glassLine]}>
      <View style={styles.icon}><Art name={DRAWN[quest.objectiveType] ?? 'book'} size={44} /></View>
      <View style={styles.body} accessible accessibilityLabel={`${quest.title}. ${now} of ${target}.`}>
        <Txt size={17} weight="display" leading={1.2} color={glass ? color.white : color.ink}>
          {quest.title}
        </Txt>
        <Bar back={glass ? color.white : undefined} tone={done ? color.gold : color.brand} value={now / target} from={(from ?? 0) / target} label={`${now} / ${target}`} delay={from === undefined ? 150 : 600} />
      </View>
      <Chest state={claimed ? 'open' : done ? 'ready' : 'locked'} label={claimed ? 'Chest opened' : done ? `Open your chest: ${prize}` : `Chest with ${prize}. Finish the quest to open it.`} onOpen={onOpen} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  line: { borderBottomWidth: 1.5, borderBottomColor: color.border },
  glassLine: { borderBottomColor: 'rgba(255, 255, 255, 0.18)' },
  icon: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 8 },
});
