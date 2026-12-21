/** The code pad every course shares: the editor, Run, what came out of it, and the learner's page or app alive below. */
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { straightenQuotes, usesInput } from '@/lib/code/checks';
import { usesCInput } from '@/lib/code/cChecks';
import type { JsLog } from '@/lib/code/jsRunner';
import { packagesFor } from '@/lib/code/pythonRunner';
import { explainRnError } from '@/lib/code/rnRunner';
import type { CodeCheck, RunLanguage } from '@/lib/lesson/blocks';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Glyph } from '~/components/Glyph';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import { problemsOf, type Problem } from '~/lib/code/explain';
import type { EngineEvent, RunReport } from '~/lib/code/protocol';
import { run as runJob, transpile, useEngineStatus, warm } from '~/lib/code/runner';
import { NAME } from '~/lib/code/typing';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { storage as device } from '~/lib/storage';
import { color } from '~/theme/tokens';
import { Editor } from './Editor';
import { LiveStage, type StageHandle } from './LiveStage';
import { Checklist, Outcome, ProblemBox } from './Outcome';

const ML_ALLOWED = 'ml-tools:allowed';
const DESKTOP = 1024;
const NO_CHECKS: CodeCheck[] = [];
const CHECK_LABEL: Partial<Record<RunLanguage, string>> = { html: 'Check my page', 'react-native': 'Check my app' };
const STUCK: RunReport = { error: null, timedOut: true, checks: [], allPassed: false };

export interface CodePadProps {
  language: RunLanguage;
  code: string;
  onCode: (code: string) => void;
  resetTo?: string;
  checks?: CodeCheck[];
  stdin?: string[];
  database?: string;
  /** JavaScript: the practice page it runs on. */
  page?: string;
  /** JavaScript: what the page has saved before the first run. */
  storage?: Record<string, string>;
  minLines?: number;
  locked?: boolean;
  onRan?: (r: { code: string; passed: boolean; failed: boolean }) => void;
  /** The engine couldn't load, so nothing ran. */
  onUnavailable?: () => void;
}

export function CodePad({ language, code, onCode, resetTo, checks = NO_CHECKS, stdin, database, page, storage, minLines, locked, onRan, onUnavailable }: CodePadProps) {
  const status = useEngineStatus(language);
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState<RunReport | null>(null);
  const [offline, setOffline] = useState(false);
  const [askTools, setAskTools] = useState(false);
  const [typedIn, setTypedIn] = useState('');
  const [logs, setLogs] = useState<JsLog[]>([]);
  const [saved, setSaved] = useState<Record<string, string>>(storage ?? {});
  const stage = useRef<StageHandle>(null);

  // Once, for the code first on screen.
  const start = useEffectEvent(() => warm(language, code));
  useEffect(() => start(), [language]);

  const graded = checks.length > 0;
  const alive = language === 'html' || language === 'react-native';
  const onPage = language === 'javascript' && page !== undefined;
  const asks = !stdin && (language === 'python' ? usesInput(code) : language === 'c' && usesCInput(code));
  const lines = stdin ?? (asks ? typedIn.split('\n') : undefined);

  const runOnPage = async (clean: string): Promise<RunReport> => {
    setLogs([]);
    const shown = (await stage.current?.show<RunReport>({ op: 'showJs', code: clean, page: page!, storage: saved, stdin })) ?? STUCK;
    if (shown.storage) setSaved(shown.storage);
    if (!graded || shown.timedOut) return shown;
    // Graded on a hidden page from the lesson's own start, so tapping around never counts.
    const r = await runJob({ language, code: clean, checks, stdin, page, storage });
    return { ...r, error: shown.error ?? r.error };
  };

  const run = async (toolsOk = device.get(ML_ALLOWED) === '1') => {
    if (running) return;
    Keyboard.dismiss();
    // scikit-learn is about 70 MB, so it never downloads without a yes.
    if (language === 'python' && !toolsOk && packagesFor(code).includes('scikit-learn')) {
      setAskTools(true);
      return;
    }
    haptic.press();
    setRunning(true);
    setOffline(false);
    const clean = straightenQuotes(code);
    try {
      const r = onPage ? await runOnPage(clean) : await runJob({ language, code: clean, checks, stdin: lines, database, storage: language === 'javascript' ? saved : undefined });
      if (language === 'javascript' && !onPage && r.storage) setSaved(r.storage);
      const failed = problemsOf(language, r).length > 0;
      const passed = graded ? r.allPassed : !failed;
      setReport(r);
      if (passed) {
        haptic.success();
        play(graded ? 'match' : 'toggleOn');
      } else {
        haptic.warning();
        play('error');
      }
      onRan?.({ code, passed, failed });
    } catch {
      haptic.error();
      play('error');
      setReport(null);
      setOffline(true);
      onUnavailable?.();
    } finally {
      setRunning(false);
    }
  };

  return (
    <View style={styles.stack}>
      <Editor language={language} code={code} onCode={onCode} locked={locked || running} minLines={minLines} errorLine={report && problemsOf(language, report).find((p) => p.line)?.line} resetTo={resetTo} />

      {stdin && stdin.length > 0 && (
        <Txt size={14.5} weight="bold" color={color.textSecondary}>
          Typed in when it asks: {stdin.join(', ')}
        </Txt>
      )}
      {asks && !locked && <Field label="Answers for your program, one on each line" value={typedIn} onChangeText={setTypedIn} multiline style={styles.answers} />}

      {alive && <Alive language={language} code={code} graded={graded} onShown={(failed) => onRan?.({ code, passed: !failed, failed })} onUnavailable={onUnavailable} />}
      {graded && <Checklist language={language} checks={checks} results={report?.checks ?? null} />}

      {askTools && (
        <View style={styles.tools}>
          <Art name="chip" size={56} />
          <Txt size={19} weight="display" center leading={1.2}>
            Get the machine learning tools
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            They&apos;re what real data scientists use. It&apos;s about 70 MB, once. Wi-Fi is best.
          </Txt>
          <View style={styles.wide}>
            <Button
              label="Get them and run"
              onPress={() => {
                device.set(ML_ALLOWED, '1');
                setAskTools(false);
                void run(true);
              }}
            />
          </View>
        </View>
      )}

      {!locked && !askTools && (!alive || graded) && (
        <PressFace face={color.correct} lip={color.correctDark} radius={18} label={CHECK_LABEL[language] ?? 'Run'} disabled={running || !code.trim()} state={{ busy: running }} onPress={() => void run()} style={styles.run}>
          {running ? <ActivityIndicator color={color.white} /> : <Glyph name={alive ? 'check' : 'play'} size={22} strokeWidth={3.6} color={color.white} />}
          <Txt weight="heavy" caps color={color.white}>
            {running ? (status === 'loading' ? `Getting ${NAME[language]}` : alive ? 'Checking' : 'Running') : (CHECK_LABEL[language] ?? 'Run')}
          </Txt>
        </PressFace>
      )}
      {offline && <ProblemBox problem={{ title: `I couldn't load ${NAME[language]}`, plain: 'It needs the internet the first time. Check your connection and run it again.', raw: null, line: null }} />}

      {onPage && (
        <LiveStage
          kind="page"
          ref={stage}
          height={340}
          title="Your page"
          hint={report ? 'Tap it, type in it' : 'Run brings it to life'}
          onOpen={() => void stage.current?.show({ op: 'showJs', code: '', page, storage: saved }).catch(() => undefined)}
          onEvent={(e) => {
            if (e.type === 'log') setLogs((l) => [...l, e.log]);
            else if (e.type === 'storage') setSaved(e.storage);
          }}
        />
      )}
      {report && (!alive || report.timedOut) && <Outcome language={language} report={report} logs={onPage ? logs : undefined} />}
      {language === 'javascript' && (code.includes('localStorage') || Object.keys(saved).length > 0) && <Saved data={saved} onClear={() => setSaved({})} />}
    </View>
  );
}

/** A web page or a phone app that follows the code as it's typed. */
function Alive({ language, code, graded, onShown, onUnavailable }: { language: RunLanguage; code: string; graded: boolean; onShown: (failed: boolean) => void; onUnavailable?: () => void }) {
  const stage = useRef<StageHandle>(null);
  const [opened, setOpened] = useState(0);
  const [wide, setWide] = useState(false);
  const [busy, setBusy] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const phone = language === 'react-native';

  const show = useCallback(async (): Promise<Problem | null> => {
    if (!phone) {
      await stage.current?.show({ op: 'showPage', code, width: wide ? DESKTOP : 0 });
      return null;
    }
    const made = await transpile(straightenQuotes(code));
    if (!made.js) return { title: 'Syntax error', plain: made.error?.message ?? "I couldn't read this code.", raw: null, line: made.error?.line ?? null };
    const shown = await stage.current?.show<{ error: { message: string } | null }>({ op: 'showPhone', js: made.js });
    if (shown?.error) return { title: 'Error', plain: explainRnError(shown.error.message), raw: null, line: null };
    return null;
  }, [phone, code, wide]);

  // Seeing it counts as running it, unless there are checks to pass.
  const seen = useEffectEvent((p: Problem | null) => {
    if (!graded) onShown(p !== null);
  });
  const lost = useEffectEvent(() => onUnavailable?.());
  useEffect(() => {
    if (opened === 0) return;
    let old = false;
    const timer = setTimeout(
      () =>
        void show().then(
          (p) => {
            if (old) return;
            setProblem(p);
            setBusy(false);
            setLink(null);
            seen(p);
          },
          () => {
            if (old) return;
            setProblem({ title: "I couldn't load the phone", plain: 'It needs the internet the first time. Check your connection, then tap Restart.', raw: null, line: null });
            setBusy(false);
            lost();
          },
        ),
      phone ? 500 : 250,
    );
    return () => {
      old = true;
      clearTimeout(timer);
    };
  }, [opened, show, phone]);

  const hear = (e: EngineEvent) => {
    if (e.type === 'link') setLink(e.href);
    // A tap that breaks the app, after it opened well.
    else if (e.type === 'screenError') setProblem({ title: 'Error', plain: explainRnError(e.message), raw: null, line: null });
  };

  return (
    <>
      <LiveStage
        kind={phone ? 'phone' : 'page'}
        ref={stage}
        height={phone ? 518 : 320}
        title={phone ? 'Your app' : 'Your page'}
        busy={busy}
        action={phone ? { label: 'Restart', onPress: () => setOpened((n) => n + 1) } : { label: wide ? 'See it on a phone' : 'See it on a computer', onPress: () => setWide(!wide) }}
        onOpen={() => setOpened((n) => n + 1)}
        onEvent={hear}
      >
        {problem && (
          <View style={styles.red} accessibilityLiveRegion="polite">
            <Txt size={20} weight="display" leading={1.2} color={color.white}>
              {problem.title}
              {problem.line ? `, line ${problem.line}` : ''}
            </Txt>
            <Txt size={15} weight="bold" color={color.white}>
              {problem.plain}
            </Txt>
            <Txt size={14} weight="bold" color={color.onColorSoft}>
              Fix the code and your app comes back by itself.
            </Txt>
          </View>
        )}
      </LiveStage>
      {link !== null && (
        <Txt size={14.5} weight="bold" color={color.textSecondary} accessibilityLiveRegion="polite">
          {link ? `That link goes to ${link}. It works once your site is live.` : "That link has an empty href, so it doesn't go anywhere yet."}
        </Txt>
      )}
    </>
  );
}

/** What the page keeps between visits. */
function Saved({ data, onClear }: { data: Record<string, string>; onClear: () => void }) {
  const entries = Object.entries(data);
  return (
    <View style={styles.saved}>
      <View style={styles.savedBar}>
        <Txt size={17} weight="display" leading={1.2}>
          Saved on the page
        </Txt>
        {entries.length > 0 && (
          <Pressable
            accessibilityRole="button"
            hitSlop={12}
            onPress={() => {
              haptic.tap();
              play('back');
              onClear();
            }}
          >
            <Txt size={14} weight="heavy" color={color.brand}>
              Clear
            </Txt>
          </Pressable>
        )}
      </View>
      {entries.length === 0 ? (
        <Txt size={15} weight="bold" color={color.textSecondary}>
          Nothing yet. localStorage.setItem() keeps things here.
        </Txt>
      ) : (
        entries.map(([k, v]) => (
          <Txt key={k} weight="mono" size={13.5} selectable numberOfLines={3}>
            {k}: {v}
          </Txt>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 14 },
  answers: { minHeight: 84, paddingTop: 14, paddingBottom: 14, textAlignVertical: 'top' },
  tools: { alignItems: 'center', gap: 8, borderRadius: 22, backgroundColor: color.band, padding: 18 },
  wide: { alignSelf: 'stretch', marginTop: 6 },
  run: { minHeight: 54, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  red: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, justifyContent: 'center', gap: 10, backgroundColor: color.wrongInk, padding: 18 },
  saved: { gap: 8, borderRadius: 20, backgroundColor: color.section, padding: 16 },
  savedBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
