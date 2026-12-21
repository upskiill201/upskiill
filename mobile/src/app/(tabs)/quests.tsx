/** Quests: three small ones a day, and one big one for the month. */
import { useState } from 'react';
import { Modal, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { isClaimed, isDone, timeLeftToday } from '@/lib/quests/dailyQuests';
import { monthBadge } from '@/lib/quests/monthBadges';
import { Art } from '~/components/Art';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { BadgeWon } from '~/components/quests/BadgeWon';
import { ChestArt } from '~/components/prize/Honors';
import { Chest } from '~/components/quests/Chest';
import { MonthBadge } from '~/components/quests/MonthBadge';
import { MonthCard } from '~/components/quests/MonthCard';
import { QuestRow } from '~/components/quests/QuestRow';
import { useChests } from '~/components/quests/useChests';
import { page, Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { openMonthChest, openQuestChest, openWaitingChest, useMonthly, useNow, usePastMonths, useQuests, useRefreshHabits, useWaitingChests, type MonthlyQuest, type PastMonth } from '~/lib/habits';
import { color, tint } from '~/theme/tokens';
import { useTabSpace } from '~/components/TabBar';

export default function Quests() {
  const tabSpace = useTabSpace();
  const daily = useQuests();
  const monthly = useMonthly();
  const past = usePastMonths();
  const waiting = useWaitingChests();
  const refresh = useRefreshHabits();
  const { openChest, chestModal } = useChests();
  const now = useNow(60_000);
  const [pulling, setPulling] = useState(false);
  const [badge, setBadge] = useState<MonthlyQuest | null>(null);

  const quests = daily.data?.missions ?? [];
  const doneCount = quests.filter(isDone).length;
  const allDone = quests.length > 0 && doneCount === quests.length;
  const allOpen = quests.length > 0 && quests.every(isClaimed);
  const chests = waiting.data?.chests ?? [];
  const month = monthly.data;

  return (
    <View style={page.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            onRefresh={() => {
              setPulling(true);
              void refresh().finally(() => setPulling(false));
            }}
          />
        }
      >
        <Scene height={232}>
          <View style={styles.cast}>
            <Tey pose={allDone ? 'cheering' : 'pointing'} size={136} />
            <ChestArt state="locked" size={120} />
          </View>
        </Scene>
        <View style={page.body}>
          <View style={styles.head}>
            <Txt size={32} weight="display" leading={1.1} accessibilityRole="header">
              Today&apos;s quests
            </Txt>
            {quests.length > 0 && (
              <View style={styles.clock} accessible accessibilityLabel={`${timeLeftToday(new Date(now), daily.data?.resetAt)} left today`}>
                <Glyph name="clock" size={18} color={color.amber} />
                <Txt size={14} weight="heavy" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
                  {timeLeftToday(new Date(now), daily.data?.resetAt)}
                </Txt>
              </View>
            )}
          </View>

          {quests.length > 0 ? (
            <Animated.View entering={arrive(0)}>
              {quests.map((q, i) => (
                <QuestRow key={q.id} quest={q} last={i === quests.length - 1} onOpen={() => openChest({ id: q.id, title: q.title, claim: () => openQuestChest(q.id) })} />
              ))}
              <View style={[styles.bonus, allOpen && styles.bonusDone]}>
                {allOpen ? <Glyph name="check" size={22} strokeWidth={4} color={color.correctInk} /> : <Art name="coin" size={30} />}
                <Txt size={14.5} weight="heavy" leading={1.3} color={allOpen ? color.correctInk : color.inkSoft} style={styles.flex}>
                  {allOpen ? 'All done. New quests tomorrow.' : 'Open every chest today for 15 bonus Coins.'}
                </Txt>
              </View>
            </Animated.View>
          ) : daily.error ? (
            <LoadFailed line="I couldn't load today's quests." busy={daily.isValidating} onRetry={() => void daily.mutate()} />
          ) : daily.data ? (
            <Txt weight="bold" color={color.textSecondary}>
              No quests just yet. Pull down to look again.
            </Txt>
          ) : (
            <View style={styles.gap} accessible accessibilityLabel="Loading today's quests">
              <Skeleton height={66} />
              <Skeleton height={66} />
              <Skeleton height={66} />
            </View>
          )}

          {chests.length > 0 && (
            <View style={styles.waiting}>
              {chests.map((c) => {
                const title = c.kind === 'SQUAD' ? 'Squad chest' : c.streakDays ? `${c.streakDays}-day streak chest` : 'Streak chest';
                return (
                  <View key={c.id} style={styles.waitingRow}>
                    <Chest state="ready" size={60} label={`Open your ${title}`} onOpen={() => openChest({ id: c.id, title, claim: () => openWaitingChest(c.id) })} />
                    <View style={styles.flex}>
                      <Txt size={19} weight="display" leading={1.15}>
                        {title}
                      </Txt>
                      <Txt size={14.5} weight="bold" color={color.inkSoft}>
                        Tap the chest to open it.
                      </Txt>
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          <Txt size={27} weight="display" leading={1.1} accessibilityRole="header" style={styles.section}>
            This month
          </Txt>
          {month ? (
            <MonthCard
              quest={month}
              onOpen={(m) =>
                openChest({
                  id: `${month.monthKey}-${m.id}`,
                  title: `${m.requiredDays} goal days!`,
                  claim: () => openMonthChest(m.id),
                  onWon: m.kind === 'FINAL' ? () => setBadge(month) : undefined,
                })
              }
            />
          ) : monthly.error ? (
            <LoadFailed line="I couldn't load this month's challenge." busy={monthly.isValidating} onRetry={() => void monthly.mutate()} />
          ) : (
            <Skeleton height={360} radius={28} />
          )}

          <Shelf months={past.data} />
        </View>
        <View style={{ height: tabSpace }} />
      </ScrollView>
      {chestModal}
      <Modal visible={badge !== null} animationType="fade">
        {badge && <BadgeWon monthKey={badge.monthKey} goalDays={badge.goalDays} onDone={() => setBadge(null)} />}
      </Modal>
    </View>
  );
}

/** Past months, side by side. Nothing to show until the first month is over. */
function Shelf({ months }: { months: PastMonth[] | undefined }) {
  if (!Array.isArray(months) || months.length === 0) return null;
  return (
    <>
      <Txt size={27} weight="display" leading={1.1} accessibilityRole="header" style={styles.section}>
        Your badges
      </Txt>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.shelf} contentContainerStyle={styles.shelfRow}>
        {months.map((m) => {
          const earned = m.completed && Boolean(m.badgeId);
          return (
            <View key={m.monthKey} style={styles.badge} accessible accessibilityLabel={`${monthBadge(m.monthKey).name}, ${m.monthLabel}: ${earned ? 'earned' : `missed, ${m.goalDays} of ${m.targetDays} days`}`}>
              <MonthBadge monthKey={m.monthKey} state={earned ? 'earned' : 'missed'} size={92} />
              <Txt size={14} weight="heavy" center leading={1.2} maxFontSizeMultiplier={1.15}>
                {monthBadge(m.monthKey).name}
              </Txt>
              <Txt size={13} weight="bold" center color={color.textSecondary} maxFontSizeMultiplier={1.15}>
                {m.goalDays} of {m.targetDays} days
              </Txt>
            </View>
          );
        })}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: 12 },
  cast: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 40, gap: 4 },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  clock: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 18, backgroundColor: color.section, paddingLeft: 8, paddingRight: 13, height: 36 },
  bonus: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 18, backgroundColor: color.section, paddingHorizontal: 14, paddingVertical: 12, marginTop: 6 },
  bonusDone: { backgroundColor: color.correctBg },
  waiting: { borderRadius: 28, backgroundColor: tint(color.gold, 22), paddingHorizontal: 18, paddingVertical: 6 },
  waitingRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  section: { marginTop: 12 },
  shelf: { marginHorizontal: -20 },
  shelfRow: { gap: 10, paddingHorizontal: 20 },
  badge: { width: 116, alignItems: 'center', gap: 4 },
});
