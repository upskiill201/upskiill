/** What makes typing code on a phone bearable. Pure. */
import type { RunLanguage } from '@/lib/lesson/blocks';
import { straightenQuotes } from '@/lib/code/checks';

export const FILE: Record<RunLanguage, string> = { python: 'main.py', sql: 'query.sql', c: 'main.c', javascript: 'app.js', typescript: 'main.ts', html: 'index.html', 'react-native': 'App.tsx' };
export const NAME: Record<RunLanguage, string> = { python: 'Python', sql: 'SQL', c: 'C', javascript: 'JavaScript', typescript: 'TypeScript', html: 'HTML', 'react-native': 'React Native' };

const wide = (l: RunLanguage) => l === 'python' || l === 'c' || l === 'sql';
export const indentOf = (l: RunLanguage) => (wide(l) ? '    ' : '  ');

/** The characters an iPhone keyboard hides, in the order each language needs them. */
export const KEYS: Record<RunLanguage, string[]> = {
  python: ['(', ')', '"', ':', '=', '[', ']', '{', '}', '_', '+', '-', '*', '/', '<', '>', '#'],
  sql: ['*', ',', "'", '(', ')', '=', '<', '>', ';', '.', '%', '_'],
  c: ['printf("', '(', ')', '{', '}', ';', '"', '%', '\\', '&', '*', '=', '<', '>', '[', ']', '#', '+', '-', '/'],
  javascript: ['console.log(', '(', ')', '{', '}', '"', '`', '${', ';', '=', '===', ' => ', '[', ']', '.', '+', '<', '>', '!', '&&', '||'],
  typescript: ['(', ')', '"', '`', ':', ';', '=', '{', '}', '[', ']', '.', ' => ', '|', '<', '>', '+', ',', '${'],
  html: ['<', '>', '/', '</', '=', '"', '{', '}', ':', ';', '.', '#', '-', '!'],
  'react-native': ['<', '>', '/', '{', '}', '(', ')', '=', "'", ':', ',', '.', ' => ', ';', '$'],
};

const VOID_TAG = /<(br|img|input|meta|link|hr|source)\b[^>]*>\s*$/i;
function opens(line: string, l: RunLanguage): boolean {
  if (l === 'python') return /:\s*(#.*)?$/.test(line);
  if (l === 'html') return /\{\s*$/.test(line) || (/<([a-z][a-z0-9-]*)\b[^>]*>\s*$/i.test(line) && !/<\/[^>]+>\s*$/.test(line) && !VOID_TAG.test(line));
  if (l === 'react-native' && /<[A-Za-z][^<>/]*>\s*$/.test(line)) return true;
  return l !== 'sql' && /[{([]\s*(\/\/.*)?$/.test(line);
}

/** The code after a keystroke: quotes straight, and a new line starting where the last one did. */
export function typed(before: string, after: string, caret: number, language: RunLanguage): string {
  // iPhones turn -- into a long dash as it's typed.
  const dashed = after.length === before.length && after.includes('—') && !before.includes('—');
  const code = straightenQuotes(dashed ? after.replace('—', '--') : after);
  if (code.length !== before.length + 1) return code;
  // The caret is reported just before or just after the text, depending on the phone.
  const at = [caret, caret - 1].find((i) => code[i] === '\n' && code.slice(0, i) === before.slice(0, i) && code.slice(i + 1) === before.slice(i));
  if (at === undefined) return code;
  const line = code.slice(code.lastIndexOf('\n', at - 1) + 1, at);
  const indent = /^[ \t]*/.exec(line)![0] + (opens(line, language) ? indentOf(language) : '');
  return code.slice(0, at + 1) + indent + code.slice(at + 1);
}
