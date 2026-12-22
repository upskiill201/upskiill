/** Leagues: this week's race. Live while you watch it, and you glide as you climb. */
import { router, useIsFocused } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, useWindowDimensions, type ListViewToken, type ScrollViewInstance } from 'react-native';
import Animated, { FadeInDown, FadeOutDown, LinearTransition, useReducedMotion, ZoomIn } from 'react-native-reanimated';
import type { BoardRow } from '@/lib/leaderboard/leagueClimb';
import { formatWeekCountdown, getLeagueMeta, LEAGUE_LADDER, type LeagueTier } from '@/lib/leagues';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { Row, ROW_H } from '~/components/league/Row';
import { LoadFailed } from '~/components/LoadFailed';
import { Living } from '~/components/prize/Living';
import { Trophy } from '~/components/prize/Trophy';
import { Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { useLeague, useNow, type LeagueBoard } from '~/lib/habits';
import { HOME } from '~/lib/nav';
import { raceOf, ranksLastTime, rememberRanks } from '~/lib/league';
import { useWornBy } from '~/lib/shop';
import { play } from '~/lib/sounds';
import { calm, lively } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color } from '~/theme/tokens';
import { useTabSpace } from '~/components/TabBar';

const RACE = {
  up: { bg: color.correctBg, ink: color.correctInk },
  down: { bg: color.wrongBg, ink: color.wrongInk },
  mid: { bg: color.selectBg, ink: color.brandDeep },
};
const VIEWABLE = { itemVisiblePercentThreshold: 40 };

export default function Leagues() {
  const tabSpace = useTabSpace();
  const focused = useIsFocused();
  const reduce = useReducedMotion();
  const { data, error, isValidating, mutate } = useLeague(focused);
  const [pulling, setPulling] = useState(false);
  const [meSeen, setMeSeen] = useState(true);
  const [was, setWas] = useState<Record<string, number>>({});

  // The arrows compare with the last visit: read it on arrival, replace it on the way out.
  const board = useRef(data);
  useEffect(() => {
    board.current = data;
  }, [data]);
  // Asked again every time you come to look.
  useEffect(() => {
    if (focused) void mutate();
  }, [focused, mutate]);
  const week = data?.weekStart;
  useEffect(() => {
    if (!focused || !week) return;
    const before = ranksLastTime(week);
    const t = setTimeout(() => setWas(before), 0);
    return () => {
      clearTimeout(t);
      if (board.current?.joined) rememberRanks(board.current);
    };
  }, [focused, week]);

  const [onViewable] = useState(() => ({ viewableItems }: { viewableItems: ListViewToken[] }) => setMeSeen(viewableItems.some((v) => (v.item as BoardRow).isMe)));

  const rows = data?.joined ? data.standings : [];
  const me = rows.find((r) => r.isMe);
  const worn = useWornBy(rows.map((r) => r.userId));
  const zoneOf = (rank: number) => (data && data.promotionCutoff !== null && rank <= data.promotionCutoff ? 'up' : data && data.demotionStartRank !== null && rank >= data.demotionStartRank ? 'down' : null);

  return (
    <View style={styles.page}>
      <Animated.FlatList
        data={rows}
        keyExtractor={(r) => r.userId}
        itemLayoutAnimation={reduce ? undefined : calm(LinearTransition)}
        onViewableItemsChanged={onViewable}
        viewabilityConfig={VIEWABLE}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            onRefresh={() => {
              setPulling(true);
              void mutate().finally(() => setPulling(false));
            }}
          />
        }
        ListHeaderComponent={<Head board={data} failed={error !== undefined && !data} busy={isValidating} onRetry={() => void mutate()} />}
        ListFooterComponent={<View style={{ height: tabSpace }} />}
        renderItem={({ item }) => (
          <View style={styles.side}>
            {data?.demotionStartRank === item.rank && <Zone down />}
            <Row row={item} zone={zoneOf(item.rank)} was={was[item.userId]} showLeague={data?.shared} frame={worn[item.userId]?.FRAME} />
            {data?.promotionCutoff === item.rank && rows.length > item.rank && <Zone />}
          </View>
        )}
      />
      {me && !meSeen && (
        <Animated.View entering={FadeInDown.duration(180)} exiting={FadeOutDown.duration(120)} style={styles.pinned}>
          <Row row={me} zone={zoneOf(me.rank)} was={was[me.userId]} frame={worn[me.userId]?.FRAME} />
        </Animated.View>
      )}
    </View>
  );
}

function Head({ board, failed, busy, onRetry }: { board: LeagueBoard | undefined; failed: boolean; busy: boolean; onRetry: () => void }) {
  const now = useNow();
  const tier = board?.league ?? 'BRONZE';
  const race = board && raceOf(board);
  return (
    <>
      <Scene height={232}>
        <Animated.View key={tier} entering={lively(ZoomIn)} style={styles.trophy}>
          {board && (
            <Living size={170}>
              <Trophy tier={tier} size={170} />
            </Living>
          )}
        </Animated.View>
      </Scene>
      <View style={styles.sheet}>
        {failed ? (
          <View style={styles.pad}>
            <LoadFailed line="I couldn't load this week's board." busy={busy} onRetry={onRetry} />
          </View>
        ) : !board ? (
          <View style={[styles.pad, styles.gap]} accessible accessibilityLabel="Loading this week's league">
            <Skeleton height={44} />
            <Skeleton height={56} />
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} height={ROW_H - 8} />
            ))}
          </View>
        ) : (
          <>
            <View style={styles.pad}>
              <Txt size={32} weight="display" center leading={1.1} accessibilityRole="header">
                {getLeagueMeta(tier).name}
              </Txt>
              <Txt size={15} weight="bold" center color={color.textSecondary}>
                {board.joined
                  ? `${board.promotionCutoff ? `Top ${board.promotionCutoff} move up` : getLeagueMeta(tier).zone}. ${formatWeekCountdown(board.weekEndsAt, now)} left.`
                  : `${formatWeekCountdown(board.weekEndsAt, now)} left this week.`}
              </Txt>
              {board.tournamentWins > 0 && (
                <Txt size={14} weight="heavy" center color={color.inkSoft}>
                  {board.tournamentWins} tournament {board.tournamentWins === 1 ? 'win' : 'wins'}
                </Txt>
              )}
            </View>
            <Ladder tier={tier} />
            <View style={styles.pad}>
              {race ? (
                <View style={[styles.race, { backgroundColor: RACE[race.tone].bg }]} accessible>
                  <Txt size={44} weight="display" leading={1.1} color={RACE[race.tone].ink} maxFontSizeMultiplier={1.1}>
                    {board.myRank}
                  </Txt>
                  <View style={styles.flex}>
                    <Txt size={18} weight="display" leading={1.2} color={RACE[race.tone].ink}>
                      {race.title}
                    </Txt>
                    {race.lines.map((l) => (
                      <Txt key={l} size={14.5} weight="bold" leading={1.35}>
                        {l}
                      </Txt>
                    ))}
                  </View>
                </View>
              ) : (
                <View style={styles.join}>
                  <Txt size={22} weight="display" center leading={1.15}>
                    One lesson puts you on the board
                  </Txt>
                  <Txt weight="bold" center color={color.inkSoft}>
                    Every bit of XP this week moves you up.
                  </Txt>
                  <Button
                    label="Do a lesson"
                    onPress={() => {
                      play('start');
                      router.navigate(HOME);
                    }}
                  />
                </View>
              )}
              {board.shared && board.joined && (
                <Txt size={13.5} weight="bold" center leading={1.4} color={color.textSecondary} style={styles.shared}>
                  This week every league races on one board. You still move up or down from your own.
                </Txt>
              )}
              {!board.joined && (
                <View accessible={false} style={styles.ghosts}>
                  {[62, 48, 70, 54, 44].map((w, i) => (
                    <View key={i} style={styles.ghost}>
                      <View style={styles.ghostFace} />
                      <View style={[styles.ghostName, { width: `${w}%` }]} />
                    </View>
                  ))}
                </View>
              )}
            </View>
          </>
        )}
      </View>
    </>
  );
}

/** Every league in order: climbed ones lit, the rest still asleep. Opens at yours. */
function Ladder({ tier }: { tier: LeagueTier }) {
  const { width } = useWindowDimensions();
  const at = LEAGUE_LADDER.findIndex((l) => l.tier === tier);
  const list = useRef<ScrollViewInstance>(null);
  return (
    <ScrollView
      ref={list}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={() => list.current?.scrollTo({ x: Math.max(0, 20 + at * STEP + STEP / 2 - width / 2), animated: false })}
      contentContainerStyle={styles.ladder}
      accessible
      accessibilityLabel={`League ${at + 1} of ${LEAGUE_LADDER.length}`}
    >
      {LEAGUE_LADDER.map((l, i) => (
        <View key={l.tier} style={[styles.rung, i === at && styles.rungOn]}>
          <View style={i > at && styles.asleep}>
            <Trophy tier={l.tier} size={54} />
          </View>
          {i > at && (
            <View style={styles.lock}>
              <Glyph name="lock" size={12} color={color.textMuted} />
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

function Zone({ down }: { down?: boolean }) {
  const ink = down ? color.wrongInk : color.correctInk;
  return (
    <View style={styles.zone}>
      <View style={[styles.rule, { backgroundColor: ink }]} />
      <Glyph name={down ? 'arrowDown' : 'arrowUp'} size={16} strokeWidth={4} color={ink} />
      <Txt size={13} weight="heavy" color={ink} maxFontSizeMultiplier={1.15}>
        {down ? 'Below here moves down' : 'Above here moves up'}
      </Txt>
      <View style={[styles.rule, { backgroundColor: ink }]} />
    </View>
  );
}

const STEP = 66;

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  gap: { gap: 12 },
  trophy: { marginBottom: 34 },
  sheet: { marginTop: -34, borderTopLeftRadius: 34, borderTopRightRadius: 34, backgroundColor: color.white, paddingTop: 22, paddingBottom: 10, gap: 14 },
  pad: { paddingHorizontal: 20 },
  ladder: { paddingHorizontal: 20, paddingVertical: 2 },
  rung: { width: STEP, height: STEP, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  rungOn: { backgroundColor: color.selectBg },
  asleep: { opacity: 0.3 },
  lock: { position: 'absolute', right: 8, bottom: 8 },
  race: { flexDirection: 'row', alignItems: 'center', gap: 16, borderRadius: 28, paddingHorizontal: 20, paddingVertical: 14 },
  join: { gap: 10, borderRadius: 28, backgroundColor: color.selectBg, padding: 20 },
  shared: { marginTop: 12 },
  ghosts: { marginTop: 16, gap: 14, opacity: 0.7 },
  ghost: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  ghostFace: { width: 46, height: 46, borderRadius: 23, backgroundColor: color.section },
  ghostName: { height: 16, borderRadius: 8, backgroundColor: color.section },
  side: { paddingHorizontal: 12 },
  zone: { height: 34, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12 },
  rule: { flex: 1, height: 2, borderRadius: 1, opacity: 0.25 },
  pinned: { position: 'absolute', left: 12, right: 12, bottom: 10, borderRadius: 22, ...shadow(color.ink, 0.16, 14, 4) },
});
