import { buildPathModel } from '@/lib/path/model';
import type { LearningPath } from '~/shared/course-types';
import { mapRows } from '../path';

const lesson = (id: string) => ({ id, title: id, shortDescription: null, lessonType: null, xpReward: 10, durationMinutes: 5, isFreePreview: false });
const course = (done: number): LearningPath => {
  const sections = [0, 1].map((s) => ({ id: `s${s}`, title: `Unit ${s}`, description: null, lessons: Array.from({ length: 10 }, (_, i) => lesson(`l${s * 10 + i}`)) }));
  return {
    course: { id: 'c', slug: null, title: 'C', category: null },
    sections,
    enrolled: true,
    completedLessons: sections.flatMap((s) => s.lessons.map((l) => l.id)).slice(0, done),
    access: { hasAccess: true, freePreviewLessonIds: [] },
  };
};

describe('mapRows', () => {
  it.each([0, 3, 4, 9, 10, 13, 20])('leaves no gaps and shows every lesson once (%i done)', (done) => {
    const { rows } = mapRows(buildPathModel(course(done)));
    let y = 0;
    for (const r of rows) {
      expect(r.offset).toBe(y);
      expect(r.height).toBeGreaterThan(0);
      y += r.height;
    }
    const shown = rows.flatMap((r) => (r.type === 'land' ? r.nodes.map((n) => n.node.lesson.id) : []));
    expect(shown).toEqual(Array.from({ length: 20 }, (_, i) => `l${i}`));
  });

  it('points at the current lesson, and at nothing when the course is done', () => {
    const at = mapRows(buildPathModel(course(13)));
    const row = at.rows[at.currentRow];
    expect(row.type === 'land' && row.nodes.some((n) => n.node.lesson.id === 'l13' && row.offset + n.y === at.currentY)).toBe(true);
    expect(mapRows(buildPathModel(course(20))).currentY).toBeNull();
  });
});
