/** What a run printed, what it got wrong, and which checks it passed. */
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import type { CheckResult } from '@/lib/code/checks';
import type { JsLog } from '@/lib/code/jsRunner';
import { formatValue } from '@/lib/code/sqlChecks';
import type { SqlResult } from '@/lib/code/sqlRunner';
import type { CodeCheck, RunLanguage } from '@/lib/lesson/blocks';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { problemsOf, type Problem } from '~/lib/code/explain';
import type { RunReport } from '~/lib/code/protocol';
import { lively } from '~/theme/motion';
import { color, tint } from '~/theme/tokens';

const PRINT: Partial<Record<RunLanguage, string>> = { python: 'print()', c: 'printf()', javascript: 'console.log()', typescript: 'console.log()' };
const LOG: Record<string, string> = { warn: color.gold, error: tint(color.wrong, 70), alert: tint(color.brand, 50), note: color.textMuted };

export function Outcome({ language, report, logs }: { language: RunLanguage; report: RunReport; logs?: JsLog[] }) {
  const problems = problemsOf(language, report);
  const said = report.error && language === 'javascript' ? `Uncaught ${report.error.type}` : null;
  // The box below explains the error, so the console doesn't say it twice.
  const lines = (logs ?? report.logs)?.filter((l) => !(said && l.level === 'error' && l.text.startsWith(said)));
  const out = (report.stdout ?? '').replace(/\n+$/, '');
  const silent = problems.length === 0 && (lines ? lines.length === 0 : out === '') && !report.results?.length;
  return (
    <View style={styles.stack} accessibilityLiveRegion="polite">
      {lines ? (
        lines.length > 0 && (
          <Screen>
            {lines.map((l, i) => (
              <Txt key={i} weight="mono" size={14} color={LOG[l.level] ?? color.white} selectable>
                {l.text}
              </Txt>
            ))}
          </Screen>
        )
      ) : (
        <>
          {out !== '' && language !== 'sql' && (
            <Screen>
              <Txt weight="mono" size={14} color={color.white} selectable>
                {out}
              </Txt>
            </Screen>
          )}
          {report.truncated && <Quiet>That&apos;s a lot of output, so I cut the rest.</Quiet>}
        </>
      )}
      {report.results?.map((r, i) =>
        r.kind === 'done' ? (
          <Screen key={i}>
            <Txt weight="mono" size={14} color={color.white}>
              {r.message}
            </Txt>
          </Screen>
        ) : (
          <Rows key={i} result={r} />
        ),
      )}
      {problems.map((p, i) => (
        <ProblemBox key={i} problem={p} />
      ))}
      {silent && !logs && <Quiet>{PRINT[language] ? `It ran, and printed nothing. ${PRINT[language]} shows something here.` : 'It ran, and there is nothing to show.'}</Quiet>}
      {!report.error && !!report.exitCode && <Quiet>The program ended with code {report.exitCode}. 0 means all went well.</Quiet>}
    </View>
  );
}

const Quiet = ({ children }: { children: React.ReactNode }) => (
  <Txt size={15} weight="bold" color={color.textSecondary}>
    {children}
  </Txt>
);

const Screen = ({ children }: { children: React.ReactNode }) => (
  <ScrollView horizontal style={styles.output} contentContainerStyle={styles.outputIn} showsHorizontalScrollIndicator={false}>
    <View>{children}</View>
  </ScrollView>
);

export function ProblemBox({ problem }: { problem: Problem }) {
  return (
    <View style={styles.problem} accessible>
      <Txt size={17} weight="display" leading={1.2} color={color.wrongInk}>
        {problem.title}
        {problem.line ? `, line ${problem.line}` : ''}
      </Txt>
      <Txt weight="bold" leading={1.4}>
        {problem.plain}
      </Txt>
      {problem.raw && (
        <Txt weight="mono" size={12.5} color={color.wrongInk} selectable>
          {problem.raw}
        </Txt>
      )}
    </View>
  );
}

const SHOULD: Partial<Record<RunLanguage, string>> = { html: 'Your page should', 'react-native': 'Your app should' };

/** What the code has to do, ticked off by the last run. */
export function Checklist({ language, checks, results }: { language: RunLanguage; checks: CodeCheck[]; results: CheckResult[] | null }) {
  return (
    <View style={styles.checks}>
      <Txt size={17} weight="display" leading={1.2}>
        {SHOULD[language] ?? 'Your code should'}
      </Txt>
      {checks.map((c, i) => {
        const r = results?.[i];
        return (
          <View key={i} style={styles.check} accessible accessibilityLabel={`${c.message}${r ? (r.passed ? ', done' : ', not yet') : ''}`}>
            <View style={[styles.dot, r && { backgroundColor: r.passed ? color.correct : color.wrong, borderColor: r.passed ? color.correct : color.wrong }]}>
              {r && (
                <Animated.View key={String(r.passed)} entering={lively(ZoomIn.delay(i * 90))}>
                  <Glyph name={r.passed ? 'check' : 'close'} size={14} strokeWidth={4.4} color={color.white} />
                </Animated.View>
              )}
            </View>
            <Txt size={15.5} weight="bold" leading={1.35} style={styles.flex}>
              {c.message}
            </Txt>
          </View>
        );
      })}
    </View>
  );
}

const SHOWN_ROWS = 30;

function Rows({ result }: { result: Extract<SqlResult, { kind: 'rows' }> }) {
  return (
    <View style={styles.rowsWrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.cols}>
          {result.columns.map((name, c) => (
            <View key={c}>
              <View style={[styles.cell, styles.cellHead]}>
                <Txt size={14} weight="heavy">
                  {name}
                </Txt>
              </View>
              {result.rows.slice(0, SHOWN_ROWS).map((row, r) => (
                <View key={r} style={[styles.cell, r % 2 === 1 && styles.cellTint]}>
                  <Txt size={14} color={row[c] === null ? color.textMuted : color.ink} numberOfLines={1}>
                    {formatValue(row[c])}
                  </Txt>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
      <Txt size={13} color={color.textSecondary} style={styles.rowCount}>
        {result.rowCount} {result.rowCount === 1 ? 'row' : 'rows'}
        {result.rowCount > SHOWN_ROWS ? `, first ${SHOWN_ROWS} shown` : ''}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 12 },
  flex: { flex: 1 },
  output: { flexGrow: 0, borderRadius: 18, backgroundColor: color.ink },
  outputIn: { padding: 16 },
  problem: { gap: 6, borderRadius: 18, backgroundColor: color.wrongBg, padding: 16 },
  checks: { gap: 10, borderRadius: 20, backgroundColor: color.section, padding: 16 },
  check: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2.5, borderColor: color.borderStrong, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  rowsWrap: { borderWidth: 2, borderColor: color.border, borderRadius: 18, overflow: 'hidden' },
  cols: { flexDirection: 'row' },
  cell: { height: 38, justifyContent: 'center', paddingHorizontal: 12 },
  cellHead: { backgroundColor: color.band },
  cellTint: { backgroundColor: color.section },
  rowCount: { paddingHorizontal: 12, paddingVertical: 8 },
});
