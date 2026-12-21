import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ExerciseResponse, WriteCodeExercise } from '@/lib/lesson/blocks';
import { CodeBlock } from '~/components/RichText';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { color } from '~/theme/tokens';
import { CodePad } from './CodePad';
import { LessonNetwork } from './LessonNetwork';

type CodeResponse = Extract<ExerciseResponse, { kind: 'writeCode' }>;

/** Wrong runs before the solution is offered. */
const RUNS_BEFORE_SOLUTION = 2;

export function CodeExercise({ ex, response, onChange, checked }: { ex: WriteCodeExercise; response: CodeResponse | null; onChange: (r: ExerciseResponse) => void; checked: boolean }) {
  const [showSolution, setShowSolution] = useState(false);
  const r: CodeResponse = response ?? { kind: 'writeCode', code: ex.starter, passedCode: null, failedRuns: 0, usedSolution: false };
  return (
    <View style={styles.stack}>
      <CodePad
        language={ex.language}
        code={r.code}
        onCode={(code) => onChange({ ...r, code })}
        checks={ex.checks}
        stdin={ex.stdin}
        database={ex.database}
        page={ex.page}
        storage={ex.storage}
        resetTo={ex.starter}
        locked={checked}
        onRan={({ code, passed }) => onChange({ ...r, code, passedCode: passed ? code : r.passedCode, failedRuns: r.failedRuns + (passed ? 0 : 1) })}
      />
      {!checked && r.passedCode !== r.code && r.failedRuns >= RUNS_BEFORE_SOLUTION && !showSolution && (
        <Pressable
          accessibilityRole="button"
          style={styles.link}
          onPress={() => {
            haptic.tap();
            setShowSolution(true);
            onChange({ ...r, usedSolution: true });
          }}
        >
          <Txt weight="heavy" size={15} color={color.brand}>
            Show me the solution
          </Txt>
        </Pressable>
      )}
      {!checked && <LessonNetwork language={ex.language} stuck={r.failedRuns > 0} passedCode={r.passedCode !== null && !r.usedSolution ? r.passedCode : null} />}
      {showSolution && !checked && (
        <View style={styles.solution}>
          <Txt weight="bold">Here&apos;s one way. Type it in yourself and run it: that&apos;s how it sticks.</Txt>
          <CodeBlock code={ex.solution} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 12 },
  solution: { gap: 12 },
  link: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
