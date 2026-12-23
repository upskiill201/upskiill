import { pointsFor } from '@/lib/pro/copy';
import type { CatalogCourse } from '../catalog';
import { buildsOf, canDoOf, goalWhy, headlineOutcome } from '../value';

const base: CatalogCourse = {
  id: 'c1',
  slug: 'python',
  title: 'Python for Beginners',
  category: 'Coding',
  shortDescription: 'Learn Python.',
  thumbnailUrl: null,
  isOriginal: true,
  chapterOneLessons: 10,
  chapterOneMinutes: 50,
  totalLessons: 100,
  chapters: 10,
  placement: true,
  firstLesson: { id: 'l1', title: 'Hello', durationMinutes: 5, exercises: 6 },
};

describe('onboarding value story', () => {
  it('splits what they will build from what they will be able to do', () => {
    const c = { ...base, outcomes: ['Build a budget tracker', 'read and fix error messages', 'Use loops well.'] };
    expect(buildsOf(c)).toEqual(['Build a budget tracker']);
    expect(canDoOf(c)).toEqual(['Read and fix error messages', 'Use loops well']);
  });

  it('prefers authored real outputs and never repeats one', () => {
    const c = { ...base, realOutputs: ['A portfolio site'], outcomes: ['Build a portfolio site', 'a portfolio site'] };
    expect(buildsOf(c)).toEqual(['A portfolio site', 'Build a portfolio site']);
  });

  it('falls back to chapter goals, then the short description', () => {
    const c = { ...base, outcomes: [], chapterGoals: [{ title: 'Ch 1', goal: 'print and store values' }] };
    expect(canDoOf(c)).toEqual(['Print and store values']);
    expect(headlineOutcome(base)).toBe('Learn Python');
    expect(headlineOutcome({ ...base, endOutcome: 'Write small programs.' })).toBe('Write small programs');
  });

  it('has a reason for every goal and none for an unknown one', () => {
    expect(goalWhy('tech-job')).toMatch(/skills/i);
    expect(goalWhy('nope')).toBeNull();
    expect(goalWhy(undefined)).toBeNull();
  });
});

describe('the paywall points', () => {
  it('are four short lines with no end date or course length', () => {
    const points = pointsFor('ONBOARDING', {
      courseTitle: 'Python for Beginners',
      when: 'every evening',
      value: { outcome: 'Write small programs', builds: [], story: true, minutesPerDay: 10 },
    });
    expect(points).toHaveLength(4);
    expect(JSON.stringify(points)).not.toMatch(/finish|weeks|months|\blessons in\b/i);
  });
});
