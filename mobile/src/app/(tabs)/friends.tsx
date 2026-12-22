/** Friends: the fire you keep going together, and what everyone has been learning. */
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, RefreshControl, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tap } from '~/components/Tap';
import { PostCard } from '~/components/community/PostCard';
import { BellButton } from '~/components/BellButton';
import { Button } from '~/components/Button';
import { Face } from '~/components/Face';
import { Heading, PersonRow, Problem } from '~/components/friends/Bits';
import { BuddySheet } from '~/components/friends/BuddySheet';
import { campSky, Campfire } from '~/components/friends/Campfire';
import { ActivityCard, ReviewCard } from '~/components/friends/Cards';
import { SafetySheet, type About } from '~/components/friends/SafetySheet';
import { SquadCard } from '~/components/friends/SquadCard';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { Art } from '~/components/Art';
import { page, Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { aboutPost, countOf, roomOf, useCommunityActions, useCommunityFeed, useMyCommunities } from '~/lib/community';
import { haptic } from '~/lib/haptics';
import { HOME } from '~/lib/nav';
import { duelEnd, feedRows, fireLine, first, noteCard, useBuddies, useDuels, useFeed, useFriendActions, useHidden, useSquad, useTry } from '~/lib/network';
import { mixFeed, withGames, type HomeRow } from '~/lib/feed';
import { useSaved } from '~/lib/saved';
import { useChosenCourse, useMe } from '~/lib/queries';
import { useWornBy } from '~/lib/shop';
import { play } from '~/lib/sounds';
import type { FeedItem, MyCommunity } from '~/shared/community-types';
import type { Activity, Buddies, Buddy, DuelSummary } from '~/shared/network-types';
import { color, tint } from '~/theme/tokens';
import { useTabSpace } from '~/components/TabBar';

type Row = HomeRow;

/** What was on screen long enough to read teaches the order of the next visit. */
function onSeen({ viewableItems }: { viewableItems: { item: Row }[] }) {
  for (const { item } of viewableItems) if (item.kind === 'activity') noteCard({ kind: 'IMPRESSION', activityId: item.card.id, position: item.at });
}

const go = (to: '/people' | '/courses') => {
  router.push(to);
};

export default function Friends() {
  const tabSpace = useTabSpace();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { data: me } = useMe();
  const buddies = useBuddies(true);
  const feed = useFeed();
  const { data: squad } = useSquad();
  const { data: duels } = useDuels();
  const mine = useMyCommunities();
  const hidden = useHidden();
  const { removePost } = useCommunityActions();
  const posts = useCommunityFeed(true);
  const [near, setNear] = useState<Buddy | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  const [pulling, setPulling] = useState(false);
  const { refresh } = useFriendActions();

  const b = buddies.data;
  const frames = useWornBy(useMemo(() => (me && b ? [me.id, ...b.buddies.map((x) => x.id)] : []), [me, b]));
  const cards = useMemo(() => mixFeed(feedRows(feed.data, hidden), (posts.data?.items ?? []).filter((i) => !hidden.has(i.post.author.id))), [feed.data, posts.data, hidden]);
  const playing = duels?.duels?.some(isLive) ?? false;
  const hasSquad = squad !== undefined;
  const rows = useMemo<Row[]>(() => withGames(cards, [...(playing ? (['duels'] as const) : []), ...(hasSquad ? (['squad'] as const) : [])]), [cards, playing, hasSquad]);
  const waiting = cards.length === 0 && (!feed.data || !posts.data);
  const lost = waiting && Boolean(feed.error ?? posts.error);

  const moreOnCard = (a: Activity) => {
    setAbout({ target: 'ACTIVITY', id: a.id, thing: 'this card', who: a.author });
  };
  const moreOnPost = ({ post }: FeedItem) => {
    setAbout(aboutPost(post, me?.id, () => removePost(post.id)));
  };

  const header = (
    <>
      <Scene height={(width / 390) * 280 + 84} time={campSky()}>
        <Txt size={34} weight="display" leading={1.1} color={color.white} accessibilityRole="header" style={[styles.title, { top: insets.top + 8 }]}>
          Friends
        </Txt>
        <View style={styles.camp}>
          {me && <Campfire data={b} me={{ id: me.id, name: me.fullName ?? 'You', avatar: me.avatarUrl ?? null }} frames={frames} onBuddy={setNear} onMe={() => router.navigate(b?.meLearnedToday ? '/you' : HOME)} onAdd={() => go('/people')} />}
        </View>
        <View style={[styles.add, { top: insets.top + 8 }]}>
          <BellButton />
          <Tap sound="next" accessibilityRole="button" accessibilityLabel="Add friends" onPress={() => go('/people')} style={styles.round}>
            <Glyph name="userPlus" size={23} />
          </Tap>
        </View>
      </Scene>
      <View style={[page.body, styles.body]}>
        {b ? (
          <>
            <Txt size={25} weight="display" center leading={1.14}>
              {fireLine(b)}
            </Txt>
            {b.buddies.length === 0 && b.incoming.length === 0 && <Button label="Add a friend" onPress={() => go('/people')} />}
            <Requests data={b} />
          </>
        ) : buddies.error ? (
          <LoadFailed line="I couldn't find your friends. Check your connection?" busy={buddies.isValidating} onRetry={() => void buddies.mutate()} />
        ) : (
          <View style={styles.center}>
            <Skeleton height={30} width="72%" radius={12} />
          </View>
        )}
        {me && (mine.data?.communities?.length ?? 0) > 0 && <Say me={{ id: me.id, avatar: me.avatarUrl ?? null }} />}
        <MyCommunities list={mine.data?.communities} failed={mine.error !== undefined} />
        {cards.length === 0 &&
          (lost ? (
            <LoadFailed
              line="I couldn't load what's new. Check your connection?"
              busy={feed.isValidating || posts.isValidating}
              onRetry={() => {
                void feed.mutate();
                void posts.mutate();
              }}
            />
          ) : waiting ? (
            <View style={styles.bones} accessible accessibilityLabel="Loading what's new">
              <Skeleton height={170} radius={26} />
              <Skeleton height={170} radius={26} />
            </View>
          ) : (
            <TeySays act="point" lineKey="quiet" line="It's quiet here. When your friends finish lessons or someone posts, you'll see it here." />
          ))}
      </View>
    </>
  );

  return (
    <View style={page.root}>
      <FlatList
        data={rows}
        keyExtractor={(r) => r.key}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {item.kind === 'activity' ? (
              <ActivityCard card={item.card} at={item.at} onMore={moreOnCard} />
            ) : item.kind === 'review' ? (
              <ReviewCard review={item.review} />
            ) : item.kind === 'duels' ? (
              <View style={styles.game}>
                <Duels list={duels?.duels} />
              </View>
            ) : item.kind === 'squad' ? (
              <View style={styles.game}>{squad && <SquadCard squad={squad.squad} />}</View>
            ) : (
              <PostCard post={item.item.post} from={item.item.community.name} onMore={() => moreOnPost(item.item)} />
            )}
          </View>
        )}
        ListHeaderComponent={header}
        ListFooterComponent={
          <>
            {cards.length > 0 && <CaughtUp />}
            <View style={{ height: tabSpace }} />
          </>
        }
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onSeen}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60, minimumViewTime: 500 }}
        windowSize={7}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            tintColor={color.white}
            onRefresh={() => {
              setPulling(true);
              refresh();
              void Promise.allSettled([buddies.mutate(), posts.mutate(), mine.mutate()]).then(() => setPulling(false));
            }}
          />
        }
      />
      <BuddySheet buddy={near && (b?.buddies.find((x) => x.id === near.id) ?? near)} frame={near ? frames[near.id]?.FRAME : null} onClose={() => setNear(null)} />
      <SafetySheet about={about} onClose={() => setAbout(null)} />
    </View>
  );
}

/** People who asked to sit down. */
function Requests({ data }: { data: Buddies }) {
  const { ask, remove } = useFriendActions();
  const { busy, problem, run } = useTry();
  if (data.incoming.length === 0) return problem ? <Problem>{problem}</Problem> : null;
  return (
    <View style={styles.requests}>
      {data.incoming.map((p) => (
        <PersonRow key={p.id} who={p} line="Wants to learn with you">
          <Tap accessibilityRole="button" accessibilityLabel={`Say no to ${p.name}`} disabled={busy !== null} onPress={() => void run(`no${p.id}`, () => remove(p.id))} style={styles.no}>
            <Glyph name="close" size={20} color={color.textSecondary} />
          </Tap>
          <Pill
            label="Yes!"
            says={`Say yes to ${p.name}`}
            onPress={() => {
              haptic.success();
              play('friend');
              void run(p.id, () => ask(p.id));
            }}
          />
        </PersonRow>
      ))}
      <Problem>{problem}</Problem>
    </View>
  );
}

const isLive = (d: DuelSummary) => d.myTurn || d.status === 'OPPONENT_TURN' || d.status === 'CHALLENGER_TURN' || d.status === 'DONE';

/** The box at the top of the feed: one tap and they're writing. */
function Say({ me }: { me: { id: string; avatar: string | null } }) {
  return (
    <Tap sound="next" accessibilityRole="button" accessibilityLabel="Write a post" onPress={() => router.push('/compose')} style={({ pressed }) => [styles.say, pressed && styles.pressed]}>
      <Face userId={me.id} url={me.avatar} size={44} />
      <View style={styles.saying}>
        <Txt size={16} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
          What did you learn today?
        </Txt>
      </View>
      <Glyph name="image" size={28} color={color.correct} />
    </Tap>
  );
}

function Duels({ list }: { list: DuelSummary[] | undefined }) {
  const shown = (list ?? []).filter(isLive).slice(0, 4);
  if (shown.length === 0) return null;
  return (
    <View>
      <Heading>Duels</Heading>
      {shown.map((d) => {
        const end = duelEnd(d);
        const name = first(d.other.name);
        const line = d.myTurn ? d.lessonTitle : end === 'waiting' ? `Waiting for ${name}. ${d.lessonTitle}` : `${d.myScore} to ${d.theirScore}. ${d.lessonTitle}`;
        const title = d.myTurn ? `Your turn against ${name}` : end === 'waiting' ? `You played ${name}` : end === 'won' ? `You beat ${name}` : end === 'lost' ? `${name} won this one` : `A tie with ${name}`;
        const open = () => {
          router.push({ pathname: '/duel/[id]', params: { id: d.id } });
        };
        return (
          <Tap sound="next" key={d.id} accessibilityRole="button" accessibilityLabel={`${title}. ${line}`} onPress={open} style={({ pressed }) => [styles.duel, pressed && styles.pressed]}>
            <View style={!d.myTurn && end !== 'won' && styles.dim}>
              <Art name={end === 'won' ? 'trophy' : 'duel'} size={48} />
            </View>
            <View style={styles.flex}>
              <Txt size={17} weight="heavy" leading={1.25} numberOfLines={1}>
                {title}
              </Txt>
              <Txt size={14} weight="bold" leading={1.3} numberOfLines={1} color={color.textSecondary}>
                {line}
              </Txt>
            </View>
            {d.myTurn ? <Pill label="Play" says={`Play ${name}`} tone={color.purple} onPress={open} /> : <Glyph name="chevron" size={18} color={color.textMuted} />}
          </Tap>
        );
      })}
    </View>
  );
}

function MyCommunities({ list, failed }: { list: MyCommunity[] | undefined; failed: boolean }) {
  const { enrollment } = useChosenCourse();
  const saved = useSaved().length;
  if (!list) return failed ? null : <Skeleton height={150} radius={24} />;
  // Learning already, but not seated: the door itself knows how many lessons are left.
  if (list.length === 0 && enrollment)
    return (
      <View style={styles.bones}>
        <TeySays act="point" lineKey="soon" line="Your course has a community. Come and see what opens its door." />
        <Button label="See my community" sound="next" onPress={() => router.push({ pathname: '/community/[courseId]', params: { courseId: enrollment.courseId } })} />
      </View>
    );
  if (list.length === 0)
    return (
      <View style={styles.bones}>
        <TeySays act="point" lineKey="none" line="Everyone learning the same thing shares a community. Start a course to join yours." />
        <Button label="Find a course" onPress={() => go('/courses')} />
      </View>
    );
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.shelf}>
      {list.map((c) => {
        const room = roomOf(c.topic);
        return (
          <Tap
            key={c.id}
            accessibilityRole="button"
            accessibilityLabel={`${c.name} community. ${countOf(c.memberCount, 'learner')}.`}
            sound="next"
            onPress={() => {
              router.push({ pathname: '/community/[courseId]', params: { courseId: c.course?.id ?? c.topic } });
            }}
            style={({ pressed }) => [styles.club, pressed && styles.pressed]}
          >
            <View style={[styles.door, { backgroundColor: tint(room.tone, 20), borderColor: room.tone }]}>
              <Art name={room.art} size={48} />
            </View>
            <Txt size={13.5} weight="heavy" center leading={1.2} numberOfLines={1} maxFontSizeMultiplier={1.1}>
              {c.name}
            </Txt>
          </Tap>
        );
      })}
      {saved > 0 && (
        <Tap sound="next" accessibilityRole="button" accessibilityLabel={countOf(saved, 'saved post')} onPress={() => router.push('/saved')} style={({ pressed }) => [styles.club, pressed && styles.pressed]}>
          <View style={[styles.door, { backgroundColor: tint(color.gold, 26), borderColor: color.gold }]}>
            <Glyph name="bookmark" size={34} color={color.gold} />
          </View>
          <Txt size={13.5} weight="heavy" center leading={1.2} maxFontSizeMultiplier={1.1}>
            Saved
          </Txt>
        </Tap>
      )}
    </ScrollView>
  );
}

/** The end. No endless scroll: the next thing to do is learn. */
const CaughtUp = () => (
  <View style={styles.end}>
    <TeySays act="nice" lineKey="end" line="That's everything. Your turn to give them something to be jealous of." />
    <Button label="Next lesson" onPress={() => router.navigate(HOME)} />
  </View>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  title: { position: 'absolute', left: 20, textShadowColor: color.ink, textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 },
  add: { position: 'absolute', right: 12, flexDirection: 'row', gap: 12 },
  // Room for the names under the two nearest seats.
  camp: { paddingBottom: 18 },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  body: { paddingBottom: 6 },
  center: { alignItems: 'center' },
  requests: { borderRadius: 26, backgroundColor: tint(color.gold, 24), paddingHorizontal: 14, paddingVertical: 8 },
  no: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  bones: { gap: 14 },
  item: { paddingHorizontal: 20 },
  duel: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 12 },
  dim: { opacity: 0.55 },
  pressed: { opacity: 0.65 },
  bleed: { marginHorizontal: -20 },
  shelf: { gap: 14, paddingHorizontal: 20 },
  club: { width: 82, gap: 5, alignItems: 'center' },
  door: { width: 78, height: 78, borderRadius: 39, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  say: { flexDirection: 'row', alignItems: 'center', gap: 11, minHeight: 56 },
  saying: { flex: 1, minHeight: 46, justifyContent: 'center', borderRadius: 23, borderWidth: 2, borderColor: color.border, paddingHorizontal: 17 },
  game: { marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 14, borderTopWidth: 8, borderTopColor: color.section },
  end: { gap: 14, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 36 },
});
