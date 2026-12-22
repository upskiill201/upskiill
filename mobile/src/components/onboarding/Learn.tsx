/** "What do you want to learn?": what's hot as cards to swipe, then every topic. */
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { isHotCourse } from '@/lib/courses/hot';
import type { CatalogCourse } from '@/lib/onboarding/v3/catalog';
import { topicOf } from '@/lib/onboarding/v3/lines';
import { Art, topicArt } from '~/components/Art';
import { Button } from '~/components/Button';
import { courseArt, topicInk, TopicTile } from '~/components/TopicTile';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import { color, mix, shade, tint } from '~/theme/tokens';
import { arrive, Option } from './Option';

const ORDER = ['Coding', 'AI', 'Personal Finance', 'Career', 'Business', 'Communication', 'Leadership & Management', 'Negotiation & Conflict'];

/** Two courses that shorten to the same subject keep their full titles. */
export function subjects(list: CatalogCourse[]): Map<string, string> {
  const short = (c: CatalogCourse) => topicOf(c.title) ?? c.title;
  return new Map(list.map((c) => [c.id, list.filter((o) => short(o) === short(c)).length > 1 ? c.title : short(c)]));
}

export function Learn({ courses, failed, onRetry, category, onCategory, selected, onPick }: { courses: CatalogCourse[] | undefined; failed: boolean; onRetry: () => void; category: string | null; onCategory: (c: string) => void; selected?: string; onPick: (c: CatalogCourse) => void }) {
  if (!courses) {
    return failed ? (
      <View style={styles.error}>
        <Art name="planet" size={84} />
        <Txt weight="heavy" center>
          I couldn&apos;t load the courses.
        </Txt>
        <Button label="Try again" onPress={onRetry} />
      </View>
    ) : (
      <View style={styles.grid} accessibilityLabel="Loading courses">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Animated.View key={i} entering={FadeIn.delay(i * 60)} style={styles.bone} />
        ))}
      </View>
    );
  }
  const names = subjects(courses);
  if (category) {
    const list = courses.filter((c) => c.category === category);
    return (
      <View style={styles.list}>
        {list.map((c, i) => (
          <Option
            key={c.id}
            order={Math.min(i, 7)}
            label={names.get(c.id) ?? c.title}
            sub={c.firstLesson.durationMinutes ? `Starts with ${c.firstLesson.durationMinutes} ${c.firstLesson.durationMinutes === 1 ? 'minute' : 'minutes'}` : undefined}
            media={<TopicTile course={c} size={56} />}
            on={selected === c.id}
            onPick={() => onPick(c)}
          />
        ))}
      </View>
    );
  }
  const hot = courses.filter(isHotCourse);
  const groups = [...new Set(courses.map((c) => c.category))].sort((a, b) => (ORDER.indexOf(a) + 99) % 99 - ((ORDER.indexOf(b) + 99) % 99));
  return (
    <View style={styles.stack}>
      {hot.length > 0 && (
        <View>
          <View style={styles.head}>
            <Art name="pace20" size={26} />
            <Txt size={20} weight="display" accessibilityRole="header">
              Hot right now
            </Txt>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railIn} decelerationRate="fast" snapToInterval={212}>
            {hot.map((c, i) => (
              <Animated.View key={c.id} entering={arrive(i)}>
                <PressFace
                  face={topicInk(c.category)}
                  lip={shade(topicInk(c.category))}
                  radius={22}
                  depth={5}
                  label={c.title}
                  feel="press"
                  onPress={() => {
                    onPick(c);
                  }}
                  style={styles.hot}
                >
                  <View style={[styles.hotArt, { backgroundColor: tint(topicInk(c.category), 82) }]}>
                    <Art name={courseArt(c)} size={96} />
                  </View>
                  <Txt size={17} weight="display" color={color.white} leading={1.15} numberOfLines={2} style={styles.hotName} maxFontSizeMultiplier={1.1}>
                    {names.get(c.id)}
                  </Txt>
                </PressFace>
              </Animated.View>
            ))}
          </ScrollView>
        </View>
      )}
      <View>
        <Txt size={20} weight="display" accessibilityRole="header" style={styles.head}>
          All topics
        </Txt>
        <View style={styles.grid}>
          {groups.map((g, i) => {
            const ink = topicInk(g);
            const n = courses.filter((c) => c.category === g).length;
            return (
              <Animated.View key={g} entering={arrive(i + 1)} style={styles.half}>
                <PressFace
                  face={tint(ink, 13)}
                  lip={tint(ink, 34)}
                  radius={22}
                  depth={5}
                  label={`${g}, ${n} courses`}
                  onPress={() => {
                    onCategory(g);
                  }}
                  style={styles.topic}
                >
                  <View style={styles.topicArt}>
                    <Art name={topicArt(g)} size={62} />
                  </View>
                  <Txt size={16.5} weight="heavy" leading={1.15} color={mix(ink, 62, color.ink)} maxFontSizeMultiplier={1.15}>
                    {g}
                  </Txt>
                  <Txt size={13} weight="bold" color={mix(ink, 62, color.ink)} style={styles.soft} maxFontSizeMultiplier={1.15}>
                    {n} {n === 1 ? 'course' : 'courses'}
                  </Txt>
                </PressFace>
              </Animated.View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 22 },
  list: { gap: 10 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  rail: { marginHorizontal: -20 },
  railIn: { gap: 12, paddingHorizontal: 20 },
  hot: { width: 200, height: 176, overflow: 'hidden' },
  hotArt: { height: 118, alignItems: 'center', justifyContent: 'center' },
  hotName: { flex: 1, paddingHorizontal: 14, paddingTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  half: { width: '48.4%' },
  bone: { width: '48.4%', height: 128, borderRadius: 22, backgroundColor: color.section },
  topic: { height: 128, padding: 14, justifyContent: 'flex-end', overflow: 'hidden' },
  topicArt: { position: 'absolute', right: 6, top: 6 },
  soft: { opacity: 0.75 },
  error: { alignItems: 'center', gap: 14, paddingTop: 24 },
});
