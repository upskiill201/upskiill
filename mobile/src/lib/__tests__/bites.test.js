/* global it, expect, __dirname */
import fs from 'fs';
import path from 'path';
import { bites, htmlBites } from '../bites';
import { parseHtml, textOf } from '../html';

const flat = (s) => s.replace(/\s+/g, '');

it('cuts reading between sentences, keeps bold whole and gives each point its own bite', () => {
  const html = '<h2>Why</h2><p>For decades, research has looked at how well different hiring methods predict how people will do. In 2022, Paul Sackett and others ran the numbers again, and <strong>structured interviews came out on top</strong>, ahead of ability tests.</p><ol><li>One</li><li>Two</li></ol>';
  const out = htmlBites(parseHtml(html));
  expect(out.map((b) => textOf(b))).toEqual(['WhyFor decades, research has looked at how well different hiring methods predict how people will do.', 'In 2022, Paul Sackett and others ran the numbers again, and structured interviews came out on top, ahead of ability tests.', 'One', 'Two']);
  expect(out[3][0]).toMatchObject({ tag: 'ol', attrs: { start: '2' } });
});

it('never leaves a wall, and never loses a word, in any reading of any course', () => {
  const root = path.resolve(__dirname, '../../../../backend/originals/tracks');
  let seen = 0;
  const long = [];
  for (const f of fs.readdirSync(root, { recursive: true }).map(String)) {
    if (!f.endsWith('.ts')) continue;
    for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/\bhtml: (?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) {
      const nodes = parseHtml((m[1] ?? m[2]).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1'));
      const out = htmlBites(nodes);
      seen += 1;
      expect(flat(out.map(textOf).join(''))).toBe(flat(textOf(nodes)));
      long.push(...out.map((b) => textOf(b).length));
    }
  }
  expect(seen).toBeGreaterThan(300);
  long.sort((a, b) => a - b);
  expect(long[Math.floor(long.length * 0.5)]).toBeLessThan(130);
  expect(long[Math.floor(long.length * 0.95)]).toBeLessThan(260);
});

it('keeps text with its own lines as it is', () => {
  expect(bites('a = 1\nb = 2')).toEqual(['a = 1\nb = 2']);
});
