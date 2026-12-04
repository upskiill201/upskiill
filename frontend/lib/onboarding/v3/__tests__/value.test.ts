import type { CatalogCourse } from '../catalog';
import { buildsOf, canDoOf, courseFinish, goalWhy, headlineOutcome, spanOf } from '../value';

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

  it('finishes the whole course from real minutes at their pace', () => {
    const from = new Date('2026-12-04T00:00:00Z');
    const f = courseFinish({ ...base, totalMinutes: 500 }, 10, from);
    expect(f.days).toBe(50);
    expect(spanOf(f.days)).toBe('about 7 weeks');
    expect(spanOf(4)).toBe('4 days');
  });

  it('has a reason for every goal and none for an unknown one', () => {
    expect(goalWhy('tech-job')).toMatch(/skills/i);
    expect(goalWhy('nope')).toBeNull();
    expect(goalWhy(undefined)).toBeNull();
  });
});
