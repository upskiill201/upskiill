/**
 * Runs and grades learners' code. The runners are the website's own, in one
 * hidden web view (CodeRunnerHost) that opens the first time a lesson needs it.
 */
import { useSyncExternalStore } from 'react';
import type { RunLanguage } from '@/lib/lesson/blocks';
import { createLink, EngineGone, type Link } from './link';
import type { EngineCommand, EngineEvent, EngineStatus, Job, RunReport } from './protocol';

/** The runners have their own, shorter limits. These are for when the view itself is stuck. */
const STUCK_MS = 25_000;
const LOAD_MS = 100_000;
const BIG_LOAD_MS = 7 * 60_000;

let wanted = false;
/** A new number is a new view: the only cure for one that is stuck. */
let view = 1;
let link: Link | null = null;
const status = new Map<RunLanguage, EngineStatus>();
const warmWith = new Map<RunLanguage, string | undefined>();
const listeners = new Set<() => void>();
const onUp = new Set<(l: Link) => void>();

const notify = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const useEngineStatus = (language: RunLanguage) => useSyncExternalStore(subscribe, () => status.get(language) ?? 'idle', () => 'idle' as const);
/** The hidden view to show, or 0 for none yet. */
export const useEngineView = () => useSyncExternalStore(subscribe, () => (wanted ? view : 0), () => 0);

/** Start loading a language early, so the first Run is quick. */
export function warm(language: RunLanguage, code?: string): void {
  const s = status.get(language);
  if (s === 'ready' || s === 'loading') return;
  wanted = true;
  status.set(language, 'loading');
  warmWith.set(language, code);
  void link?.ask({ op: 'warm', language, code }, LOAD_MS).catch(() => undefined);
  notify();
}

/** The hidden view is up: start whatever was asked for while it opened. */
export function attach(send: (id: number, c: EngineCommand) => void): void {
  link = createLink(send);
  for (const [language, code] of warmWith) void link.ask({ op: 'warm', language, code }, LOAD_MS).catch(() => undefined);
  onUp.forEach((f) => f(link!));
  onUp.clear();
}

/** The view is gone (iOS can reclaim it): its languages load again in the next one. */
export function detach(): void {
  const old = link;
  link = null;
  for (const language of warmWith.keys()) status.set(language, 'loading');
  old?.drop();
  notify();
}

function restart(): void {
  detach();
  view += 1;
  notify();
}

export function receive(e: EngineEvent): void {
  if (e.type === 'status') {
    e.languages.forEach((l) => status.set(l, e.status));
    notify();
  } else link?.hear(e);
}

function whenUp(): Promise<Link> {
  if (link) return Promise.resolve(link);
  wanted = true;
  notify();
  return new Promise((resolve, reject) => {
    const up = (l: Link) => {
      clearTimeout(timer);
      resolve(l);
    };
    const timer = setTimeout(() => {
      onUp.delete(up);
      reject(new EngineGone('The code engine did not open'));
    }, 20_000);
    onUp.add(up);
  });
}

async function ask<T>(command: EngineCommand, ms: number): Promise<T | null> {
  const answer = await (await whenUp()).ask<T>(command, ms);
  if (answer === null) restart();
  return answer;
}

/** Runs and grades. Rejects only when the language couldn't load; a mistake in the code is in the report. */
export async function run(job: Job): Promise<RunReport> {
  const ready = job.language === 'html' || status.get(job.language) === 'ready';
  // pandas and scikit-learn download inside the first run that uses them.
  const ms = job.language === 'python' && /\b(sklearn|pandas|numpy)\b/.test(job.code) ? BIG_LOAD_MS : ready ? STUCK_MS : LOAD_MS;
  const report = await ask<RunReport>({ op: 'run', job }, ms);
  return report ?? { error: null, timedOut: true, allPassed: false, checks: job.checks.map((c) => ({ message: c.message, passed: false })) };
}

/** A React Native screen as plain JavaScript, or why it can't be. */
export const transpile = async (code: string) => (await ask<{ js: string | null; error: { message: string; line: number | null } | null }>({ op: 'transpile', code }, LOAD_MS)) ?? { js: null, error: null };
