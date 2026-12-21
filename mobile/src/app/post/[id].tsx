/** One post with everything under it, and a place to answer. */
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, TopStrip } from '~/components/BackButton';
import { CommentRow } from '~/components/community/CommentRow';
import { PostCard } from '~/components/community/PostCard';
import { Face } from '~/components/Face';
import { Heading, Problem } from '~/components/friends/Bits';
import { SafetySheet, type About } from '~/components/friends/SafetySheet';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { PressFace } from '~/components/PressFace';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { ApiError } from '~/lib/api';
import { aboutPost, countOf, useComments, useCommunityActions, usePost } from '~/lib/community';
import { haptic } from '~/lib/haptics';
import { first, useHidden, useTry } from '~/lib/network';
import { useMe } from '~/lib/queries';
import { play } from '~/lib/sounds';
import type { Comment } from '~/shared/community-types';
import { color, font, shade } from '~/theme/tokens';

export default function PostPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const post = usePost(id);
  const comments = useComments(id);
  const { data: me } = useMe();
  const hidden = useHidden();
  const { reply, removePost, removeComment } = useCommunityActions();
  const { busy, problem, run } = useTry();
  const [about, setAbout] = useState<About | null>(null);
  const [text, setText] = useState('');
  const [to, setTo] = useState<Comment | null>(null);
  const box = useRef<ComponentRef<typeof TextInput>>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const p = post.data;
  const gone = !p && post.error instanceof ApiError && post.error.status === 404;
  const shown = (comments.data?.comments ?? []).filter((c) => !hidden.has(c.author.id));
  const ready = text.trim().length > 0;
  const asked = p?.postType === 'QUESTION';

  const answer = (c: Comment | null) => {
    haptic.tap();
    setTo(c);
    box.current?.focus();
  };
  const send = () =>
    void run('send', async () => {
      // Answers go one step deep: a reply to a reply joins the same thread.
      await reply(id, text.trim(), to ? (to.parentId ?? to.id) : undefined);
      haptic.success();
      play('sent');
      setText('');
      setTo(null);
      box.current?.blur();
      if (!to) setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 350);
    });
  const moreOnComment = (c: Comment) => {
    haptic.tap();
    const own = c.author.id === me?.id;
    setAbout({
      target: 'COMMENT',
      id: c.id,
      thing: 'this answer',
      ...((own || p?.canModerate) && { remove: { label: 'Delete this answer', warn: 'It goes for everyone, with any replies to it.', run: () => removeComment(id, c.id) } }),
      ...(!own && { who: { id: c.author.id, name: c.author.fullName, avatar: c.author.avatarUrl } }),
    });
  };
  const quiet = !p ? '' : p.author.id === me?.id ? "It's up! Answers will land right here." : asked ? `${first(p.author.fullName)} is waiting. Know this one?` : 'Nobody has said anything yet. Go first!';

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 64 }]}>
        {p ? (
          <>
            <PostCard
              full
              post={p}
              from={p.community?.name}
              onReply={() => answer(null)}
              onMore={() => {
                haptic.tap();
                setAbout(aboutPost(p, me?.id, () => removePost(p.id), p.canModerate));
              }}
            />
            {!comments.data && comments.error ? (
              <LoadFailed line="I couldn't load the answers. Try again?" busy={comments.isValidating} onRetry={() => void comments.mutate()} />
            ) : !comments.data ? (
              <View style={styles.bones} accessible accessibilityLabel="Loading the answers">
                <Skeleton height={90} radius={22} />
                <Skeleton height={90} radius={22} />
              </View>
            ) : shown.length === 0 ? (
              !p.isLocked && <TeySays pose="pointing" lineKey="first" line={quiet} />
            ) : (
              <View>
                <Heading>{asked ? countOf(comments.data.total, 'answer') : countOf(comments.data.total, 'reply', 'replies')}</Heading>
                {shown.map((c) => (
                  <CommentRow key={c.id} comment={c} hidden={hidden} onReply={p.isLocked ? null : answer} onMore={moreOnComment} />
                ))}
              </View>
            )}
          </>
        ) : gone ? (
          <TeySays pose="thinking" lineKey="gone" line="This post isn't here any more. Its writer may have taken it down." />
        ) : post.error ? (
          <LoadFailed line="I couldn't open that post. Check your connection?" busy={post.isValidating} onRetry={() => void post.mutate()} />
        ) : (
          <View style={styles.bones} accessible accessibilityLabel="Opening the post">
            <Skeleton height={48} width="60%" radius={24} />
            <Skeleton height={34} radius={12} />
            <Skeleton height={120} radius={22} />
          </View>
        )}
      </ScrollView>
      {p && (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 10 }]}>
          {p.isLocked ? (
            <Txt weight="heavy" center color={color.textSecondary}>
              This one is closed for answers.
            </Txt>
          ) : (
            <>
              {to && (
                <View style={styles.to}>
                  <Txt size={14} weight="heavy" color={color.brandDeep} style={styles.flex} numberOfLines={1}>
                    Replying to {to.author.fullName}
                  </Txt>
                  <Pressable accessibilityRole="button" accessibilityLabel="Answer the post instead" hitSlop={12} onPress={() => setTo(null)}>
                    <Glyph name="close" size={18} color={color.textSecondary} />
                  </Pressable>
                </View>
              )}
              <Problem>{problem}</Problem>
              <View style={styles.write}>
                {me && <Face userId={me.id} url={me.avatarUrl} size={40} />}
                <TextInput
                  ref={box}
                  value={text}
                  onChangeText={setText}
                  multiline
                  maxLength={4000}
                  maxFontSizeMultiplier={1.3}
                  placeholder={asked ? 'Write an answer' : 'Say something kind'}
                  accessibilityLabel="Your answer"
                  placeholderTextColor={color.textMuted}
                  style={styles.input}
                />
                <PressFace face={ready ? color.brand : color.section} lip={ready ? shade(color.brand) : color.border} radius={22} depth={3} label="Send" state={{ busy: busy !== null }} disabled={!ready || busy !== null} onPress={send} style={styles.send}>
                  {busy ? <ActivityIndicator size="small" color={color.white} /> : <Glyph name="send" size={21} color={ready ? color.white : color.textMuted} />}
                </PressFace>
              </View>
            </>
          )}
        </View>
      )}
      <TopStrip />
      <BackButton />
      <SafetySheet about={about} onClose={() => setAbout(null)} onGone={() => about?.target === 'POST' && router.back()} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, paddingBottom: 28, gap: 14 },
  bones: { gap: 14 },
  bar: { gap: 8, paddingHorizontal: 14, paddingTop: 10, borderTopWidth: 1.5, borderTopColor: color.section, backgroundColor: color.white },
  to: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 8 },
  write: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  input: { flex: 1, minHeight: 46, maxHeight: 130, borderRadius: 23, backgroundColor: color.section, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 12, fontFamily: font.bold, fontSize: 16, color: color.ink },
  send: { width: 46, height: 43, alignItems: 'center', justifyContent: 'center' },
});
