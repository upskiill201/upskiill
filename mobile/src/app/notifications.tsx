/** Everything that happened while you were away. Looking at it clears the badge. */
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, SectionList, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton, TopStrip } from '~/components/BackButton';
import { Face } from '~/components/Face';
import { LoadFailed } from '~/components/LoadFailed';
import { Skeleton } from '~/components/Skeleton';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { ago } from '~/lib/network';
import { lookFor, placeOf, useNotices, whenOf, wordsOf, type Notice, type When } from '~/lib/notices';
import { play } from '~/lib/sounds';
import { color, tint } from '~/theme/tokens';

const ORDER: When[] = ['Today', 'This week', 'Earlier'];

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate, all, loading, loadMore, seeAll, settle } = useNotices();
  const fresh = all.filter((n) => !n.isRead).length;
  const sections = useMemo(() => ORDER.map((title) => ({ title, data: all.filter((n) => whenOf(n.createdAt) === title) })).filter((s) => s.data.length > 0), [all]);

  const loaded = data !== undefined;
  useEffect(() => {
    if (loaded && fresh > 0) seeAll();
  }, [loaded, fresh, seeAll]);
  useEffect(() => settle, [settle]);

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
              <Animated.View entering={ZoomIn.springify().damping(11)}>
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
        renderItem={({ item }) => <Row n={item} />}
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

function Row({ n }: { n: Notice }) {
  const { headline, detail } = wordsOf(n);
  const look = lookFor(n.type);
  const to = placeOf(n.url ?? n.deepLink);
  return (
    <Pressable
      accessibilityRole={to ? 'button' : 'text'}
      accessibilityLabel={`${n.isRead ? '' : 'New. '}${headline}. ${detail ?? ''} ${ago(n.createdAt)}`}
      disabled={!to}
      onPress={() => {
        if (!to) return;
        haptic.tap();
        play('next');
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
      {!n.isRead && <View style={[styles.dot, { backgroundColor: look.tone }]} />}
    </Pressable>
  );
}

const Empty = () => (
  <Animated.View entering={FadeIn} style={styles.empty}>
    <Tey pose="waving" size={170} />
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
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 4 },
  bones: { alignItems: 'center', gap: 12 },
  more: { paddingVertical: 18 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingBottom: 60 },
  narrow: { maxWidth: 310 },
});
