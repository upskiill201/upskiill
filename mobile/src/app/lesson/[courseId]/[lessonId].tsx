import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSWRConfig } from 'swr';
import { levelProgress } from '@/lib/level';
import { Button } from '~/components/Button';
import { courseArt } from '~/components/TopicTile';
import { After } from '~/components/lesson/After';
import { Company } from '~/components/lesson/Company';
import { LessonPlayer } from '~/components/lesson/LessonPlayer';
import { Milestone } from '~/components/lesson/Milestone';
import { Onward } from '~/components/lesson/Onward';
import { TeySays } from '~/components/Tey';
import { climbOf, movedQuests, type Snapshot } from '~/lib/afterLesson';
import { api, ApiError, tz } from '~/lib/api';
import { useBack } from '~/lib/back';
import { awardKeys, isAward, useNewAwards, type NewAward } from '~/lib/awards';
import { useCreditLeague, useLeague, useQuests, useRefreshHabits } from '~/lib/habits';
import { countLesson, nextOpenLesson } from '~/lib/onward';
import { PRO_STATUS } from '~/lib/pro';
import { keys, useEnrollments, useLesson, usePath, usePrefetchLesson, useStats } from '~/lib/queries';
import { countCard, milestoneOf, type Milestone as Reached } from '~/lib/share';
import type { CommunityUnlock } from '~/shared/community-types';
import type { LearningPath, LessonResult } from '~/shared/course-types';
import { color } from '~/theme/tokens';

const REFUSED: Record<string, string> = {
  LOCKED_LESSON: "Your plan doesn't cover this lesson right now.",
  DAILY_LIMIT: "Your plan doesn't cover this lesson right now.",
  OUT_OF_HEARTS: 'You need a heart to start a lesson. They come back by themselves.',
};

export default function Lesson() {
  const { courseId, lessonId } = useLocalSearchParams<{ courseId: string; lessonId: string }>();
  // Going straight into the next lesson starts everything afresh.
  return <OneLesson key={lessonId} courseId={courseId} lessonId={lessonId} />;
}

function OneLesson({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const insets = useSafeAreaInsets();
  const { cache, mutate } = useSWRConfig();
  const lesson = useLesson(courseId, lessonId);
  const { data: path } = usePath(courseId);
  const { data: enrollments } = useEnrollments();
  const { data: stats } = useStats();
  const [refused, setRefused] = useState<string | null>(null);

  // Fixed on arrival: finishing the lesson mustn't turn it into a review.
  const [isReview] = useState(() => (cache.get(keys.path(courseId))?.data as LearningPath | undefined)?.completedLessons.includes(lessonId) ?? false);
  const [firstEver] = useState(() => enrollments !== undefined && enrollments.every((e) => e.completedCount === 0));

  // The lesson opens at once; if the server says no, this screen takes over.
  // It checks again when the lesson is finished, so nothing can be skipped.
  useEffect(() => {
    let live = true;
    api(`${keys.lesson(courseId, lessonId)}/start`, { method: 'POST', body: { timezoneOffset: tz() } }).catch((err: unknown) => {
      if (!live || !(err instanceof ApiError) || err.status !== 403) return;
      setRefused(REFUSED[String(err.body?.reason)] ?? err.message);
      // Pro may have just ended: ask, and the Pro screen takes over if so.
      void mutate(PRO_STATUS);
    });
    return () => {
      live = false;
    };
  }, [courseId, lessonId, mutate]);

  // How things stood before the lesson, and what it changed. Asked for as soon
  // as the result is in, so it's here by the time the score has been seen.
  const quests = useQuests();
  const league = useLeague();
  const unseen = useNewAwards();
  const refresh = useRefreshHabits();
  const creditLeague = useCreditLeague();
  const [before, setBefore] = useState<Snapshot | null>(null);
  const [after, setAfter] = useState<Snapshot | null>(null);
  const [awards, setAwards] = useState<NewAward[]>([]);
  const [level, setLevel] = useState<{ xp: number; gained: number } | null>(null);
  const [room, setRoom] = useState<CommunityUnlock | null>(null);
  const [today, setToday] = useState(0);
  const [onward, setOnward] = useState(false);
  const [reached, setReached] = useState<Reached | null>(null);
  const next = path && !isReview ? nextOpenLesson(path, lessonId) : null;
  const nextId = next?.id;
  const prefetch = usePrefetchLesson();
  // On the phone before it's offered, so it opens at once.
  useEffect(() => {
    if (nextId) prefetch(courseId, nextId);
  }, [courseId, nextId, prefetch]);
  const wrapUp = () => (today > 0 && next ? setOnward(true) : router.back());
  const onSaved = (result: LessonResult) => {
    if (result.isNewCompletion !== false) setToday(countLesson());
    setRoom(result.communityUnlock ?? null);
    const [xp, gained] = [result.newXp ?? 0, result.xpEarned ?? 0];
    setLevel(gained > 0 && levelProgress(xp).level > levelProgress(xp - gained).level ? { xp, gained } : null);
    setBefore({ quests: quests.data?.missions, board: league.data });
    creditLeague(result.xpEarned ?? 0);
    // The server counts quests just after it answers.
    setTimeout(() => {
      void refresh({ league: !result.xpEarned });
      void mutate(awardKeys.unseen);
      void mutate(awardKeys.all);
    }, 500);
  };
  const onFinished = () => {
    // The chapter or the course comes first; everything smaller follows it.
    const big = before && !isReview ? milestoneOf(path, lessonId) : null;
    if (big) setReached(big);
    else moveOn();
  };
  const moveOn = () => {
    setReached(null);
    const now: Snapshot = {
      quests: quests.data?.missions,
      board: league.data,
    };
    const won = (unseen.data?.unseen ?? []).filter((n) => isAward(n.badgeId));
    // Nothing moved, or the answer isn't here yet: straight back to the map.
    if (before && (movedQuests(before, now).length > 0 || climbOf(before, now) || won.length > 0 || level || room)) {
      setAwards(won);
      setAfter(now);
    } else wrapUp();
  };

  // After the lesson each screen has its own button on; only the last one is a way home.
  useBack(() => {
    if (onward) router.back();
  }, reached !== null || onward || after !== null);

  if (reached && path) return <Milestone what={reached} courseId={courseId} art={courseArt(path.course)} onDone={moveOn} />;
  if (onward && next)
    return <Onward title={next.title} tone={next.tone} today={today} onGo={() => router.replace({ pathname: '/lesson/[courseId]/[lessonId]', params: { courseId, lessonId: next.id } })} onHome={() => router.back()} />;
  if (before && after) return <After before={before} after={after} awards={awards} level={level} room={room} onDone={wrapUp} />;

  const error: unknown = lesson.error;
  const blocked = refused ?? (error instanceof ApiError && error.status === 403 ? (REFUSED[String(error.body?.reason)] ?? error.message) : null);

  if (lesson.data && !blocked) {
    return (
      <>
        <LessonPlayer
          courseId={courseId}
          lesson={lesson.data}
          isReview={isReview}
          firstEver={firstEver}
          forgivingHearts={path?.original?.forgivingHearts ?? false}
          stats={stats}
          opening={!isReview && path?.sections[0]?.lessons[0]?.id === lessonId}
          onSaved={onSaved}
          onFinished={onFinished}
          share={before && !isReview && !milestoneOf(path, lessonId) ? countCard(path, lessonId) : null}
        />
        <Company lessonId={before ? null : lessonId} />
      </>
    );
  }

  const loading = !blocked && !error;
  return (
    <View style={[styles.page, loading && styles.flooded, { paddingTop: insets.top, paddingBottom: insets.bottom + 12 }]}>
      <View style={styles.middle}>
        {blocked ? (
          <TeySays act="point" line={blocked} lineKey="blocked" />
        ) : error ? (
          <TeySays act="oops" line={error instanceof Error ? error.message : "I couldn't open this lesson."} lineKey="error" />
        ) : (
          <ActivityIndicator size="large" color={color.white} accessibilityLabel="Loading the lesson" />
        )}
      </View>
      {error !== undefined && !blocked && <Button label="Try again" busy={lesson.isValidating} onPress={() => void lesson.mutate()} />}
      <Button kind="quiet" label="Back to my path" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, gap: 10, paddingHorizontal: 24, backgroundColor: color.white },
  /** The colour that flooded in from Start stays until the lesson is here. */
  flooded: { backgroundColor: color.brand },
  middle: { flex: 1, justifyContent: 'center' },
});
