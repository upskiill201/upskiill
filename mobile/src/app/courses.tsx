/** Your courses, and everything else you could be learning. */
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CatalogCourse } from '@/lib/onboarding/v3/catalog';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { topicInk, TopicTile } from '~/components/TopicTile';
import { Glyph } from '~/components/Glyph';
import { Learn } from '~/components/onboarding/Learn';
import { arrive } from '~/components/onboarding/Option';
import { PressFace } from '~/components/PressFace';
import { Sheet } from '~/components/Sheet';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { api } from '~/lib/api';
import { useRefreshHabits } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { HOME } from '~/lib/nav';
import { useCatalog } from '~/lib/onboarding';
import { useChosenCourse, useEnrollments } from '~/lib/queries';
import { play } from '~/lib/sounds';
import { color, shade } from '~/theme/tokens';

export default function Courses() {
  const insets = useSafeAreaInsets();
  /** A friend's card brought them here: that course opens first. */
  const { see } = useLocalSearchParams<{ see?: string }>();
  const enrollments = useEnrollments();
  const catalog = useCatalog();
  const { enrollment: now, choose } = useChosenCourse();
  const [category, setCategory] = useState<string | null>(null);
  const [picked, setSeen] = useState<CatalogCourse | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mine = enrollments.data;
  const others = useMemo(() => catalog.data?.filter((c) => !mine?.some((e) => e.courseId === c.id)), [catalog.data, mine]);
  const seen = picked === undefined ? (others?.find((c) => c.id === see) ?? null) : picked;

  const open = (courseId: string) => {
    choose(courseId);
    router.dismissTo(HOME);
  };
  const refreshHabits = useRefreshHabits();
  const start = async (c: CatalogCourse) => {
    setBusy(true);
    setError(null);
    try {
      await api(`/api/courses/${c.id}/enroll`, { method: 'POST' });
      await enrollments.mutate();
      setSeen(null);
      // A first course gives XP, which puts you on the league's board.
      void refreshHabits();
      haptic.success();
      play('course');
      open(c.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again in a moment.");
    }
    setBusy(false);
  };

  return (
    <View style={styles.page}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingTop: insets.top + (category ? 14 : 60) }]}>
        {!category && (
          <>
            <Txt size={34} weight="display" leading={1.1} accessibilityRole="header">
              Your courses
            </Txt>
            {!mine && enrollments.error !== undefined && (
              <>
                <TeySays act="oops" line="I couldn't load your courses." lineKey="error" />
                <Button label="Try again" onPress={() => void enrollments.mutate()} />
              </>
            )}
            {!mine && enrollments.error === undefined && <View style={styles.bone} accessibilityLabel="Loading your courses" />}
            {mine?.length === 0 && <TeySays act="point" line="Nothing here yet. I'm not judging. Pick something below." lineKey="none" />}
            {mine?.map((e, i) => {
              const on = e.courseId === now?.courseId;
              return (
                <Animated.View key={e.id} entering={arrive(i)}>
                  <PressFace
                    face={color.white}
                    lip={on ? color.brand : color.border}
                    border={on ? color.brand : color.border}
                    radius={24}
                    depth={5}
                    label={`${e.course.title}, ${Math.round(e.progress)}% done`}
                    state={{ selected: on }}
                    onPress={() => open(e.courseId)}
                    style={styles.mine}
                  >
                    <TopicTile course={e.course} size={92} />
                    <View style={styles.flex}>
                      {on && (
                        <Txt size={12} weight="heavy" caps color={color.brand} maxFontSizeMultiplier={1.15}>
                          Learning now
                        </Txt>
                      )}
                      <Txt size={18} weight="display" leading={1.18} numberOfLines={2} maxFontSizeMultiplier={1.15}>
                        {e.course.title}
                      </Txt>
                      <View style={styles.progress}>
                        <View style={styles.track}>
                          <View style={[styles.fill, { width: `${Math.max(4, Math.min(100, e.progress))}%`, backgroundColor: topicInk(e.course.category ?? '') }]} />
                        </View>
                        <Txt size={13} weight="heavy" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
                          {e.completedCount}/{e.course.totalLessons}
                        </Txt>
                      </View>
                    </View>
                  </PressFace>
                </Animated.View>
              );
            })}
            <PressFace
              face={color.indigo}
              lip={shade(color.indigo)}
              radius={24}
              depth={5}
              label="Code anything. Run your own programs, or solve a challenge."
              onPress={() => {
                router.push('/code');
              }}
              style={styles.code}
            >
              <View style={styles.codeArt}>
                <Art name="laptop" size={56} />
              </View>
              <View style={styles.flex}>
                <Txt size={21} weight="display" leading={1.15} color={color.white} maxFontSizeMultiplier={1.15}>
                  Code anything
                </Txt>
                <Txt size={15} weight="bold" leading={1.3} color={color.white} maxFontSizeMultiplier={1.15}>
                  Run your own programs, or solve a challenge
                </Txt>
              </View>
            </PressFace>
            <Txt size={27} weight="display" leading={1.15} accessibilityRole="header" style={styles.more}>
              Learn something new
            </Txt>
          </>
        )}
        {category && (
          <View style={styles.head}>
            <PressFace face={color.white} lip={color.border} border={color.border} radius={16} depth={3} label="All topics" onPress={() => setCategory(null)} style={styles.back}>
              <Glyph name="back" size={22} strokeWidth={3.2} color={color.ink} />
            </PressFace>
            <Txt size={28} weight="display" leading={1.12} style={styles.flex} accessibilityRole="header">
              {category}
            </Txt>
          </View>
        )}
        <Learn
          courses={others}
          failed={catalog.error !== undefined}
          onRetry={() => void catalog.mutate()}
          category={category}
          onCategory={setCategory}
          onPick={(c) => {
            setError(null);
            setSeen(c);
          }}
        />
      </ScrollView>

      {!category && <BackButton />}
      <Sheet open={seen !== null} onClose={() => setSeen(null)} label="Course">
        {seen && (
          <View style={styles.sheet}>
            <View style={styles.hero}>
              <TopicTile course={seen} size={128} />
            </View>
            <Txt size={28} weight="display" center leading={1.12}>
              {seen.title}
            </Txt>
            <View style={styles.first}>
              <Art name="clock" size={26} />
              <Txt size={15.5} weight="heavy" color={color.brandDeep} style={styles.flex}>
                First lesson: {seen.firstLesson.title}. {seen.firstLesson.durationMinutes} {seen.firstLesson.durationMinutes === 1 ? 'minute' : 'minutes'}.
              </Txt>
            </View>
            {seen.outcomes?.slice(0, 3).map((o) => (
              <View key={o} style={styles.outcome}>
                <Glyph name="check" size={20} strokeWidth={4} color={color.correct} />
                <Txt size={15.5} style={styles.flex}>
                  {o}
                </Txt>
              </View>
            ))}
            {error && (
              <Txt weight="bold" size={15} color={color.wrongInk} accessibilityLiveRegion="polite">
                {error}
              </Txt>
            )}
            <Button label="Let's go" tone={topicInk(seen.category)} busy={busy} onPress={() => void start(seen)} />
          </View>
        )}
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  content: { gap: 14, paddingHorizontal: 20, paddingBottom: 36 },
  bone: { height: 120, borderRadius: 24, backgroundColor: color.section },
  mine: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 10 },
  code: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, paddingRight: 18 },
  codeArt: { width: 78, height: 78, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  progress: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8, paddingRight: 6 },
  track: { flex: 1, height: 12, borderRadius: 6, backgroundColor: color.border, overflow: 'hidden' },
  fill: { height: 12, borderRadius: 6 },
  more: { marginTop: 16 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 4 },
  back: { width: 48, height: 46, alignItems: 'center', justifyContent: 'center' },
  sheet: { gap: 12 },
  hero: { alignItems: 'center' },
  first: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 16, backgroundColor: color.selectBg, padding: 12 },
  outcome: { flexDirection: 'row', gap: 10 },
});
