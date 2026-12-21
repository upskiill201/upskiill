/**
 * The network, inside a code exercise, as on the website (LessonNetworkActions):
 *   - stuck (a run that failed): "Ask someone who passed this" opens a question
 *     linked to this lesson; the server sends it to a few people who just passed it
 *   - passed on your own: "Share with my buddies" puts the code on their feed
 * Only in a real lesson (never the sign-up taste or a replay), and only for
 * Python and SQL, the code the network can show.
 */
import { router } from 'expo-router';
import { createContext, useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pill } from '~/components/Pill';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { shareWork } from '~/lib/network';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

export interface LessonPlaceValue {
  courseId: string;
  lessonId: string;
  lessonTitle: string;
  /** A real lesson, signed in: not the sign-up taste, not a replay. */
  shareable: boolean;
}
export const LessonPlace = createContext<LessonPlaceValue | null>(null);

export function LessonNetwork({ language, stuck, passedCode }: { language: string; /** A run failed. */ stuck: boolean; /** Code that passed every check without the solution shown. */ passedCode: string | null }) {
  const place = useContext(LessonPlace);
  const [shared, setShared] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  if (!place?.shareable || (language !== 'python' && language !== 'sql')) return null;
  const canShare = passedCode !== null && passedCode !== shared;
  const done = shared !== null && !canShare;
  if (!(stuck && passedCode === null) && !canShare && !done) return null;

  const share = async () => {
    if (passedCode === null) return;
    setState('busy');
    try {
      await shareWork(place.lessonId, language, passedCode);
      setShared(passedCode);
      setState('idle');
      haptic.success();
      play('sent');
    } catch {
      setState('failed');
      play('error');
    }
  };

  return (
    <View style={styles.row}>
      {stuck && passedCode === null && (
        <Pill
          quiet
          icon="bubble"
          label="Ask someone who passed this"
          onPress={() => router.push({ pathname: '/compose', params: { courseId: place.courseId, lessonId: place.lessonId, lessonTitle: place.lessonTitle, type: 'QUESTION' } })}
        />
      )}
      {(canShare || done) &&
        (done ? (
          <Txt size={15} weight="heavy" color={color.correctInk} accessibilityLiveRegion="polite">
            Shared with your buddies
          </Txt>
        ) : (
          <Pill quiet icon="share" label={state === 'failed' ? 'Try sharing again' : 'Share with my buddies'} busy={state === 'busy'} onPress={() => void share()} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10, minHeight: 44 },
});
