/** Everything that happened while you were away. Looking at it clears the badge. */
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { ActivityIndicator, PanResponder, RefreshControl, SectionList, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition, useAnimatedStyle, useSharedValue, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { Art } from '~/components/Art';
import { BackButton, TopStrip } from '~/components/BackButton';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { Skeleton } from '~/components/Skeleton';
import { Tap } from '~/components/Tap';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { ago, useFriendActions } from '~/lib/network';
import { actOf, lookFor, placeOf, soundFor, useNotices, whenOf, wordsOf, type Act, type Notice, type When } from '~/lib/notices';
import { play } from '~/lib/sounds';
import { calm, CALM, lively, wild } from '~/theme/motion';
import { color, deep, tint } from '~/theme/tokens';

const ORDER: When[] = ['Today', 'This week', 'Earlier'];

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate, all, clear, loading, loadMore, seeAll, settle } = useNotices();
  const fresh = all.filter((n) => !n.isRead).length;
  const sections = useMemo(() => ORDER.map((title) => ({ title, data: all.filter((n) => whenOf(n.createdAt) === title) })).filter((s) => s.data.length > 0), [all]);

  const loaded = data !== undefined;
  useEffect(() => {
    if (loaded && fresh > 0) seeAll();
  }, [loaded, fresh, seeAll]);
  useEffect(() => settle, [settle]);
  // The newest one says who it's from.
  const newest = loaded ? all.find((n) => !n.isRead)?.type : undefined;
  const said = useRef(false);
  useEffect(() => {
    if (!newest || said.current) return;
    said.current = true;
    play(soundFor(newest));
  }, [newest]);

  return (
    <View style={styles.page}>
      <SectionList
        sections={sections}
        keyExtractor={(n) => n.id}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.body, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 28 }]}
        ListHeaderComponent={
          all.length > 0 ? (
            <View style={styles.hero}>
              <Animated.View entering={lively(ZoomIn)}>
                <Art name="bell" size={92} />
              </Animated.View>
              <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
                {fresh === 0 ? "You're all caught up" : fresh === 1 ? '1 new thing for you' : `${fresh} new things for you`}
              </Txt>
            </View>
          ) : undefined
        }
        renderSectionHeader={({ section }) => (
          <Txt size={21} weight="display" leading={1.2} accessibilityRole="header" style={styles.when}>
            {section.title}
          </Txt>
        )}
        renderItem={({ item }) => <Row n={item} onClear={clear} />}
        ListEmptyComponent={
          loaded ? (
            <Empty />
          ) : error ? (
            <LoadFailed line="I couldn't load your news. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : (
            <View style={styles.bones} accessible accessibilityLabel="Loading what's new">
              <Skeleton height={92} width="28%" radius={46} />
              <Skeleton height={34} width="70%" radius={12} />
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} height={82} radius={24} />
              ))}
            </View>
          )
        }
        ListFooterComponent={loading ? <ActivityIndicator color={color.brand} style={styles.more} /> : undefined}
        onEndReached={() => void loadMore()}
        onEndReachedThreshold={0.6}
        refreshControl={<RefreshControl refreshing={false} tintColor={color.brand} progressViewOffset={insets.top + 50} onRefresh={() => void mutate()} />}
      />
      <TopStrip />
      <BackButton />
    </View>
  );
}

function Row({ n, onClear }: { n: Notice; onClear: (id: string) => void }) {
  const { headline, detail } = wordsOf(n);
  const look = lookFor(n.type);
  const to = placeOf(n.url ?? n.deepLink);
  const act = actOf(n);
  // A row being pushed away isn't being tapped.
  const pushed = useRef(false);
  return (
    <Swipe onAway={() => onClear(n.id)} pushed={pushed}>
    <Tap
      accessibilityActions={[{ name: 'delete', label: 'Clear' }]}
      onAccessibilityAction={() => onClear(n.id)}
      accessibilityRole={to ? 'button' : 'text'}
      accessibilityLabel={`${n.isRead ? '' : 'New. '}${headline}. ${detail ?? ''} ${ago(n.createdAt)}`}
      disabled={!to}
      sound={soundFor(n.type)}
      onPress={() => {
        if (!to || pushed.current) return;
        // A tab is where you already live, so it opens there instead of on top.
        router.navigate(to);
      }}
      style={({ pressed }) => [styles.row, !n.isRead && { backgroundColor: tint(look.tone, 13) }, pressed && styles.pressed]}
    >
      {n.actor ? (
        <View>
          <Face userId={n.actor.id} url={n.actor.avatarUrl} size={56} />
          <View style={styles.chip}>
            <Art name={look.art} size={24} />
          </View>
        </View>
      ) : (
        <View style={[styles.art, { backgroundColor: n.isRead ? tint(look.tone, 13) : color.white }]}>
          <Art name={look.art} size={38} />
        </View>
      )}
      <View style={styles.flex}>
        <Txt size={16.5} weight="heavy" leading={1.28} numberOfLines={3}>
          {headline}
        </Txt>
        {detail && (
          <Txt size={15} weight="bold" leading={1.35} numberOfLines={3} color={color.inkSoft}>
            {detail}
          </Txt>
        )}
        <Txt size={13.5} weight="bold" color={color.textSecondary} style={styles.time}>
          {ago(n.createdAt)}
        </Txt>
      </View>
      {act ? <ActButton act={act} tone={look.tone} /> : !n.isRead && <View style={[styles.dot, { backgroundColor: look.tone }]} />}
    </Tap>
    </Swipe>
  );
}

/** Does it here, at once, or takes them where it's done. */
function ActButton({ act, tone }: { act: Act; tone: string }) {
  const { ask, follow } = useFriendActions();
  const [done, setDone] = useState(false);
  if (act.kind !== 'go' && done)
    return (
      <Animated.View entering={wild(ZoomIn)} style={styles.done}>
        <Glyph name="check" size={17} strokeWidth={4.4} color={color.correct} />
        <Txt size={14} weight="heavy" color={color.correctInk} maxFontSizeMultiplier={1.1}>
          {act.done}
        </Txt>
      </Animated.View>
    );
  return (
    <Pill
      label={act.label}
      tone={act.kind === 'go' ? deep(tone, 86) : color.correct}
      onPress={() => {
        if (act.kind === 'go') return router.navigate(act.to);
        setDone(true);
        haptic.success();
        play(act.kind === 'accept' ? 'next' : 'friend');
        (act.kind === 'accept' ? ask(act.who) : follow(act.who, true)).catch(() => {
          setDone(false);
          play('error');
        });
      }}
    />
  );
}

/** Pushed far enough to the side, it goes. */
function Swipe({ onAway, pushed, children }: { onAway: () => void; pushed: RefObject<boolean>; children: ReactNode }) {
  const { width } = useWindowDimensions();
  const x = useSharedValue(0);
  const [pan] = useState(() => {
    const back = () => {
      x.set(withSpring(0, CALM));
      setTimeout(() => (pushed.current = false), 80);
    };
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 14 && Math.abs(g.dx) > Math.abs(g.dy) * 1.8,
      onPanResponderGrant: () => {
        pushed.current = true;
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => x.set(g.dx),
      onPanResponderTerminate: back,
      onPanResponderRelease: (_, g) => {
        if (Math.abs(g.dx) < width * 0.3 && Math.abs(g.vx) < 0.7) return back();
        haptic.tap();
        play('hopOut');
        x.set(withTiming(Math.sign(g.dx) * width, { duration: 150 }, (fin) => fin && scheduleOnRN(onAway)));
      },
    });
  });
  const slide = useAnimatedStyle(() => ({ opacity: 1 - Math.min(0.75, Math.abs(x.get()) / width), transform: [{ translateX: x.get() }] }));
  return (
    <Animated.View exiting={FadeOut.duration(100)} layout={calm(LinearTransition)} style={slide} {...pan.panHandlers}>
      {children}
    </Animated.View>
  );
}

const Empty = () => (
  <Animated.View entering={FadeIn} style={styles.empty}>
    <Tey act="sleep" size={170} />
    <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
      Nothing new yet
    </Txt>
    <Txt size={16.5} weight="bold" center color={color.inkSoft} style={styles.narrow}>
      When a friend cheers for you, someone answers your post or a duel ends, I&apos;ll keep it here.
    </Txt>
  </Animated.View>
);

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 1 },
  page: { flex: 1, backgroundColor: color.white },
  body: { flexGrow: 1, paddingHorizontal: 14 },
  hero: { alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingBottom: 6 },
  when: { marginTop: 20, marginBottom: 6, marginLeft: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 82, borderRadius: 24, paddingHorizontal: 12, paddingVertical: 12, marginBottom: 6 },
  pressed: { opacity: 0.6 },
  art: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  chip: { position: 'absolute', right: -7, bottom: -5, width: 32, height: 32, borderRadius: 16, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  time: { marginTop: 2 },
  done: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 4 },
  bones: { alignItems: 'center', gap: 12 },
  more: { paddingVertical: 18 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingBottom: 60 },
  narrow: { maxWidth: 310 },
});
