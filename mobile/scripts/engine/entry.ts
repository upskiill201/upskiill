/**
 * What runs inside the app's web views: the website's own code runners,
 * answering the app over messages. Packed into src/lib/code/engine.generated.ts
 * by `npm run engine`; run that again after changing this file or anything in
 * frontend/lib/code.
 *
 * One hidden view does the running and grading. A second, visible one is the
 * stage a web page or a phone screen is shown on. Both load this file.
 */
import { runAndCheck } from '@/lib/code/checks';
import { runCAndCheck } from '@/lib/code/cChecks';
import { onCStatus, warmC } from '@/lib/code/cRunner';
import { withAssetBase } from '@/lib/code/htmlRunner';
import { runJsAndCheck } from '@/lib/code/jsChecks';
import { mountJsPage, onJsStatus, warmJs, type LivePage } from '@/lib/code/jsRunner';
import { allowMlToolsDownload, onPythonStatus, packagesFor, warmPython } from '@/lib/code/pythonRunner';
import { PHONE_HEIGHT, PHONE_WIDTH, PhoneFrame, phoneFrameHtml } from '@/lib/code/rnRunner';
import { runSqlAndCheck } from '@/lib/code/sqlChecks';
import { onSqlStatus, warmSql } from '@/lib/code/sqlRunner';
import { onTypeScriptStatus, transpileTsx, warmTypeScript } from '@/lib/code/tsRunner';
import type { EngineCommand, EngineEvent, Job } from '../../src/lib/code/protocol';

declare const ReactNativeWebView: { postMessage(text: string): void };
const tell = (m: EngineEvent) => ReactNativeWebView.postMessage(JSON.stringify(m));
const origin = window.location.origin;

// ── Running and grading ─────────────────────────────────────────────────

onPythonStatus((s) => tell({ type: 'status', languages: ['python'], status: s }));
onSqlStatus((s) => tell({ type: 'status', languages: ['sql'], status: s }));
onCStatus((s) => tell({ type: 'status', languages: ['c'], status: s }));
onJsStatus((s) => tell({ type: 'status', languages: ['javascript'], status: s }));
onTypeScriptStatus((s) => tell({ type: 'status', languages: ['typescript', 'react-native'], status: s }));

const WARM: Record<Job['language'], (code?: string) => void> = {
  python: warmPython,
  sql: () => warmSql(),
  c: () => warmC(),
  javascript: () => warmJs(),
  typescript: () => warmTypeScript(),
  'react-native': () => warmTypeScript(),
  html: () => tell({ type: 'status', languages: ['html'], status: 'ready' }),
};

function run(j: Job): Promise<object> {
  switch (j.language) {
    case 'sql':
      return runSqlAndCheck(j.code, j.checks, j.database);
    case 'c':
      return runCAndCheck(j.code, j.checks, j.stdin);
    case 'javascript':
      return runJsAndCheck(j.code, j.checks, { page: j.page, storage: j.storage, prompts: j.stdin });
    default:
      // The app asked about the big download before it sent this.
      if (j.language === 'python' && packagesFor(j.code).includes('scikit-learn')) allowMlToolsDownload(j.code);
      return runAndCheck(j.code, j.checks, j.stdin, j.language);
  }
}

// ── The stage ───────────────────────────────────────────────────────────

let livePage: LivePage | null = null;
let phone: PhoneFrame | null = null;
const stage = () => document.getElementById('stage')!;

/** A page as the learner wrote it: nothing in it can run, and its links stay put. */
function showPage(code: string, width: number): Promise<void> {
  return new Promise((resolve) => {
    const old = stage().querySelector('iframe');
    const at = old?.contentWindow?.scrollY ?? 0;
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-same-origin');
    const wide = Math.max(width, window.innerWidth);
    const scale = window.innerWidth / wide;
    frame.style.cssText = `position:absolute;left:0;top:0;width:${wide}px;height:${window.innerHeight / scale}px;transform:scale(${scale});transform-origin:0 0;visibility:hidden`;
    const shown = () => {
      old?.remove();
      frame.style.visibility = '';
      frame.contentWindow?.scrollTo(0, at);
      resolve();
    };
    // A slow picture must never hold the page back.
    const late = window.setTimeout(shown, 1500);
    frame.addEventListener('load', () => {
      window.clearTimeout(late);
      const doc = frame.contentDocument;
      doc?.addEventListener('click', (e) => {
        const a = (e.target as Element | null)?.closest?.('a[href], area[href]');
        if (!a) return;
        e.preventDefault();
        const href = a.getAttribute('href') ?? '';
        if (href.startsWith('#')) (href.length > 1 ? doc.getElementById(decodeURIComponent(href.slice(1))) : doc.documentElement)?.scrollIntoView({ behavior: 'smooth' });
        else tell({ type: 'link', href });
      });
      shown();
    });
    frame.srcdoc = withAssetBase(code);
    stage().appendChild(frame);
  });
}

/** One phone for the stage's life, its screen made to fit. */
function getPhone(): PhoneFrame {
  if (phone) return phone;
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts');
  const fit = () => {
    const scale = window.innerWidth / PHONE_WIDTH;
    frame.style.cssText = `position:absolute;left:0;top:0;border:0;width:${PHONE_WIDTH}px;height:${Math.max(PHONE_HEIGHT, window.innerHeight / scale)}px;transform:scale(${scale});transform-origin:0 0`;
  };
  fit();
  window.addEventListener('resize', fit);
  stage().appendChild(frame);
  phone = new PhoneFrame(frame);
  phone.setOnError((message) => tell({ type: 'screenError', message }));
  frame.srcdoc = phoneFrameHtml(origin);
  return phone;
}

async function answer(c: EngineCommand): Promise<object> {
  switch (c.op) {
    case 'warm':
      WARM[c.language](c.code);
      return {};
    case 'run':
      return run(c.job);
    case 'transpile':
      return transpileTsx(c.code);
    case 'showPage':
      await showPage(c.code, c.width);
      return {};
    case 'showJs': {
      livePage?.dispose();
      livePage = await mountJsPage(
        stage(),
        c.code,
        { page: c.page, storage: c.storage, prompts: c.stdin },
        { onLog: (log) => tell({ type: 'log', log }), onStorage: (storage) => tell({ type: 'storage', storage }) },
      );
      return livePage.result;
    }
    case 'showPhone':
      return { error: await getPhone().mount(c.js) };
  }
}

(window as unknown as { teyro: (id: number, c: EngineCommand) => void }).teyro = (id, c) => {
  answer(c).then(
    (result) => tell({ type: 'answer', id, ok: true, result }),
    (e: unknown) => tell({ type: 'answer', id, ok: false, result: { message: e instanceof Error ? e.message : String(e) } }),
  );
};
tell({ type: 'up' });
