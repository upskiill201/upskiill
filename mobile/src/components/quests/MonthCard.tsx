/** The month's challenge: its badge filling up, three chests along the way, and the days that counted. */
import { StyleSheet, View } from 'react-native';
import { monthBadge, monthName } from '@/lib/quests/monthBadges';
import { Bar } from '~/components/Bar';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { daysWord, type Milestone, type MonthlyQuest } from '~/lib/habits';
import { color, shade, tint } from '~/theme/tokens';
import { Chest } from './Chest';
import { MonthBadge, monthTone } from './MonthBadge';

const CHEST = 46;

export function MonthCard({ quest, onOpen }: { quest: MonthlyQuest; onOpen: (m: Milestone) => void }) {
  const tone = monthTone(quest.monthKey);
  const target = Math.max(1, quest.targetDays);
  const earned = quest.status === 'FULLY_CLAIMED';
  return (
    <View style={[styles.card, { backgroundColor: tint(tone, 15) }]}>
      <View style={styles.head}>
        <MonthBadge monthKey={quest.monthKey} state={earned ? 'earned' : 'progress'} progress={quest.goalDays / target} size={118} />
        <View style={styles.flex}>
          <Txt size={13} weight="heavy" color={shade(tone, 50)}>
            {earned ? `${monthName(quest.monthKey)} badge earned` : `${daysWord(quest.daysRemaining)} left in ${monthName(quest.monthKey)}`}
          </Txt>
          <Txt size={26} weight="display" leading={1.1}>
            {monthBadge(quest.monthKey).name}
          </Txt>
          <Txt size={14.5} weight="bold" leading={1.35} color={color.inkSoft}>
            {earned ? `${quest.goalDays} goal days this month. It's yours to keep.` : `Reach ${quest.targetDays} goal days to earn this badge.`}
          </Txt>
        </View>
      </View>
      <View style={styles.track}>
        <Bar tone={tone} back={color.white} height={18} value={quest.goalDays / target} />
        {quest.milestones.map((m) => (
          <View key={m.id} style={[styles.stop, { left: `${Math.min(100, (m.requiredDays / target) * 100)}%` }]}>
            <Chest
              size={CHEST}
              state={m.claimed ? 'open' : m.claimable ? 'ready' : 'locked'}
              label={m.claimed ? `${m.requiredDays} day chest, opened` : m.claimable ? `Open your ${m.requiredDays} day chest` : `Chest at ${m.requiredDays} goal days`}
              onOpen={() => onOpen(m)}
            />
            <Txt size={13} weight="heavy" color={color.inkSoft} maxFontSizeMultiplier={1.1}>
              {m.requiredDays}
            </Txt>
          </View>
        ))}
      </View>
      <GoalDays quest={quest} tone={tone} />
      <Txt size={14} weight="bold" leading={1.4} color={color.inkSoft}>
        A goal day is one where you earn {quest.dailyGoalXp} XP and finish a lesson. You have {quest.goalDays} so far.
      </Txt>
    </View>
  );
}

/** Every day of the month, so the count has a shape. */
function GoalDays({ quest, tone }: { quest: MonthlyQuest; tone: string }) {
  const today = quest.daysInMonth - quest.daysRemaining + 1;
  const counted = new Set(quest.countedDays.map((d) => Number(d.slice(8, 10))));
  const [y, m] = quest.monthKey.split('-').map(Number);
  const lead = new Date(y, m - 1, 1).getDay();
  return (
    <View style={styles.days} accessible accessibilityLabel={`${daysWord(quest.goalDays)} counted this month`}>
      {Array.from({ length: lead }, (_, i) => (
        <View key={`b${i}`} style={styles.cell} />
      ))}
      {Array.from({ length: quest.daysInMonth }, (_, i) => {
        const day = i + 1;
        const on = counted.has(day);
        return (
          <View key={day} style={styles.cell}>
            <View style={[styles.dot, { backgroundColor: on ? tone : color.white }, day === today && { borderWidth: 3, borderColor: shade(tone, 60) }]}>
              {on ? (
                <Glyph name="check" size={14} strokeWidth={4.5} color={color.white} />
              ) : (
                <Txt size={12.5} weight="heavy" leading={1.2} color={day > today ? color.textMuted : color.textSecondary} maxFontSizeMultiplier={1.05}>
                  {day}
                </Txt>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 28, padding: 18, gap: 18 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  flex: { flex: 1, gap: 2 },
  track: { marginRight: CHEST / 2, marginTop: CHEST / 2 - 4, marginBottom: CHEST / 2 + 12 },
  stop: { position: 'absolute', top: 9 - CHEST / 2, width: CHEST, marginLeft: -CHEST / 2, alignItems: 'center', gap: 2 },
  days: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 6 },
  cell: { width: `${100 / 7}%`, alignItems: 'center' },
  dot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
