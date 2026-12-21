import { benefitsFor, ctaFor, headlineFor, type PaywallContext } from './copy';

const plan: PaywallContext = {
  name: 'Ada',
  goal: 'reach financial freedom',
  courseTitle: 'Make Money Work for You',
  tasteStarted: true,
  when: 'every evening',
  value: { minutesPerDay: 10, story: false },
};

describe('paywall copy (no free plan)', () => {
  test('the trial button says what it costs today', () => {
    expect(ctaFor({ trial: true, trialDays: 7, plan: 'MONTHLY', dueTodayMinor: 909 })).toBe('Start my free trial');
    expect(ctaFor({ trial: false, trialDays: 7, plan: 'MONTHLY', dueTodayMinor: 909 })).toBe('Subscribe for $9.09');
  });

  test('onboarding benefits are the learner’s own plan', () => {
    const b = benefitsFor('ONBOARDING', plan);
    expect(b.map((x) => x.title)).toEqual([
      'A clear plan to reach financial freedom',
      'Learning becomes a daily habit',
      'You can actually do it',
      'Proof you can show',
      'You keep showing up',
      'Nothing stops your plan',
    ]);
    expect(b[0].body).toContain('Make Money Work for You');
    expect(b[1].body).toMatch(/^10 minutes every evening, /);
  });

  test('no benefit compares with a free plan, in any moment', () => {
    const moments = ['ONBOARDING', 'LOCKED_LESSON', 'DAILY_LIMIT', 'OUT_OF_HEARTS', 'AFTER_SUCCESS', 'PRO_REQUIRED', 'STREAK_REPAIR'] as const;
    for (const m of moments) {
      for (const ctx of [plan, {}]) {
        for (const x of benefitsFor(m, ctx)) expect(`${x.title} ${x.body}`).not.toMatch(/\bfree (covers|is|plan)\b|\bFree\b/);
      }
    }
  });

  test('a learner without a plan gets the general list', () => {
    const b = benefitsFor('ONBOARDING', {});
    expect(b[0].title).toBe('A course built around you');
    expect(b[1].body).toMatch(/^A few minutes a day, /);
  });

  test('the onboarding line under the title asks them to unlock their plan', () => {
    expect(headlineFor('ONBOARDING', plan).sub).toBe(
      'Your streak has started. Unlock your plan to keep it going and get all of Make Money Work for You.',
    );
  });
});
