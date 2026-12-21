import { router, useIsFocused } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, View, useWindowDimensions, type FlatList, type ListRenderItem } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSWRConfig } from 'swr';
import { CHEST_H, CHEST_W, NODE_H, NODE_W, pathNudge } from '@/lib/path/journey';
import { buildPathModel, type PathNode } from '@/lib/path/model';
import { Button } from '~/components/Button';
import { Goal } from '~/components/certificates/Goal';
import { Glyph } from '~/components/Glyph';
import { TopBar, TOP_BAR_H } from '~/components/home/TopBar';
import { UnitCard, UNIT_CARD_H } from '~/components/home/UnitCard';
import { Comet } from '~/components/map/Comet';
import { Curved, FLAT_TOP, TopFade } from '~/components/map/Globe';
import { teySide } from '~/components/Land';
import { Art } from '~/components/Art';
import { courseArt } from '~/components/CourseCover';
import { ChestArt } from '~/components/prize/Honors';
import { News } from '~/components/News';
import { PathNodeButton, type Unlocking } from '~/components/PathNodeButton';
import { useTabSpace } from '~/components/TabBar';
import { PressFace } from '~/components/PressFace';
import { Sheet } from '~/components/Sheet';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { useRefreshHabits } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { useCatalog } from '~/lib/onboarding';
import { flushOutbox } from '~/lib/outbox';
import { BANNER_H, mapRows, type MapRow } from '~/lib/path';
import { keys, useChosenCourse, useEnrollments, usePath, usePrefetchLesson, useStats } from '~/lib/queries';
import { canJumpTo, canPlace } from '~/lib/testOut';
import { color, unitColor } from '~/theme/tokens';

/** Duolingo's standard: the map is clean white, lessons alone on it, no road between them. */
const PAGE = color.white;
/** Lesson just finished → next one opening: when each beat lands, after the map has walked there. */
const UNLOCK = { from: 700, fly: 820, to: 1400, done: 3800 };

const isToday = (iso: string | null | undefined) => !!iso && new Date(iso).toDateString() === new Date().toDateString();

export default function Home() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { mutate } = useSWRConfig();
  const prefetch = usePrefetchLesson();
  const refreshHabits = useRefreshHabits();
  const focused = useIsFocused();

  const enrollments = useEnrollments();
  const { data: stats } = useStats();
  const { enrollment } = useChosenCourse();
  const cover = useCatalog().data?.find((c) => c.id === enrollment?.courseId)?.thumbnailUrl;
  const courseId = enrollment?.courseId ?? null;
  const path = usePath(courseId);

  const [opened, setOpened] = useState<PathNode | null>(null);
  const [landOf, setLandOf] = useState<number | null>(null);
  const [away, setAway] = useState<'up' | 'down' | null>(null);
  const list = useRef<FlatList<MapRow>>(null);
  const tabSpace = useTabSpace();
  const scroll = useSharedValue(0);
  const view = useSharedValue(0);

  const model = useMemo(() => (path.data ? buildPathModel(path.data) : null), [path.data]);
  const { rows, currentY, currentRow } = useMemo(() => (model ? mapRows(model) : { rows: [], currentY: null, currentRow: 0 }), [model]);
  const listHeight = height - insets.top - TOP_BAR_H - UNIT_CARD_H - 8;
  // The next lesson sits just below the middle of the flat ground, clear of the horizon.
  const homeOffset = Math.max(0, (currentY ?? 0) - Math.max(FLAT_TOP + 40, (listHeight - tabSpace) * 0.5));

  // A lesson just finished: the one they were on is done now and the next one opens.
  const currentId = model?.current?.lesson.id ?? null;
  const [seen, setSeen] = useState({ courseId, currentId });
  const [unlocking, setUnlocking] = useState<{ from: string; to: string; n: number } | null>(null);
  if (seen.courseId !== courseId || seen.currentId !== currentId) {
    setSeen({ courseId, currentId });
    const was = seen.courseId === courseId && seen.currentId && model ? model.units.flatMap((u) => u.nodes).find((n) => n.lesson.id === seen.currentId) : null;
    if (was?.state === 'done' && currentId) setUnlocking({ from: was.lesson.id, to: currentId, n: (unlocking?.n ?? 0) + 1 });
  }
  // It plays once the map is on screen again, then the map is ordinary.
  const playing = unlocking && focused ? unlocking : null;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setUnlocking(null), UNLOCK.done);
    return () => clearTimeout(t);
  }, [playing]);
  const roles = useMemo(() => {
    if (!playing) return null;
    const m = new Map<string, Unlocking>();
    m.set(playing.from, { role: 'from', at: UNLOCK.from });
    m.set(playing.to, { role: 'to', at: UNLOCK.to });
    return m;
  }, [playing]);

  // The next two lessons are already on the phone when START is tapped.
  useEffect(() => {
    if (!model?.current || !courseId || !path.data) return;
    const { hasAccess, freePreviewLessonIds } = path.data.access;
    const flat = model.units.flatMap((u) => u.nodes);
    const at = flat.findIndex((n) => n.lesson.id === model.current?.lesson.id);
    for (const n of flat.slice(at, at + 2)) {
      if (hasAccess || freePreviewLessonIds.includes(n.lesson.id)) prefetch(courseId, n.lesson.id);
    }
  }, [model, courseId, path.data, prefetch]);

  // Lessons finished offline go up as soon as the app can reach the server.
  useEffect(() => {
    const send = async () => {
      const changed = await flushOutbox();
      if (changed.length === 0) return;
      for (const id of changed) void mutate(keys.path(id));
      void mutate(keys.enrollments);
      void refreshHabits();
    };
    void send();
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') void send();
    });
    return () => sub.remove();
  }, [mutate, refreshHabits]);

  // After a lesson, the map walks on to the next one.
  const lastY = useRef<number | null>(null);
  const walking = useRef(courseId);
  useEffect(() => {
    if (walking.current !== courseId) {
      walking.current = courseId;
      lastY.current = null;
    }
    const moved = currentY !== null && lastY.current !== null && lastY.current !== currentY;
    lastY.current = currentY;
    if (!moved) return;
    const t = setTimeout(() => list.current?.scrollToOffset({ offset: homeOffset, animated: true }), 350);
    return () => clearTimeout(t);
  }, [currentY, homeOffset, courseId]);

  const open = useCallback((node: PathNode) => {
    if (node.state === 'locked') play('locked');
    setOpened(node);
  }, []);

  const startLesson = (node: PathNode) => {
    if (!courseId) return;
    setOpened(null);
    router.push({ pathname: '/lesson/[courseId]/[lessonId]', params: { courseId, lessonId: node.lesson.id } });
  };

  /** Without a chapter: the test that finds where to start. */
  const openTest = (section?: string) => {
    if (!courseId) return;
    setOpened(null);
    play('next');
    router.push({ pathname: '/test/[courseId]', params: { courseId, ...(section && { section }) } });
  };

  const onScrolled = useCallback(
    (y: number) => {
      const d = y - homeOffset;
      const next = currentY === null || Math.abs(d) < listHeight * 0.7 ? null : d > 0 ? 'up' : 'down';
      setAway((a) => (a === next ? a : next));
      // The card above the map shows the chapter on the flat ground under it.
      const under = rows.findLast((r) => r.type === 'banner' && r.offset <= y + FLAT_TOP)?.unit.unitNumber ?? 1;
      setLandOf((u) => (u === under ? u : under));
    },
    [homeOffset, currentY, listHeight, rows],
  );
  const last = useSharedValue(-1);
  const onScroll = useAnimatedScrollHandler((e) => {
    scroll.set(e.contentOffset.y);
    const bucket = Math.round(e.contentOffset.y / 24);
    if (bucket !== last.get()) {
      last.set(bucket);
      scheduleOnRN(onScrolled, e.contentOffset.y);
    }
  });

  const unitHere = landOf ?? model?.current?.unitNumber ?? 1;
  const shownUnit = model?.units.find((u) => u.unitNumber === unitHere) ?? model?.units[0];
  const art = enrollment ? courseArt(enrollment.course) : 'book';

  const rowBody = (item: MapRow) => {
    const { unit } = item;
    const tone = unitColor(unit.color);
    if (item.type === 'banner') {
      // Between chapters, a quiet line on the ground with the next chapter's name.
      return (
        <View style={styles.divider} accessible accessibilityRole="header" accessibilityLabel={`${unit.marker ?? `Unit ${unit.unitNumber}`}: ${unit.title}`}>
          {unit.unitNumber > 1 && (
            <>
              <View style={styles.rule} />
              <View style={styles.dividerWords}>
                <Txt size={13} weight="heavy" caps color={color.textMuted} maxFontSizeMultiplier={1.1}>
                  {unit.marker ?? `Unit ${unit.unitNumber}`}
                </Txt>
                <Txt size={17} weight="display" leading={1.2} color={color.textSecondary} numberOfLines={1} maxFontSizeMultiplier={1.1}>
                  {unit.title}
                </Txt>
              </View>
              <View style={styles.rule} />
            </>
          )}
        </View>
      );
    }
    if (item.type === 'goal') return <Goal goal={item.goal} height={item.height} ground={PAGE} dark={false} />;
    // Halfway down each chapter, the course's own drawing stands on the far side, as Duolingo's characters do.
    // Never behind Tey: if the next lesson is near the third, the drawing moves down the chapter.
    const near = unit.nodes.find((n) => n.state === 'current' || n.state === 'paywalled')?.numberInUnit ?? 0;
    const spot = near >= 1 && near <= 5 ? 7 : 3;
    const scenery = item.nodes.find((n) => n.node.numberInUnit === spot && unit.nodes.length >= spot + 1);
    const asleep = unit.nodes.every((n) => n.state === 'locked' || n.state === 'paywalled');
    const part = unit.nodes.length ? (unit.doneCount + unit.testedOutCount) / unit.nodes.length : 0;
    return (
      <View style={{ height: item.height }}>
        {scenery && (
          <View pointerEvents="none" style={[styles.scenery, { left: scenery.x > 0 ? 18 : width - 18 - 128, top: scenery.y - 26 }, asleep && styles.asleep]}>
            <View style={styles.shadow} />
            <Art name={art} size={118} />
          </View>
        )}
        {item.nodes.map(({ node, x, y }) => (
          <View key={node.lesson.id} style={[styles.at, { left: width / 2 + x - NODE_W / 2, top: y }]}>
            {(node.state === 'current' || node.state === 'paywalled') && (
              <View pointerEvents="none" style={[styles.guide, { left: NODE_W / 2 - x + teySide(x) * (width / 2 - 60) - 46 }]}>
                <Tey pose="pointing" size={92} />
              </View>
            )}
            <PathNodeButton node={node} tone={tone} part={part} unlocking={roles?.get(node.lesson.id) ?? null} onOpen={open} />
          </View>
        ))}
        {playing && item.nodes.some((n) => n.node.lesson.id === playing.to) && <CometFor item={item} rows={rows} from={playing.from} to={playing.to} width={width} />}
        {item.chest && (
          <View style={[styles.at, { left: width / 2 + item.chest.x - CHEST_W / 2, top: item.chest.y, opacity: unit.chest === 'open' ? 1 : 0.55 }]}>
            <View accessible accessibilityRole="image" accessibilityLabel={unit.chest === 'open' ? 'Unit chest, earned' : 'Unit chest, finish this unit to earn it'} style={styles.chest}>
              <ChestArt state={unit.chest === 'open' ? 'open' : 'locked'} size={CHEST_W} />
            </View>
          </View>
        )}
      </View>
    );
  };
  const renderRow: ListRenderItem<MapRow> = ({ item }) => (
    <Curved offset={item.offset} height={item.height} scroll={scroll} view={view}>
      {rowBody(item)}
    </Curved>
  );

  const header = <TopBar enrollment={enrollment ?? undefined} cover={cover} stats={stats} />;

  const refresh = () => {
    void enrollments.mutate();
    void mutate(keys.stats());
    if (courseId) void path.mutate();
  };

  if (!model || rows.length === 0) {
    const failed: unknown = enrollments.error ?? path.error;
    return (
      <View style={styles.page}>
        {header}
        <View style={styles.center}>
          {enrollments.data?.length === 0 ? (
            <>
              <TeySays pose="thinking" lineKey="empty" line="You haven't started a course yet. Let's pick one!" />
              <Button label="Choose a course" onPress={() => router.navigate('/courses')} />
            </>
          ) : model ? (
            <TeySays pose="thinking" lineKey="none" line="This course has no lessons yet. Check back soon!" />
          ) : failed ? (
            <>
              <TeySays pose="thinking" lineKey="error" line={failed instanceof Error ? failed.message : "I couldn't load your path. Try again?"} />
              <Button label="Try again" busy={enrollments.isValidating || path.isValidating} onPress={refresh} />
            </>
          ) : (
            <ActivityIndicator size="large" color={color.brand} accessibilityLabel="Loading your path" />
          )}
        </View>
      </View>
    );
  }

  const openedUnit = opened && model.units.find((u) => u.nodes.some((n) => n.lesson.id === opened.lesson.id));
  const openedTone = openedUnit ? unitColor(openedUnit.color) : color.brand;
  const openedShut = opened?.state === 'locked' || opened?.state === 'paywalled';
  const currentUnit = model.units.find((u) => u.unitNumber === model.current?.unitNumber);
  const nudge = pathNudge({
    doneInCourse: model.doneCount,
    leftInUnit: currentUnit ? currentUnit.nodes.length - currentUnit.doneCount - currentUnit.testedOutCount : 0,
    streakDays: stats?.streakDays ?? 0,
    practicedToday: stats ? isToday(stats.lastLessonCompletedAt) : null,
    minutes: model.current?.lesson.durationMinutes ?? null,
    paywalled: false,
  });

  return (
    <View style={styles.page}>
      {header}
      {shownUnit && <UnitCard unit={shownUnit} tone={unitColor(shownUnit.color)} jump={canJumpTo(path.data, shownUnit) ? () => openTest(shownUnit.sectionId) : undefined} />}
      <View style={styles.world} onLayout={(e) => view.set(e.nativeEvent.layout.height)}>
        <Animated.FlatList
          // A different course is a different map: it opens at its own lesson.
          key={courseId}
          ref={list}
          data={rows}
          renderItem={renderRow}
          keyExtractor={(r) => r.key}
          getItemLayout={(_, i) => ({ index: i, length: rows[i]?.height ?? 0, offset: rows[i]?.offset ?? 0 })}
          initialScrollIndex={currentRow}
          onLayout={() => list.current?.scrollToOffset({ offset: homeOffset, animated: false })}
          windowSize={9}
          maxToRenderPerBatch={6}
          initialNumToRender={12}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          onRefresh={refresh}
          refreshing={false}
          ListFooterComponent={<View style={{ height: tabSpace + 40 }} />}
          style={styles.list}
        />
        <TopFade width={width} color={PAGE} />
      </View>

      {away && (
        <Animated.View entering={FadeIn.duration(140)} exiting={FadeOut.duration(120)} style={[styles.jump, { bottom: tabSpace + 4 }]}>
          <PressFace
            face={color.white}
            lip={color.border}
            border={color.border}
            radius={18}
            label="Back to your lesson"
            onPress={() => {
              haptic.tap();
              list.current?.scrollToOffset({ offset: homeOffset, animated: true });
            }}
            style={styles.jumpFace}
          >
            <Glyph name={away === 'up' ? 'arrowUp' : 'arrowDown'} color={color.brand} />
          </PressFace>
        </Animated.View>
      )}

      <News quiet={!focused || opened !== null} />

      <Sheet open={opened !== null} onClose={() => setOpened(null)} label="Lesson" tone={openedShut ? color.white : openedTone}>
        {opened && (
          <LessonCard
            node={opened}
            tone={openedTone}
            nudge={opened.state === 'current' ? nudge : null}
            onStart={() => startLesson(opened)}
            onPlace={opened.state === 'current' && canPlace(path.data, model) ? () => openTest() : undefined}
            jump={openedUnit && canJumpTo(path.data, openedUnit) ? { to: openedUnit.title, go: () => openTest(openedUnit.sectionId) } : undefined}
          />
        )}
      </Sheet>
    </View>
  );
}

/** The light from the lesson just finished to the one opening, drawn in the opening one's row. */
function CometFor({ item, rows, from, to, width }: { item: MapRow; rows: MapRow[]; from: string; to: string; width: number }) {
  const spot = (id: string) => {
    for (const r of rows) {
      if (r.type !== 'land') continue;
      const n = r.nodes.find((k) => k.node.lesson.id === id);
      if (n) return { x: width / 2 + n.x, y: r.offset + n.y + NODE_H / 2 - item.offset };
    }
    return null;
  };
  const a = spot(from);
  const b = spot(to);
  if (!a || !b) return null;
  return <Comet from={a} to={b} delay={UNLOCK.fly} duration={UNLOCK.to - UNLOCK.fly} />;
}

interface LessonCardProps {
  node: PathNode;
  tone: string;
  nudge: string | null;
  onStart: () => void;
  /** This course can work out where they should start. */
  onPlace?: () => void;
  /** A test opens this lesson's chapter. */
  jump?: { to: string; go: () => void };
}

function LessonCard({ node, tone, nudge, onStart, onPlace, jump }: LessonCardProps) {
  const { lesson, state } = node;
  if (state === 'locked' || state === 'paywalled') {
    return (
      <View style={styles.card}>
        <Txt size={26} weight="display" leading={1.14}>
          {lesson.title}
        </Txt>
        <Txt color={color.textSecondary}>
          {state === 'paywalled' ? "Your plan doesn't cover this lesson right now." : jump ? `Finish the lessons above, or pass a test on them and start ${jump.to} today.` : 'Finish the lessons above to unlock this one.'}
        </Txt>
        {state === 'locked' && jump && <Button label="Take the test" onPress={jump.go} />}
      </View>
    );
  }
  const facts = [`Lesson ${node.number}`, lesson.xpReward ? `+${lesson.xpReward} XP` : null, lesson.durationMinutes ? `${lesson.durationMinutes} min` : null].filter(Boolean);
  return (
    <View style={styles.card}>
      <View>
        <Txt size={13} weight="heavy" caps color={color.onColorSoft}>
          {facts.join('  ·  ')}
        </Txt>
        <Txt size={30} weight="display" color={color.white} leading={1.12}>
          {lesson.title}
        </Txt>
      </View>
      {nudge && (
        <Txt weight="bold" color={color.white}>
          {nudge}
        </Txt>
      )}
      {node.testedOut && (
        <Txt weight="bold" color={color.white}>
          You jumped over this one. Its XP is still here for you.
        </Txt>
      )}
      <View>
        <Button kind="inverted" tone={tone} label={state === 'done' && !node.testedOut ? 'Practice again' : 'Start'} onPress={onStart} />
        {onPlace && <Button kind="plain" label="I know some of this. Find my level" onPress={onPlace} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: PAGE },
  world: { flex: 1, marginTop: 8, overflow: 'hidden' },
  list: { backgroundColor: 'transparent' },
  divider: { height: BANNER_H, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 22 },
  rule: { flex: 1, height: 2, borderRadius: 1, backgroundColor: color.border },
  scenery: { position: 'absolute', width: 128, height: 140, alignItems: 'center', justifyContent: 'flex-end' },
  shadow: { position: 'absolute', bottom: 4, width: 96, height: 20, borderRadius: 48, backgroundColor: color.section },
  asleep: { opacity: 0.4 },
  dividerWords: { maxWidth: '64%', alignItems: 'center' },
  at: { position: 'absolute' },
  guide: { position: 'absolute', top: -22, width: 92 },
  chest: { width: CHEST_W, height: CHEST_H },
  center: { flex: 1, justifyContent: 'center', gap: 24, paddingHorizontal: 24 },
  jump: { position: 'absolute', right: 18 },
  jumpFace: { width: 54, height: 50, alignItems: 'center', justifyContent: 'center' },
  card: { gap: 16, paddingTop: 4 },
});
