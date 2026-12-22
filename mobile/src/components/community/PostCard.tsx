/** A post: in a list it opens, on its own page it's all there. */
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { memo, useEffect, useState } from 'react';
import { Linking, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Face } from '~/components/Face';
import { Tap } from '~/components/Tap';
import { Clap, openLearner } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { countOf, likePost, lookOf, piecesOf, tally, vote } from '~/lib/community';
import { ago } from '~/lib/network';
import { toggleSaved, useSaved } from '~/lib/saved';
import type { Author, Poll as PollData, Post } from '~/shared/community-types';
import { CALM, LIVELY } from '~/theme/motion';
import { color, mix, tint } from '~/theme/tokens';

const openLink = (url: string) => void (/^https:/.test(url) ? openBrowserAsync(url) : Linking.openURL(url)).catch(() => undefined);

/** What somebody wrote, with @people and links that open. */
export function Words({ text, size = 16.5, lines }: { text: string; size?: number; lines?: number }) {
  return (
    <Txt size={size} weight="medium" leading={1.5} numberOfLines={lines}>
      {piecesOf(text).map((p, i) =>
        p.mention || p.link ? (
          <Txt key={i} size={size} weight="bold" color={color.brandDeep} accessibilityRole="link" onPress={lines ? undefined : () => (p.mention ? openLearner(p.mention) : openLink(p.link!))}>
            {p.text}
          </Txt>
        ) : (
          p.text
        ),
      )}
    </Txt>
  );
}

/** Who wrote it, and when. */
export function Byline({ author, when, edited, size = 44 }: { author: Author; when: string; edited?: boolean; size?: number }) {
  return (
    <Tap sound="next" accessibilityRole="button" accessibilityLabel={`${author.fullName}. See their profile.`} onPress={() => openLearner(author.id)} style={styles.by}>
      <Face userId={author.id} url={author.avatarUrl} size={size} />
      <View style={styles.flex}>
        <View style={styles.name}>
          <Txt size={16} weight="heavy" numberOfLines={1} leading={1.3} style={styles.shrink} maxFontSizeMultiplier={1.2}>
            {author.fullName}
          </Txt>
          {author.isCreator && (
            <View style={styles.teacher}>
              <Txt size={11.5} weight="heavy" color={color.brandDeep} maxFontSizeMultiplier={1.1}>
                Teacher
              </Txt>
            </View>
          )}
        </View>
        <Txt size={13.5} weight="bold" leading={1.3} color={color.textMuted} maxFontSizeMultiplier={1.2}>
          {ago(when)}
          {edited ? ', edited' : ''}
        </Txt>
      </View>
    </Tap>
  );
}

function Share({ part, on, ahead }: { part: number; on: boolean; ahead: boolean }) {
  const reduce = useReducedMotion();
  const v = useSharedValue(reduce ? part : 0);
  useEffect(() => {
    v.set(reduce ? part : withSpring(part, CALM));
  }, [part, reduce, v]);
  const fill = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(1, v.get())) * 100}%` }));
  return <Animated.View style={[styles.share, { backgroundColor: on ? tint(color.brand, 26) : ahead ? tint(color.brand, 14) : color.border }, fill]} />;
}

function Poll({ postId, poll, locked }: { postId: string; poll: PollData; locked: boolean }) {
  // What was just voted, until the list itself knows.
  const [mine, setMine] = useState<PollData | null>(null);
  const shown = mine ?? poll;
  const voted = shown.myOptionId !== null;
  const votes = shown.options.reduce((n, o) => n + o.voteCount, 0);
  const pick = (id: string) => {
    if (locked || id === shown.myOptionId) return;
    const before = shown.myOptionId;
    setMine({ myOptionId: id, options: shown.options.map((o) => ({ ...o, voteCount: o.voteCount + (o.id === id ? 1 : o.id === before ? -1 : 0) })) });
    vote(postId, id).then(
      (r) => setMine({ myOptionId: r.votedOptionId, options: r.options }),
      () => setMine(null),
    );
  };
  return (
    <View style={styles.poll}>
      {tally(shown).map((o) => {
        const on = o.id === shown.myOptionId;
        return (
          <Tap
            key={o.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, disabled: locked }}
            accessibilityLabel={voted ? `${o.text}, ${Math.round(o.part * 100)}%` : o.text}
            disabled={locked}
            feel="select"
            sound="select"
            onPress={() => pick(o.id)}
            style={[styles.option, on && styles.mine]}
          >
            {voted && <Share part={o.part} on={on} ahead={o.ahead} />}
            <Txt size={16} weight={on ? 'heavy' : 'bold'} color={on ? color.brandDeep : color.ink} style={styles.flex}>
              {o.text}
            </Txt>
            {voted && (
              <Txt size={15} weight="heavy" color={on ? color.brandDeep : color.textSecondary}>
                {Math.round(o.part * 100)}%
              </Txt>
            )}
          </Tap>
        );
      })}
      <Txt size={13.5} weight="bold" color={color.textMuted}>
        {locked ? 'Voting is over. ' : ''}
        {votes === 0 ? 'No votes yet. Be the first!' : `${countOf(votes, 'vote')}${voted || locked ? '' : '. Tap one to see how it stands.'}`}
      </Txt>
    </View>
  );
}

/** In a list: the pictures together, edge to edge. One, two, one over two, or four. */
function Album({ urls, onPress }: { urls: string[]; onPress: () => void }) {
  const { width } = useWindowDimensions();
  const half = (width - 3) / 2;
  const size = (i: number) => (urls.length === 1 ? { width, height: width * 0.8 } : urls.length === 2 ? { width: half, height: half * 1.25 } : urls.length === 3 && i === 0 ? { width, height: width * 0.56 } : { width: half, height: half * 0.8 });
  return (
    <Tap sound="next" accessibilityRole="imagebutton" accessibilityLabel={urls.length === 1 ? 'A picture. Open the post.' : `${urls.length} pictures. Open the post.`} onPress={onPress} style={styles.album}>
      {urls.slice(0, 4).map((u, i) => (
        <Image key={u} source={u} style={[styles.shot, size(i)]} contentFit="cover" transition={150} />
      ))}
    </Tap>
  );
}

/** Keeps it on this phone, to read again. */
function Keep({ post, from }: { post: Post; from?: string | null }) {
  const reduce = useReducedMotion();
  const on = useSaved().some((s) => s.post.id === post.id);
  const drop = useSharedValue(0);
  const look = useAnimatedStyle(() => ({ transform: [{ translateY: -9 * drop.get() }, { scale: 1 + 0.25 * drop.get() }] }));
  return (
    <Tap
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      accessibilityLabel={on ? 'Saved. Take it out.' : 'Save this post'}
      sound={on ? 'tap' : 'saved'}
      onPress={() => {
        if (!on && !reduce) drop.set(withSequence(withTiming(1, { duration: 110 }), withSpring(0, LIVELY)));
        toggleSaved({ reason: 'saved', likedByMe: post.likedByMe, post, community: { id: '', name: from ?? '', courseId: null, courseTitle: null } });
      }}
      style={styles.answers}
    >
      <Animated.View style={look}>
        <Glyph name="bookmark" size={23} color={on ? color.gold : color.borderStrong} />
      </Animated.View>
      <Txt size={15} weight="heavy" color={on ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
        {on ? 'Saved' : 'Save'}
      </Txt>
    </Tap>
  );
}

function Pictures({ urls, full }: { urls: string[]; full?: boolean }) {
  const { width } = useWindowDimensions();
  const one = urls.length === 1;
  const w = one ? width - 40 : (width - 40) * 0.74;
  const h = full && one ? w : w * 0.66;
  return (
    <ScrollView horizontal scrollEnabled={!one} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pictures} style={styles.bleed}>
      {urls.map((u, i) => (
        <Tap key={u} accessibilityRole="imagebutton" accessibilityLabel={`Picture ${i + 1} of ${urls.length}`} disabled={!full} onPress={() => openLink(u)}>
          <Image source={u} style={[styles.picture, { width: w, height: h }]} contentFit={full && one ? 'contain' : 'cover'} transition={150} />
        </Tap>
      ))}
    </ScrollView>
  );
}

export const PostCard = memo(function PostCard({ post: p, full, from, onMore, onReply }: { post: Post; /** On its own page. */ full?: boolean; /** Which community, when several are mixed. */ from?: string | null; onMore?: (p: Post) => void; onReply?: () => void }) {
  const look = lookOf(p.postType);
  const open = () => {
    router.push({ pathname: '/post/[id]', params: { id: p.id } });
  };
  return (
    <View style={[styles.card, full && styles.alone]}>
      <View style={styles.head}>
        <Byline author={p.author} when={p.createdAt} edited={Boolean(p.editedAt)} />
        {onMore && (
          <Tap accessibilityRole="button" accessibilityLabel={`More about ${p.author.fullName}'s post`} hitSlop={8} onPress={() => onMore(p)} style={styles.dots}>
            <Glyph name="more" size={22} color={color.textMuted} />
          </Tap>
        )}
      </View>
      <Tap sound="next" accessibilityRole={full ? undefined : 'button'} accessibilityLabel={full ? undefined : `${look.label}: ${p.title ?? p.contentText.slice(0, 120)}`} disabled={full} onPress={open} style={styles.words}>
        <View style={styles.tags}>
          <Art name={look.art} size={26} />
          <Txt size={14} weight="heavy" color={mix(look.tone, 82, color.ink)}>
            {look.label}
            {from ? ` in ${from}` : ''}
          </Txt>
          {p.isPinned && <Glyph name="pin" size={16} color={color.textMuted} />}
          {p.isLocked && <Glyph name="lock" size={15} color={color.textMuted} />}
        </View>
        {p.title && (
          <Txt size={full ? 26 : 20} weight="display" leading={1.16} accessibilityRole={full ? 'header' : undefined}>
            {p.title}
          </Txt>
        )}
        {p.contentText.trim() !== '' && p.contentText.trim() !== p.title?.trim() && <Words text={p.contentText} lines={full ? undefined : 5} />}
      </Tap>
      {p.poll && <Poll postId={p.id} poll={p.poll} locked={p.isLocked} />}
      {p.images.length > 0 && (full ? <Pictures urls={p.images} full /> : <Album urls={p.images} onPress={open} />)}
      {full &&
        p.attachments.map((a) => (
          <Tap key={a.id} accessibilityRole="link" onPress={() => openLink(a.url)} style={styles.file}>
            <Art name="clipboard" size={30} />
            <Txt weight="heavy" size={15} numberOfLines={1} color={color.brandDeep} style={styles.flex}>
              {a.filename}
            </Txt>
          </Tap>
        ))}
      {(p.lesson ?? p.course) && (
        <View style={styles.lesson}>
          <Glyph name="book" size={17} color={color.brand} />
          <Txt size={14} weight="heavy" numberOfLines={1} color={color.brandDeep} style={styles.shrink}>
            {(p.lesson ?? p.course)!.title}
          </Txt>
        </View>
      )}
      {!full && p.commentCount > 0 && (
        <Tap sound="next" accessibilityRole="button" accessibilityLabel={`Read ${countOf(p.commentCount, 'answer')}`} onPress={open} style={styles.talk}>
          {p.commenters?.slice(0, 3).map((c, i) => (
            <View key={c.id} style={[styles.face, i > 0 && styles.over]}>
              <Face userId={c.id} url={c.avatarUrl} size={26} />
            </View>
          ))}
          <Txt size={14} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
            {countOf(p.commentCount, 'answer')}
          </Txt>
        </Tap>
      )}
      <View style={styles.foot}>
        <Clap wide kind="like" on={p.likedByMe} count={p.likeCount} about={`${p.author.fullName}'s post`} send={likePost(p.id)} />
        <Tap accessibilityRole="button" accessibilityLabel={`${countOf(p.commentCount, 'answer')}. ${full ? 'Write one.' : 'Read them.'}`} onPress={full ? onReply : open} style={styles.answers}>
          <Glyph name="bubble" size={24} color={p.commentCount > 0 ? color.brand : color.borderStrong} />
          <Txt size={15} weight="heavy" color={p.commentCount > 0 ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
            {p.postType === 'QUESTION' ? 'Answer' : 'Reply'}
          </Txt>
        </Tap>
        <Keep post={p} from={from} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  shrink: { flexShrink: 1 },
  // Edge to edge, with a band of the page between one card and the next.
  card: { gap: 11, marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4, borderTopWidth: 8, borderTopColor: color.section },
  alone: { borderTopWidth: 0, paddingTop: 0 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  by: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  teacher: { borderRadius: 9, backgroundColor: color.selectBg, paddingHorizontal: 8, paddingVertical: 2 },
  dots: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  words: { gap: 6 },
  tags: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bleed: { marginHorizontal: -20 },
  pictures: { gap: 10, paddingHorizontal: 20 },
  picture: { borderRadius: 22, backgroundColor: color.section },
  file: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, borderRadius: 18, backgroundColor: color.band, paddingHorizontal: 14 },
  lesson: { alignSelf: 'flex-start', maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 14, backgroundColor: color.band, paddingHorizontal: 12, paddingVertical: 7 },
  talk: { minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: 6 },
  foot: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1.5, borderTopColor: color.section },
  answers: { flex: 1, minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  face: { borderRadius: 16, borderWidth: 2, borderColor: color.white },
  over: { marginLeft: -15 },
  album: { marginHorizontal: -20, flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
  shot: { backgroundColor: color.section },
  poll: { gap: 8 },
  option: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 18, borderWidth: 2, borderColor: color.border, paddingHorizontal: 16, paddingVertical: 10, overflow: 'hidden' },
  mine: { borderColor: color.brand },
  share: { position: 'absolute', left: 0, top: 0, bottom: 0 },
});
