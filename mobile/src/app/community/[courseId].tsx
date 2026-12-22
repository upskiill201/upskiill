/** A topic's community: everyone learning the same thing, whichever course they picked. */
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSWRConfig } from 'swr';
import { Art, type ArtName } from '~/components/Art';
import { BackButton, TopStrip } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Tap } from '~/components/Tap';
import { Helpers } from '~/components/community/Helpers';
import { PostCard } from '~/components/community/PostCard';
import { Face } from '~/components/Face';
import { Switch } from '~/components/friends/Bits';
import { SafetySheet, type About } from '~/components/friends/SafetySheet';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { page, Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { TeySays, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { aboutPost, countOf, lockedFrom, lookOf, POST_TYPES, roomOf, useCommunity, useCommunityActions, type Locked, type Sort } from '~/lib/community';
import { HOME } from '~/lib/nav';
import { useHidden } from '~/lib/network';
import { PRO_STATUS } from '~/lib/pro';
import { useChosenCourse, useMe } from '~/lib/queries';
import { color, tint } from '~/theme/tokens';

const HERO = 216;
type Tab = 'new' | 'unanswered' | 'helpers';

export default function CommunityPage() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const [tab, setTab] = useState<Tab>('new');
  const [type, setType] = useState<string | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  const [past, setPast] = useState(false);
  const [pulling, setPulling] = useState(false);
  const sort: Sort = tab === 'unanswered' ? 'unanswered' : 'new';
  const c = useCommunity(courseId, sort, tab === 'new' ? type : null);
  const { data: me } = useMe();
  const hidden = useHidden();
  const { removePost } = useCommunityActions();
  const room = c.data?.community;
  const look = roomOf(room?.topic);
  const locked = lockedFrom(c.error);
  const posts = useMemo(() => (tab === 'helpers' ? [] : c.posts.filter((p) => !hidden.has(p.author.id))), [tab, c.posts, hidden]);

  const write = (kind: string) => {
    if (!room) return;
    router.push({ pathname: '/compose', params: { communityId: room.id, type: kind, ...(room.course && { courseId: room.course.id, courseTitle: room.course.title }) } });
  };

  if (locked) return <Outside lock={locked} />;

  const header = (
    <>
      <Scene height={HERO}>
        <View style={styles.stand}>
          <Art name={look.art} size={132} />
        </View>
      </Scene>
      <View style={page.body}>
        {room ? (
          <>
            <View>
              <Txt size={34} weight="display" center leading={1.1} accessibilityRole="header">
                {room.name}
              </Txt>
              <View style={styles.crowd}>
                {room.membersPreview.filter((m) => !hidden.has(m.id)).slice(0, 5).map((m, i) => (
                  <View key={m.id} style={[styles.ring, i > 0 && styles.over]}>
                    <Face userId={m.id} url={m.avatarUrl} size={34} />
                  </View>
                ))}
                <Txt size={15} weight="heavy" color={color.textSecondary}>
                  {countOf(room.memberCount, 'learner')}
                </Txt>
              </View>
            </View>
            <Tap sound="next" accessibilityRole="button" accessibilityLabel="Ask or share something" onPress={() => write('QUESTION')} style={({ pressed }) => [styles.ask, pressed && styles.pressed]}>
              {me && <Face userId={me.id} url={me.avatarUrl} size={44} />}
              <Txt size={17} weight="bold" color={color.textSecondary} style={styles.flex}>
                Ask or share something
              </Txt>
              <Glyph name="pencil" size={22} color={color.brand} />
            </Tap>
            <Switch
              options={[
                { id: 'new', label: 'New' },
                { id: 'unanswered', label: 'Help out' },
                { id: 'helpers', label: 'Top helpers' },
              ]}
              value={tab}
              onChange={setTab}
            />
            {tab === 'new' && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.types}>
                {Object.keys(POST_TYPES).map((k) => {
                  const t = lookOf(k);
                  const on = type === k;
                  return (
                    <Tap
                      key={k}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      accessibilityLabel={`Only ${t.label}`}
                      feel="select"
                      sound={on ? 'toggleOff' : 'select'}
                      onPress={() => {
                        setType(on ? null : k);
                      }}
                      style={[styles.type, on && { backgroundColor: tint(t.tone, 20) }]}
                    >
                      <Art name={t.art} size={26} />
                      <Txt size={15} weight="heavy" color={on ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
                        {t.label}
                      </Txt>
                    </Tap>
                  );
                })}
              </ScrollView>
            )}
            {tab === 'helpers' ? (
              <Helpers communityId={room.id} myId={me?.id} />
            ) : (
              posts.length === 0 && (
                <View style={styles.list}>
                  {tab === 'unanswered' ? (
                    <TeySays act="nice" lineKey="all" line="Every question here has an answer. Clever room." />
                  ) : (
                    <TeySays act="point" lineKey={type ?? 'any'} line={type ? 'Nobody has posted one of these yet. Yours would be the first!' : 'It’s a brand new room. Say hello and tell us what you’re learning!'} />
                  )}
                  {tab === 'new' && <Button label="Write the first one" onPress={() => write(type ?? 'DISCUSSION')} />}
                </View>
              )
            )}
          </>
        ) : c.error ? (
          <LoadFailed line="I couldn't open the door. Check your connection?" busy={c.isValidating} onRetry={() => void c.mutate()} />
        ) : (
          <View style={styles.list} accessible accessibilityLabel="Opening the community">
            <Skeleton height={40} width="56%" radius={14} />
            <Skeleton height={64} radius={22} />
            <Skeleton height={170} radius={26} />
            <Skeleton height={170} radius={26} />
          </View>
        )}
      </View>
    </>
  );

  return (
    <View style={page.root}>
      <FlatList
        data={posts}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <PostCard
              post={item}
              onMore={(p) => {
                setAbout(aboutPost(p, me?.id, () => removePost(p.id)));
              }}
            />
          </View>
        )}
        ListHeaderComponent={header}
        ListFooterComponent={c.loading ? <ActivityIndicator style={styles.more} color={color.brand} /> : <View style={styles.more} />}
        onScroll={(e) => setPast(e.nativeEvent.contentOffset.y > HERO - 40)}
        scrollEventThrottle={32}
        onEndReached={() => void c.loadMore()}
        onEndReachedThreshold={0.6}
        windowSize={7}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            onRefresh={() => {
              setPulling(true);
              void c.mutate().finally(() => setPulling(false));
            }}
          />
        }
      />
      {past && <TopStrip />}
      <BackButton />
      <SafetySheet about={about} onClose={() => setAbout(null)} />
    </View>
  );
}

/** Not a member: what's missing, and the one button that fixes it. */
function Outside({ lock }: { lock: Locked }) {
  // Asking again brings up the plans page if there really is no plan running.
  const { mutate } = useSWRConfig();
  const look = roomOf(lock.topic);
  const crowd = lock.members > 1 ? `${countOf(lock.members, 'learner')} inside. ` : '';
  const { choose } = useChosenCourse();
  if (lock.reason === 'LESSONS') {
    const left = lock.left ?? 1;
    const learn = () => {
      if (lock.courseId) choose(lock.courseId);
      router.dismissTo(HOME);
    };
    return (
      <Shut art={look.art} title={left === 1 ? 'One more lesson opens this door' : `${left} more lessons open this door`} act="yes" lineKey="LESSONS" line={`${crowd}Finish ${left === 1 ? 'it' : 'them'} and you can walk right in.`}>
        <Button label="Go to my lesson" onPress={learn} />
      </Shut>
    );
  }
  const plan = lock.reason === 'PLAN';
  return (
    <Shut
      art={look.art}
      title={plan ? 'Your free trial opens this door' : `This room is for ${lock.name} learners`}
      act="point"
      lineKey={lock.reason}
      line={`${crowd}${plan ? 'Start it and walk right in.' : `Pick any course in ${lock.name} and you're in straight away.`}`}
    >
      <Button label={plan ? 'See plans' : 'Find a course'} onPress={() => (plan ? void mutate(PRO_STATUS) : router.push('/courses'))} />
    </Shut>
  );
}

/** A closed room: its drawing, what's missing, and the way in. */
function Shut({ art, title, act, line, lineKey, children }: { art: ArtName; title: string; act: Act; line: string; lineKey: string; children: ReactNode }) {
  return (
    <View style={page.root}>
      <Scene height={300}>
        <View style={styles.stand}>
          <Art name={art} size={170} />
        </View>
      </Scene>
      <View style={page.body}>
        <Txt size={31} weight="display" center leading={1.1} accessibilityRole="header">
          {title}
        </Txt>
        <TeySays act={act} lineKey={lineKey} line={line} />
        {children}
      </View>
      <BackButton />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stand: { marginBottom: 30 },
  crowd: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 },
  ring: { borderRadius: 20, borderWidth: 2.5, borderColor: color.white },
  over: { marginLeft: -20 },
  ask: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 32, backgroundColor: color.section, paddingLeft: 10, paddingRight: 20 },
  pressed: { opacity: 0.65 },
  bleed: { marginHorizontal: -20 },
  types: { gap: 8, paddingHorizontal: 20 },
  type: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 22, backgroundColor: color.section, paddingLeft: 10, paddingRight: 15 },
  list: { gap: 14 },
  item: { paddingHorizontal: 20 },
  more: { height: 60 },
});
