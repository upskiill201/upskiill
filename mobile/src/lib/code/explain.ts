/** What a run's problem was, in plain words, with the real message underneath: reading those is part of learning. */
import { explainError, explainJsError as explainTsRun, explainTypeError, TIMEOUT_MESSAGE, TIMEOUT_MESSAGE_TS } from '@/lib/code/checks';
import { C_TIMEOUT_MESSAGE, explainCError } from '@/lib/code/cChecks';
import { explainJsError, JS_TIMEOUT_MESSAGE } from '@/lib/code/jsChecks';
import { explainSqlError, SQL_TIMEOUT_MESSAGE } from '@/lib/code/sqlChecks';
import type { RunLanguage } from '@/lib/lesson/blocks';
import type { RunReport } from './protocol';

export interface Problem {
  title: string;
  plain: string;
  raw: string | null;
  line: number | null;
}

const TOO_LONG: Record<RunLanguage, string> = {
  python: TIMEOUT_MESSAGE,
  sql: SQL_TIMEOUT_MESSAGE,
  c: C_TIMEOUT_MESSAGE,
  javascript: JS_TIMEOUT_MESSAGE,
  typescript: TIMEOUT_MESSAGE_TS,
  html: 'Your page took too long to open. Check it and try again.',
  'react-native': 'Your screen took too long to appear. Is there a loop that never ends?',
};

export function problemsOf(language: RunLanguage, r: RunReport): Problem[] {
  if (r.timedOut) return [{ title: 'Stopped', plain: TOO_LONG[language], raw: null, line: null }];
  const types = (r.typeErrors ?? []).slice(0, 3).map((d) => ({ title: 'Type error', plain: explainTypeError(d), raw: `TS${d.code}: ${d.message}`, line: d.line }));
  if (!r.error) return types;
  const { type, message, line } = r.error;
  const raw = `${type}: ${message}`;
  const one = (plain: string, shown: string | null = raw): Problem => ({ title: type, plain, raw: shown, line });
  switch (language) {
    case 'python':
      return [one(explainError(r.error))];
    case 'typescript':
      return [...types, one(explainTsRun(r.error))];
    case 'javascript':
      return [type === 'LoopLimit' ? { ...one(explainJsError(r.error), null), title: 'A loop that never ends' } : one(explainJsError(r.error))];
    case 'c':
      return [one(explainCError(r.error), message)];
    case 'sql':
      return [{ title: 'SQL error', plain: explainSqlError(r.error), raw: message, line }];
    default:
      return [{ title: type === 'SyntaxError' ? 'Syntax error' : 'Error', plain: message, raw: null, line }];
  }
}
