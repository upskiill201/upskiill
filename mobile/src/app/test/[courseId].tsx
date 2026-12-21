/** The test that opens a later chapter (`section`), or finds where to start a course. */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { LoadFailed } from '~/components/LoadFailed';
import { TeySays } from '~/components/Tey';
import { TestRun } from '~/components/test/TestRun';
import { ApiError } from '~/lib/api';
import { useChosenCourse, usePath } from '~/lib/queries';
import { chaptersOf, useSubmitTest, useTest } from '~/lib/testOut';
import { HOME } from '~/lib/nav';
import { color } from '~/theme/tokens';

export default function TestPage() {
  const insets = useSafeAreaInsets();
  const { courseId, section } = useLocalSearchParams<{ courseId: string; section?: string }>();
  const { test, error, isValidating, mutate } = useTest(courseId, section);
  const { data: path } = usePath(courseId);
  const { choose } = useChosenCourse();
  const submit = useSubmitTest(courseId);
  const [first, setFirst] = useState<string | null>(null);
  const home = () => router.dismissTo(HOME);

  if (test && chaptersOf(test).length > 0)
    return (
      <TestRun
        test={test}
        course={path?.course.title ?? 'this course'}
        onExit={home}
        onRecord={async (o) => {
          const opened = await submit(test.mode, o);
          // Starting at the beginning is the first lesson there is.
          setFirst(opened ?? (o.passed && !o.targetSectionId ? (path?.sections.find((s) => s.lessons.length > 0)?.lessons[0].id ?? null) : null));
        }}
        onContinue={() => {
          choose(courseId);
          if (first) router.replace({ pathname: '/lesson/[courseId]/[lessonId]', params: { courseId, lessonId: first } });
          else home();
        }}
      />
    );

  // 409: the chapter is already open, or there aren't enough questions for a test.
  const none = test !== null || (error instanceof ApiError && [400, 404, 409].includes(error.status));
  return (
    <View style={[styles.page, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 12 }]}>
      {none ? (
        <View style={styles.gap}>
          <TeySays pose="pointing" lineKey="none" line={error instanceof ApiError && error.status === 409 ? error.message : "There's no test for this one yet. Let's take it lesson by lesson."} />
          <Button label="Back to my path" onPress={home} />
        </View>
      ) : error ? (
        <LoadFailed line="I couldn't load the test. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
      ) : (
        <ActivityIndicator size="large" color={color.brand} accessibilityLabel="Getting your test ready" />
      )}
      <BackButton close onPress={home} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', paddingHorizontal: 24, backgroundColor: color.white },
  gap: { gap: 16 },
});
