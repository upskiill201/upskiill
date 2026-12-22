import { potFromTrace, POT_MAX as SERVER_MAX, POT_VERSION as SERVER_VERSION } from '../../../../backend/src/course/lesson-pot.util';
import { drawMood, type Drawn } from '../lessonMood';
import { mixFor } from '../music';
import { offerDue, POT_MAX, POT_VERSION, potOf, total } from '../pot';
import { correctSound } from '../sounds';

test('the phone and the server always agree on what the pot holds', () => {
  expect([POT_MAX, POT_VERSION]).toEqual([SERVER_MAX, SERVER_VERSION]);
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 4000; i++) {
    const trace = Array.from({ length: Math.floor(rand() * 24) }, () => 'rrrrrrwsB'[Math.floor(rand() * 9)]);
    // At most what a real lesson could hold: one double, one comeback, three rides.
    for (const extra of ['D', 'C', 'L', 'L', 'L']) if (rand() > 0.5) trace.splice(Math.floor(rand() * (trace.length + 1)), 0, extra);
    const t = trace.join('');
    expect([t, total(potOf(t))]).toEqual([t, potFromTrace(t, 99)]);
  }
});

test('bank it or let it ride is asked when it means something', () => {
  expect(offerDue('rrrrr', 4, false)).toBe(true);
  expect(offerDue('rrrr', 4, false)).toBe(false);
  expect(offerDue('rrrrr', 0, false)).toBe(false);
  expect(offerDue('rrrrrB', 4, false)).toBe(false);
  expect(offerDue('rrr', 1, true)).toBe(true);
  expect(offerDue('rrrw', 1, true)).toBe(false);
});

test('no two lessons in a row share a colour, a song, a spark or a surprise', () => {
  let last: Drawn = [-1, -1, -1, -1];
  for (let i = 0; i < 300; i++) {
    const { drawn, mood } = drawMood(last, 8, true);
    drawn.forEach((v, k) => expect(v).not.toBe(last[k]));
    expect(mood.surpriseAt).toBeGreaterThan(0);
    expect(mood.surpriseAt).toBeLessThan(8);
    last = drawn;
  }
  expect(drawMood(last, 3, true).mood.surprise).toBeNull();
  expect(drawMood(last, 8, false).mood.surprise).toBe('speed');
});

test('the music only ever climbs with the run, and thins out on a miss', () => {
  const loud = (run: number) => Object.values(mixFor({ part: 'apply', run, tense: false })).reduce((a, b) => a + b, 0);
  const climb = [0, 2, 3, 5, 7, 10].map(loud);
  expect([...climb].sort((a, b) => a - b)).toEqual(climb);
  expect(new Set(climb).size).toBe(climb.length);
  expect(mixFor({ part: 'reflect', run: 9, tense: true }).drums).toBe(0);
});

test('every right answer in a row has its own sound', () => {
  const heard = Array.from({ length: 16 }, (_, i) => correctSound(i + 1));
  expect(new Set(heard.slice(0, 12)).size).toBe(12);
  heard.forEach((s, i) => i > 0 && expect(s).not.toBe(heard[i - 1]));
});
