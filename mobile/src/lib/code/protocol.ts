/** What the app and its web views say to each other about code. */
import type { CheckResult } from '@/lib/code/checks';
import type { JsLog } from '@/lib/code/jsRunner';
import type { RawRunResult } from '@/lib/code/pythonRunner';
import type { SqlResult, SqlTable } from '@/lib/code/sqlRunner';
import type { CodeCheck, RunLanguage } from '@/lib/lesson/blocks';

export type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

/** One program to run and grade. */
export interface Job {
  language: RunLanguage;
  code: string;
  checks: CodeCheck[];
  /** Lines typed into the program, or answers to prompt(). */
  stdin?: string[];
  database?: string;
  page?: string;
  storage?: Record<string, string>;
}

/** Whatever the language's own runner reports; only its fields are there. */
export interface RunReport {
  error: { type: string; message: string; line: number | null } | null;
  timedOut: boolean;
  checks: CheckResult[];
  allPassed: boolean;
  stdout?: string;
  typeErrors?: RawRunResult['typeErrors'];
  results?: SqlResult[];
  schema?: SqlTable[];
  logs?: JsLog[];
  storage?: Record<string, string>;
  exitCode?: number | null;
  truncated?: boolean;
}

export type EngineCommand =
  | { op: 'warm'; language: RunLanguage; code?: string }
  | { op: 'run'; job: Job }
  | { op: 'transpile'; code: string }
  | { op: 'showPage'; code: string; width: number }
  | { op: 'showJs'; code: string; page: string; storage: Record<string, string>; stdin?: string[] }
  | { op: 'showPhone'; js: string };

export type EngineEvent =
  | { type: 'up' }
  | { type: 'status'; languages: RunLanguage[]; status: EngineStatus }
  | { type: 'answer'; id: number; ok: boolean; result: object | null }
  | { type: 'log'; log: JsLog }
  | { type: 'storage'; storage: Record<string, string> }
  | { type: 'link'; href: string }
  | { type: 'screenError'; message: string };
