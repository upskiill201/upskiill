/** What goes by on the Friends page: things friends did, and a question of your own now and then. */
import { router } from 'expo-router';
import { memo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Tap } from '~/components/Tap';
import { Chunky } from '~/components/celebrate/Glory';
import { TopicTile } from '~/components/TopicTile';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { Choice } from '~/components/lesson/Choice';
import { Pill } from '~/components/Pill';
import { CodeBlock, InlineText } from '~/components/RichText';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { ago, cheer, didWhat, first, noteCard } from '~/lib/network';
import { play } from '~/lib/sounds';
import type { Activity, Review } from '~/shared/network-types';
import { color, mix, shade, tint } from '~/theme/tokens';
import { Clap, openLearner } from './Bits';

const EMBER = mix(color.amber, 62, color.red);

/** The thing itself, drawn as big as it deserves. */
function Moment({ card: a }: { card: Activity }) {
  const course = a.course && { title: a.course.title, category: null };
  switch (a.type) {
    case 'STREAK_MILESTONE':
      return (
        <View style={[styles.panel, styles.row, { backgroundColor: shade(EMBER, 94) }]}>
          <Art name={(a.streakDays ?? 0) >= 30 ? 'pace30' : 'pace20'} size={92} />
          <View style={styles.flex}>
            <Chunky size={58}>{String(a.streakDays ?? 0)}</Chunky>
            <Txt size={19} weight="display" center leading={1.1} color={color.white}>
              days in a row
            </Txt>
          </View>
        </View>
      );
    case 'ACHIEVEMENT_UNLOCKED':
      return (
        <View style={[styles.panel, styles.row, { backgroundColor: mix(color.indigo, 74, color.ink) }]}>
          <Art name="badge" size={84} />
          <View style={styles.flex}>
            <Txt size={25} weight="display" leading={1.1} color={color.white}>
              {a.achievement?.name ?? 'An award'}
            </Txt>
            {a.achievement?.description && (
              <Txt size={14.5} weight="bold" leading={1.3} color={color.onColorSoft}>
                {a.achievement.description}
              </Txt>
            )}
          </View>
        </View>
      );
    case 'WORK_SHARED':
      return (
        <View style={styles.stack}>
          {a.work && <CodeBlock code={a.work.code.split('\n').slice(0, 14).join('\n')} />}
          {a.lessonTitle && (
            <Txt size={14} weight="bold" color={color.textSecondary}>
              {a.work?.language === 'sql' ? 'SQL' : 'Python'}, from {a.lessonTitle}
            </Txt>
          )}
        </View>
      );
    case 'COURSE_FINISHED':
      return (
        <View style={[styles.panel, styles.row, { backgroundColor: tint(color.gold, 34) }]}>
          <Art name="mortarboard" size={88} />
          <Txt size={22} weight="display" leading={1.14} style={styles.flex}>
            {a.course?.title ?? 'A course'}
          </Txt>
        </View>
      );
    default:
      return (
        course && (
          <View style={[styles.panel, styles.row, styles.course]}>
            <TopicTile course={course} size={76} />
            <View style={styles.flex}>
              <Txt size={19} weight="display" leading={1.16} numberOfLines={3} maxFontSizeMultiplier={1.2}>
                {a.type === 'LESSON_COMPLETED' && a.lessonTitle ? a.lessonTitle : course.title}
              </Txt>
              {a.type === 'LESSON_COMPLETED' && a.lessonTitle && (
                <Txt size={14} weight="bold" leading={1.3} numberOfLines={1} color={color.textSecondary}>
                  {course.title}
                </Txt>
              )}
            </View>
          </View>
        )
      );
  }
}

export const ActivityCard = memo(function ActivityCard({ card: a, at, bare, onMore }: { card: Activity; at?: number; /** On their own page: no need to say who. */ bare?: boolean; onMore?: (a: Activity) => void }) {
  const name = first(a.author.name);
  const what = didWhat(a);
  const joinIn = a.course && !a.course.enrolled && !a.isMine ? a.course : null;
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        {bare ? (
          <Txt size={16} weight="bold" style={styles.flex} leading={1.3}>
            {what[0].toUpperCase() + what.slice(1)}
            <Txt size={14} weight="bold" color={color.textMuted}>{`  ${ago(a.createdAt)}`}</Txt>
          </Txt>
        ) : (
          <Tap
            sound="next"
            accessibilityRole="button"
            accessibilityLabel={`${a.author.name} ${what}, ${ago(a.createdAt)}. See their profile.`}
            onPress={() => {
              noteCard({ kind: 'PROFILE_OPEN', activityId: a.id, position: at });
              openLearner(a.author.id);
            }}
            style={styles.author}
          >
            <Face userId={a.author.id} url={a.author.avatar} size={46} />
            <View style={styles.flex}>
              <Txt size={16} weight="bold" leading={1.28} maxFontSizeMultiplier={1.25}>
                <Txt size={16} weight="heavy">
                  {a.author.name}
                </Txt>{' '}
                {what}
              </Txt>
              <Txt size={13.5} weight="bold" color={color.textMuted} maxFontSizeMultiplier={1.2}>
                {ago(a.createdAt)}
                {a.inspiredBy ? `, because of ${first(a.inspiredBy.name)}` : ''}
              </Txt>
            </View>
          </Tap>
        )}
        {!a.isMine && onMore && (
          <Tap accessibilityRole="button" accessibilityLabel={`More about ${name}'s card`} hitSlop={8} onPress={() => onMore(a)} style={styles.dots}>
            <Glyph name="more" size={22} color={color.textMuted} />
          </Tap>
        )}
      </View>
      <Moment card={a} />
      <View style={styles.foot}>
        {a.isMine ? (
          a.cheerCount > 0 && (
            <View style={styles.cheers}>
              <Art name="cheer" size={28} />
              <Txt size={15} weight="heavy">
                {a.cheerCount}
              </Txt>
            </View>
          )
        ) : (
          <Clap kind="cheer" on={a.cheeredByMe} count={a.cheerCount} about={`${name}, who ${what}`} send={() => cheer(a.id)} />
        )}
        {joinIn && (
          <Pill
            quiet
            label="Learn it too"
            says={`Learn ${joinIn.title} too`}
            onPress={() => {
              noteCard({ kind: 'CTA', activityId: a.id, position: at });
              router.push({ pathname: '/courses', params: { see: joinIn.id } });
            }}
          />
        )}
      </View>
    </View>
  );
});

/** One of your own old questions. Nothing to win: it's practice. */
export const ReviewCard = memo(function ReviewCard({ review: r }: { review: Review }) {
  const [picked, setPicked] = useState<string | null>(null);
  const right = picked === r.correctOptionId;
  const why = picked === null ? null : (r.options.find((o) => o.id === picked)?.why ?? r.explanation);
  return (
    <View style={styles.review}>
      <View style={styles.row}>
        <Art name="brain" size={52} />
        <View style={styles.flex}>
          <Txt size={21} weight="display" leading={1.12}>
            Do you still know this?
          </Txt>
          <Txt size={14} weight="bold" leading={1.3} color={color.inkSoft} numberOfLines={2}>
            From {r.lessonTitle}, {r.daysAgo === 1 ? 'yesterday' : `${r.daysAgo} days ago`}
          </Txt>
        </View>
      </View>
      <InlineText text={r.prompt} size={17} weight="bold" />
      {r.message && (
        <View style={styles.message}>
          <InlineText text={r.message} size={16} />
        </View>
      )}
      {r.code && <CodeBlock code={r.code} />}
      <View style={styles.options}>
        {r.options.map((o) => (
          <Choice
            key={o.id}
            text={o.text}
            mark={picked === null ? 'idle' : o.id === r.correctOptionId ? 'right' : o.id === picked ? 'wrong' : 'out'}
            disabled={picked !== null}
            onPress={() => {
              const ok = o.id === r.correctOptionId;
              setPicked(o.id);
              play(ok ? 'right1' : 'wrong');
              haptic[ok ? 'success' : 'error']();
            }}
          />
        ))}
      </View>
      {picked !== null && (
        <Animated.View entering={FadeIn.duration(200)} accessibilityLiveRegion="polite">
          <Txt size={19} weight="display" leading={1.2} color={right ? color.correctInk : color.wrongInk}>
            {right ? 'Still got it!' : 'Good thing we checked'}
          </Txt>
          {why && <InlineText text={why} size={15.5} tone={color.inkSoft} />}
        </Animated.View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  // Edge to edge, with a band of the page between one card and the next.
  card: { gap: 11, marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4, borderTopWidth: 8, borderTopColor: color.section },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  author: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  dots: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  panel: { borderRadius: 26, paddingHorizontal: 16, paddingVertical: 14 },
  course: { backgroundColor: color.band },
  foot: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cheers: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  review: { gap: 12, borderRadius: 28, backgroundColor: tint(color.purple, 10), padding: 16, marginVertical: 14 },
  message: { borderRadius: 18, backgroundColor: color.white, padding: 14 },
  options: { gap: 8 },
});
