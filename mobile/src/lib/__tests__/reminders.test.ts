jest.mock('expo-notifications', () => ({}));
import { planFor, type Now } from '../reminders';

const at = (h: number) => new Date(2026, 11, 22, h, 0, 0);
const now = (over: Partial<Now> = {}): Now => ({ streak: 6, doneToday: false, next: { title: 'Loops', minutes: 4 }, ...over });

it('warns about the streak tonight only when today is still to do', () => {
  expect(planFor(at(12), now(), null, 18)[0]).toMatchObject({ title: 'Your 6-day streak needs today', at: at(20) });
  expect(planFor(at(12), now({ doneToday: true }), null, 18).some((p) => /needs today/.test(p.title))).toBe(false);
  // Too late to warn: it would arrive as they left.
  expect(planFor(at(21), now(), null, 18).some((p) => /needs today/.test(p.title))).toBe(false);
});

it('calls them back to a lesson they left, but never at night', () => {
  expect(planFor(at(12), now(), { title: 'Loops', pot: 12 }, 18)[0].title).toBe('Your 12 XP pot is still burning');
  expect(planFor(at(23), now(), { title: 'Loops', pot: 12 }, 18).some((p) => /XP pot/.test(p.title))).toBe(false);
});

it('promises tomorrow’s day number only if today is done, and stops after three days', () => {
  expect(planFor(at(12), now({ doneToday: true, streak: 7 }), null, 8).map((p) => p.title)).toEqual(['Day 8 is waiting', 'Got a few minutes?', 'Tey here. Your spot is still saved']);
  expect(planFor(at(12), null, null, 8)).toHaveLength(3);
});
