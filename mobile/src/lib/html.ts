/**
 * Lesson text is stored as simple HTML. This turns it into a small tree the
 * app draws with native text, and cuts long reading into short cards.
 * Unknown tags are read through; scripts and styles are dropped.
 */
import { inlineMarkdown } from '@/lib/lesson/inlineMarkdown';
import { WORDS_PER_CARD } from '@/lib/lesson/learnCards';

export interface HtmlText {
  text: string;
}
export interface HtmlElement {
  tag: string;
  attrs: Record<string, string>;
  children: HtmlNode[];
}
export type HtmlNode = HtmlText | HtmlElement;

export const isText = (n: HtmlNode): n is HtmlText => 'text' in n;

const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'col']);
const DROPPED = new Set(['script', 'style']);
const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', copy: '©', times: '×', rarr: '→', larr: '←', bull: '•',
};

function decode(s: string): string {
  return s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? whole;
    const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
  });
}

const TOKEN = /<!--[\s\S]*?-->|<\/?([a-z][a-z0-9]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/gi;
const ATTR = /([^\s=>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;

export function parseHtml(source: string): HtmlNode[] {
  const html = inlineMarkdown(source);
  const root: HtmlElement = { tag: 'root', attrs: {}, children: [] };
  const stack: HtmlElement[] = [root];
  const top = () => stack[stack.length - 1];
  const addText = (raw: string) => {
    if (raw && !stack.some((e) => DROPPED.has(e.tag))) top().children.push({ text: decode(raw) });
  };

  let at = 0;
  for (const m of html.matchAll(TOKEN)) {
    addText(html.slice(at, m.index));
    at = m.index + m[0].length;
    if (!m[1]) continue;
    const tag = m[1].toLowerCase();
    if (m[0][1] === '/') {
      const open = stack.map((e) => e.tag).lastIndexOf(tag);
      if (open > 0) stack.length = open;
      continue;
    }
    const attrs: Record<string, string> = {};
    for (const a of (m[2] ?? '').matchAll(ATTR)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
    const el: HtmlElement = { tag, attrs, children: [] };
    top().children.push(el);
    if (!VOID.has(tag)) stack.push(el);
  }
  addText(html.slice(at));
  return root.children;
}

export function textOf(nodes: HtmlNode[]): string {
  return nodes.map((n) => (isText(n) ? n.text : n.tag === 'br' ? '\n' : textOf(n.children))).join('');
}

const hasImage = (n: HtmlNode): boolean => !isText(n) && (n.tag === 'img' || n.children.some(hasImage));
const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** Same cuts as the website's splitReading: ~70 words a card, headings start one. */
export function splitReading(html: string): HtmlNode[][] {
  const cards: { nodes: HtmlNode[]; words: number }[] = [];
  let current: (typeof cards)[number] | null = null;
  for (const node of parseHtml(html)) {
    const text = textOf([node]);
    if (!text.trim() && !hasImage(node)) continue;
    const heading = !isText(node) && /^h[1-6]$/.test(node.tag);
    const n = wordCount(text);
    const full = current !== null && (current.words >= WORDS_PER_CARD || (current.words > 0 && current.words + n > WORDS_PER_CARD * 1.4));
    if (!current || heading || full) {
      current = { nodes: [], words: 0 };
      cards.push(current);
    }
    current.nodes.push(node);
    if (!heading) current.words += n;
  }
  return cards.map((c) => c.nodes);
}
