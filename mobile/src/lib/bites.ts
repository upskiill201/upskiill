/**
 * Nobody reads a wall. This cuts lesson text into bites, a sentence or two
 * each, that arrive one at a time. Every word stays, in order.
 */
import { isText, textOf, type HtmlElement, type HtmlNode } from './html';

/** A full stop after these ends nothing. */
const SHORT = /(?:^|[\s("'])(?:e\.g|i\.e|etc|vs|mr|mrs|ms|dr|st|no|approx|[a-z]|\d+)\.$/i;

/** Where each sentence starts and ends, never inside a quote, bold, brackets or code. */
function sentences(text: string): [number, number][] {
  const out: [number, number][] = [];
  let from = 0;
  let quote = false;
  let code = false;
  let bold = false;
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (c === '`') code = !code;
    else if (code) continue;
    else if (c === '"') quote = !quote;
    else if (c === '“') quote = true;
    else if (c === '”') quote = false;
    else if (c === '(') depth += 1;
    else if (c === ')') depth = Math.max(0, depth - 1);
    else if (c === '*' && text[i + 1] === '*') {
      bold = !bold;
      i += 1;
    } else if (/\s/.test(c) && !quote && !bold && depth === 0) {
      const said = text.slice(from, i);
      if (!/[.!?…]["”')*]*$/.test(said) || SHORT.test(said) || !/^\s+["“'(*`A-Z0-9]/.test(text.slice(i))) continue;
      out.push([from, i]);
      from = i + 1;
    }
  }
  out.push([from, text.length]);
  return out.filter(([a, b]) => text.slice(a, b).trim());
}

/** Sentences put together until one more would make it long. */
function ranges(text: string, roomy: number, most: number): [number, number][] {
  const out: [number, number][] = [];
  for (const [a, b] of sentences(text)) {
    const last = out[out.length - 1];
    if (last && b - last[0] <= roomy) last[1] = b;
    else out.push([a, b]);
  }
  while (out.length > most) {
    let at = 0;
    for (let i = 1; i < out.length - 1; i += 1) if (out[i + 1][1] - out[i][0] < out[at + 1][1] - out[at][0]) at = i;
    out.splice(at, 2, [out[at][0], out[at + 1][1]]);
  }
  return out;
}

export function bites(text: string, roomy = 140, most = Infinity): string[] {
  const whole = text.trim();
  // Lists and code were laid out on purpose.
  if (whole.includes('\n')) return whole.split(/\n\s*\n/).filter((p) => p.trim());
  return ranges(whole, roomy, most).map(([a, b]) => whole.slice(a, b).trim());
}

/** Everything before `at` characters, and everything after, tags kept on both sides. */
function cut(nodes: HtmlNode[], at: number): [HtmlNode[], HtmlNode[]] {
  const left: HtmlNode[] = [];
  const right: HtmlNode[] = [];
  let seen = 0;
  for (const n of nodes) {
    const long = textOf([n]).length;
    if (seen + long <= at) left.push(n);
    else if (seen >= at) right.push(n);
    else if (isText(n)) {
      left.push({ text: n.text.slice(0, at - seen) });
      right.push({ text: n.text.slice(at - seen) });
    } else {
      const [a, b] = cut(n.children, at - seen);
      left.push({ ...n, children: a });
      right.push({ ...n, children: b });
    }
    seen += long;
  }
  return [left, right];
}

const HEADING = /^h[1-6]$/;
const WRAPPER = new Set(['div', 'section', 'article']);
const ALONE = new Set(['table', 'pre', 'blockquote', 'img', 'hr', 'figure']);

/** Without the space it was cut at. */
function trimmed(nodes: HtmlNode[]): HtmlNode[] {
  const [first, ...rest] = nodes;
  if (!first || !isText(first)) return nodes;
  const text = first.text.trimStart();
  return text ? [{ text }, ...rest] : trimmed(rest);
}

function paragraph(p: HtmlElement, roomy: number): HtmlNode[] {
  const out: HtmlNode[] = [];
  let rest = p.children;
  let gone = 0;
  const parts = ranges(textOf(p.children), roomy, Infinity);
  for (const [, to] of parts.slice(0, -1)) {
    const [a, b] = cut(rest, to - gone);
    out.push({ ...p, children: a });
    rest = trimmed(b);
    gone = to + (textOf(b).length - textOf(rest).length);
  }
  out.push({ ...p, children: rest });
  return out;
}

/** A page of reading as bites: long paragraphs cut between sentences, each point of a list on its own, a heading with what follows it. */
export function htmlBites(nodes: HtmlNode[], roomy = 150): HtmlNode[][] {
  const out: HtmlNode[][] = [];
  let heading: HtmlNode[] = [];
  let loose: HtmlNode[] = [];
  const add = (n: HtmlNode) => {
    out.push([...heading, n]);
    heading = [];
  };
  const settle = () => {
    if (textOf(loose).trim()) paragraph({ tag: 'p', attrs: {}, children: loose }, roomy).forEach(add);
    loose = [];
  };
  const walk = (list: HtmlNode[]) => {
    for (const n of list) {
      if (isText(n)) {
        loose.push(n);
        continue;
      }
      const block = WRAPPER.has(n.tag) || HEADING.test(n.tag) || ALONE.has(n.tag) || n.tag === 'p' || n.tag === 'ul' || n.tag === 'ol';
      if (!block) {
        loose.push(n);
        continue;
      }
      settle();
      if (WRAPPER.has(n.tag)) walk(n.children);
      else if (HEADING.test(n.tag)) heading.push(n);
      else if (n.tag === 'p') paragraph(n, roomy).forEach(add);
      else if (n.tag === 'ul' || n.tag === 'ol') {
        n.children.filter((c): c is HtmlElement => !isText(c) && c.tag === 'li').forEach((li, i) => add({ tag: n.tag, attrs: { ...n.attrs, start: String(Number(n.attrs.start ?? 1) + i) }, children: [li] }));
      } else add(n);
    }
    settle();
  };
  walk(nodes);
  if (heading.length) out.push(heading);
  return out;
}

export const hasBold = (nodes: HtmlNode[]): boolean => nodes.some((n) => !isText(n) && (((n.tag === 'strong' || n.tag === 'b') && textOf(n.children).trim() !== '') || hasBold(n.children)));
