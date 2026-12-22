/** One answer, and what people said back to it. */
import { StyleSheet, View } from 'react-native';
import { Tap } from '~/components/Tap';
import { Clap } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { likeComment } from '~/lib/community';
import type { Comment } from '~/shared/community-types';
import { color } from '~/theme/tokens';
import { Byline, Words } from './PostCard';

export function CommentRow({ comment: c, hidden, onReply, onMore }: { comment: Comment; hidden: ReadonlySet<string>; /** Null once the post is closed. */ onReply: ((to: Comment) => void) | null; onMore: (c: Comment) => void }) {
  const inner = c.parentId !== null;
  return (
    <View style={inner ? styles.inner : styles.outer}>
      <View style={styles.head}>
        <Byline author={c.author} when={c.createdAt} size={inner ? 34 : 42} />
        <Tap accessibilityRole="button" accessibilityLabel={`More about ${c.author.fullName}'s answer`} hitSlop={8} onPress={() => onMore(c)} style={styles.dots}>
          <Glyph name="more" size={20} color={color.textMuted} />
        </Tap>
      </View>
      <Words text={c.contentText} size={16} />
      <View style={styles.foot}>
        <Clap kind="like" on={c.likedByMe} count={c.likeCount} about={`${c.author.fullName}'s answer`} send={likeComment(c.id)} />
        {onReply && (
          <Tap accessibilityRole="button" accessibilityLabel={`Reply to ${c.author.fullName}`} onPress={() => onReply(c)} style={styles.reply}>
            <Txt size={15} weight="heavy" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
              Reply
            </Txt>
          </Tap>
        )}
      </View>
      {c.replies
        ?.filter((r) => !hidden.has(r.author.id))
        .map((r) => (
          <CommentRow key={r.id} comment={r} hidden={hidden} onReply={onReply} onMore={onMore} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { gap: 7, paddingTop: 16, borderTopWidth: 1.5, borderTopColor: color.section },
  inner: { gap: 6, marginTop: 8, marginLeft: 12, paddingLeft: 16, borderLeftWidth: 4, borderLeftColor: color.section },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dots: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  foot: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  reply: { minHeight: 44, justifyContent: 'center' },
});
