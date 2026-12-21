/** One challenge: the task, the pad, and a small party when it's solved. */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ExerciseResponse, WriteCodeExercise } from '@/lib/lesson/blocks';
import { BackButton, TopStrip } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { CodeExercise } from '~/components/code/CodeExercise';
import { Confetti } from '~/components/Confetti';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { CHALLENGES } from '~/lib/code/examples';
import { markSolved } from '~/lib/code/solved';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

export default function ChallengePage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Moving on to the next one starts it clean.
  return <Challenge key={id} id={id} />;
}

function Challenge({ id }: { id: string }) {
  const insets = useSafeAreaInsets();
  const at = Math.max(0, CHALLENGES.findIndex((c) => c.id === id));
  const c = CHALLENGES[at];
  const next = CHALLENGES[at + 1];
  const [response, setResponse] = useState<Extract<ExerciseResponse, { kind: 'writeCode' }> | null>(null);
  const [hint, setHint] = useState(false);
  const [won, setWon] = useState(false);
  const ex: WriteCodeExercise = { id: c.id, kind: 'writeCode', language: 'python', prompt: c.task, starter: c.starter, solution: c.solution, checks: c.checks, stdin: c.stdin };

  const change = (r: ExerciseResponse) => {
    if (r.kind !== 'writeCode') return;
    setResponse(r);
    if (won || r.passedCode === null || r.passedCode !== r.code) return;
    markSolved(c.id);
    setWon(true);
    haptic.success();
    play('rankUp');
  };

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 68, paddingBottom: insets.bottom + 32 }]}>
        <View style={styles.words}>
          <Txt size={30} weight="display" leading={1.1} accessibilityRole="header">
            {c.title}
          </Txt>
          <Txt size={17.5} weight="bold" leading={1.4}>
            {c.task}
          </Txt>
        </View>
        {won && (
          <Animated.View entering={FadeInDown.springify().damping(14)} style={styles.won}>
            <TeySays pose="cheering" lineKey="won" line={next ? 'You did it! Ready for the next one?' : "That's every challenge. Look at you!"} />
            <Button
              tone={color.correct}
              label={next ? 'Next challenge' : 'Back to the list'}
              onPress={() => {
                play('next');
                if (next) router.replace({ pathname: '/code/[id]', params: { id: next.id } });
                else router.back();
              }}
            />
          </Animated.View>
        )}
        <CodeExercise ex={ex} response={response} onChange={change} checked={false} />
        {hint ? (
          <TeySays pose="pointing" lineKey="hint" line={c.hint} />
        ) : (
          !won && (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                haptic.tap();
                play('hint');
                setHint(true);
              }}
              style={styles.hint}
            >
              <Txt size={16} weight="heavy" color={color.brand}>
                Give me a hint
              </Txt>
            </Pressable>
          )
        )}
      </ScrollView>
      <TopStrip />
      <BackButton />
      {won && <Confetti />}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 16, gap: 16 },
  words: { gap: 6, paddingHorizontal: 4 },
  won: { gap: 12 },
  hint: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
