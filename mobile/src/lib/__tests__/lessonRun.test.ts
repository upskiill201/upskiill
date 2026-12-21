import { aim, beat, comboBonus, depthOf, heatOf, minutesLeft, potXp, rungReached, stepNote, streakWaiting } from '../lessonRun';

test('the pot only holds XP the server pays', () => {
  expect(potXp({ base: 10, progress: 0, bestRun: 0, rightFirstTime: 0 })).toBe(0);
  expect(potXp({ base: 10, progress: 0.5, bestRun: 3, rightFirstTime: 3 })).toBe(7);
  expect(potXp({ base: 10, progress: 1, bestRun: 12, rightFirstTime: 12 })).toBe(15);
  // A run that grew while fixing mistakes counts only what was right first time.
  expect(comboBonus(8, 4)).toBe(2);
});

test('a rung is announced once, with what it really adds', () => {
  expect(rungReached(4, 4, 4)).toBeNull();
  expect(rungReached(5, 4, 5)).toMatchObject({ gain: 1, rung: { name: 'On fire' } });
  expect(rungReached(3, 5, 8)).toMatchObject({ gain: 0 });
  expect(rungReached(15, 14, 15)).toMatchObject({ gain: 0, rung: { name: 'Legendary' } });
});

test('only reachable goals are dangled', () => {
  expect(aim(0, 9)).toBeNull();
  expect(aim(3, 2)).toMatchObject({ away: 2 });
  expect(aim(3, 1)).toBeNull();
  expect(aim(15, 9)).toBeNull();
});

test('heat, notes and beats', () => {
  expect([0, 1, 2, 3, 5, 7, 10].map(heatOf)).toEqual([0, 0, 1, 2, 3, 4, 5]);
  expect(stepNote(1, 10)).toBe(1);
  expect(stepNote(10, 10)).toBe(8);
  expect(stepNote(1, 1)).toBe(8);
  const at = { questions: 6, questionsLeft: 3, spotless: true };
  expect(beat({ ...at, before: 0.45, now: 0.52 })).toBe('Halfway there!');
  expect(beat({ ...at, before: 0.6, now: 0.7, questionsLeft: 1 })).toMatch(/perfect/);
  expect(beat({ ...at, before: 0.6, now: 0.7, questionsLeft: 1, spotless: false })).toBe('Last question!');
  expect(beat({ ...at, before: 0.6, now: 0.7 })).toBeNull();
});

test('what is left, and the streak that still needs today', () => {
  expect(minutesLeft({ planned: 5, progress: 0.1, seconds: 10 })).toBe(5);
  expect(minutesLeft({ planned: 5, progress: 0.5, seconds: 120 })).toBe(2);
  expect(minutesLeft({ planned: null, progress: 0.1, seconds: 10 })).toBeNull();
  const now = new Date(2026, 11, 18, 9);
  expect(streakWaiting(6, new Date(2026, 11, 17, 22).toISOString(), now)).toBe(6);
  expect(streakWaiting(6, new Date(2026, 11, 18, 8).toISOString(), now)).toBe(0);
  expect(streakWaiting(0, null, now)).toBe(0);
  expect(depthOf(0.1, 9)).toBe('start');
  expect(depthOf(0.7, 5)).toBe('late');
  expect(depthOf(0.7, 2)).toBe('last');
});
