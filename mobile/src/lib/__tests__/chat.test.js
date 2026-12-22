/* global describe, it, expect, __dirname */
import fs from 'fs';
import path from 'path';
import { beatsBefore, chatStyle, texts } from '../chat';

const flat = (s) => s.replace(/\s+/g, ' ').trim();

describe('texts', () => {
  it('sends a long message as a few short ones', () => {
    expect(texts("You told me: you're too relaxed about deadlines. You start late and rush at the end. That's real, and it's fixable.")).toEqual(["You told me: you're too relaxed about deadlines. You start late and rush at the end.", "That's real, and it's fixable."]);
  });
  it('never cuts a quote, code or an abbreviation in half', () => {
    expect(texts('Say this out loud: "I led the team. We shipped two days early. Nobody quit." Then stop talking and let them ask the next question.')[0]).toBe('Say this out loud: "I led the team. We shipped two days early. Nobody quit."');
    expect(texts('Use a short word, e.g. Total, and keep it the same everywhere it appears in the whole program.')).toHaveLength(1);
    expect(texts('Write `a. B` and nothing else on that line, because the machine reads every single character. Then run it.')[0]).toContain('`a. B`');
  });
  it('keeps every word of every chat in the courses, in three texts at most', () => {
    const root = path.resolve(__dirname, '../../../../backend/originals/tracks');
    const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.ts'));
    let seen = 0;
    for (const f of files) {
      for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/\btey: (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g)) {
        const said = (m[1] ?? m[2]).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1');
        const sent = texts(said);
        seen += 1;
        expect(flat(sent.join(' '))).toBe(flat(said));
        if (!said.includes('\n')) expect(sent.length).toBeLessThanOrEqual(3);
      }
    }
    expect(seen).toBeGreaterThan(400);
  });
});

describe('chatStyle', () => {
  it('never opens, replies or looks the same twice running, and takes 36 chats to repeat', () => {
    const all = Array.from({ length: 36 }, (_, n) => chatStyle(n));
    all.slice(1).forEach((s, i) => {
      expect(s.opening).not.toBe(all[i].opening);
      expect(s.paper).not.toBe(all[i].paper);
    });
    expect(new Set(all.map((s) => `${s.opening} ${s.sending} ${s.paper}`)).size).toBe(36);
  });
});

it('Tey reads your message before typing', () => {
  const style = { ...chatStyle(0), rethink: 9 };
  expect(beatsBefore({ text: 'Good question.', first: true, turn: 1, style }).map((b) => b.typing)).toEqual([false, false, true]);
});
