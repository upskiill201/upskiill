import type { LearningPath } from '~/shared/course-types';
import type { AmbassadorMe } from '~/shared/ambassador-types';
import { inviteCode, standing } from '../ambassador';
import { countCard, milestoneOf, wordsFor } from '../share';

const lesson = (id: string) => ({ id, title: id, shortDescription: null, lessonType: null, xpReward: 10, durationMinutes: 5, isFreePreview: false });
const path = (done: string[], per = 3): LearningPath => ({
  course: { id: 'c', slug: null, title: 'Course', category: null },
  sections: [0, 1].map((s) => ({ id: `s${s}`, title: `Unit ${s}`, description: null, lessons: Array.from({ length: per }, (_, i) => lesson(`l${s * per + i}`)) })),
  enrolled: true,
  completedLessons: done,
  access: { hasAccess: true, freePreviewLessonIds: [] },
});

describe('milestones', () => {
  it('needs every lesson of the chapter done', () => {
    expect(milestoneOf(path(['l0']), 'l1')).toBeNull();
    expect(milestoneOf(path(['l0', 'l1']), 'l2')).toMatchObject({ kind: 'chapter', number: 1, part: 0.5, card: { kind: 'CHAPTER_COMPLETE', sectionId: 's0' } });
  });
  it('is only the course when nothing at all is left, even out of order', () => {
    expect(milestoneOf(path(['l3', 'l4']), 'l5')).toMatchObject({ kind: 'chapter', number: 2 });
    expect(milestoneOf(path(['l1', 'l2', 'l3', 'l4', 'l5']), 'l0')).toMatchObject({ kind: 'course', card: { kind: 'COURSE_COMPLETE', courseId: 'c' } });
  });
  it('offers a card for the first lesson and for round numbers', () => {
    expect(countCard(path([]), 'l0')).toMatchObject({ kind: 'COURSE_STARTED' });
    expect(countCard(path(['l0', 'l1', 'l2'], 10), 'l3')).toBeNull();
    expect(countCard(path(['l0', 'l1', 'l2', 'l3'], 10), 'l4')).toMatchObject({ kind: 'LESSONS' });
  });
  it('never calls a course free', () => {
    expect(wordsFor({ kind: 'COURSE_COMPLETE', data: { courseTitle: 'X', lessons: 1, minutes: 1, xp: 1, completedAt: '' } })).not.toMatch(/free/i);
  });
});

describe('inviting', () => {
  it('finds the code in whatever was pasted', () => {
    expect(inviteCode('Come learn: https://teyro.app/i/maya7k2?x=1')).toBe('MAYA7K2');
    expect(inviteCode(' maya7k2 ')).toBe('MAYA7K2');
  });
  it('says where they stand', () => {
    const me = (active: number, pro: Partial<AmbassadorMe['pro']> = {}, invited = active) =>
      ({ rules: { friendsForPro: 5, qualifyLessons: 3, qualifyStreak: 3, activeDays: 7, graceDays: 3 }, pro: { active: false, since: null, graceUntil: null, ...pro }, counts: { invited, qualified: active, active, needed: 5 - active } }) as AmbassadorMe;
    expect(standing(me(0)).title).toBe('5 seats to fill');
    expect(standing(me(0, {}, 2)).title).toBe('They joined!');
    expect(standing(me(4)).title).toBe('One friend to go!');
    expect(standing(me(5, { active: true })).mood).toBe('on');
    expect(standing(me(4, { active: true, graceUntil: '2026-12-25T10:00:00Z' }))).toMatchObject({ mood: 'warn', title: 'Bring one friend back' });
  });
});
