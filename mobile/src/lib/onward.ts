/** What follows a lesson: the next open one, and how many today. */
import { buildPathModel } from '@/lib/path/model';
import type { LearningPath } from '~/shared/course-types';
import { unitColor } from '~/theme/tokens';
import { storage } from './storage';

/** The lesson after this one that still needs doing, if their plan opens it. Holds before and after this one is ticked off. */
export function nextOpenLesson(path: LearningPath, lessonId: string): { id: string; title: string; tone: string } | null {
  const flat = buildPathModel(path).units.flatMap((u) => u.nodes.map((n) => ({ ...n, tone: unitColor(u.color) })));
  const done = new Set([...path.completedLessons, ...(path.testedOutLessons ?? [])]);
  const at = flat.findIndex((n) => n.lesson.id === lessonId);
  const next = at < 0 ? undefined : flat.slice(at + 1).find((n) => !done.has(n.lesson.id));
  if (!next || !(path.access.hasAccess || path.access.freePreviewLessonIds.includes(next.lesson.id))) return null;
  return { id: next.lesson.id, title: next.lesson.title, tone: next.tone };
}

const KEY = 'lessonsToday';
/** One more lesson finished today on this phone; says how many that makes. */
export function countLesson(now = new Date()): number {
  const day = now.toDateString();
  const [was, n] = (storage.get(KEY) ?? '').split('|');
  const count = was === day ? Number(n) + 1 : 1;
  storage.set(KEY, `${day}|${count}`);
  return count;
}
