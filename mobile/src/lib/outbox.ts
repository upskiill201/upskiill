/**
 * Lessons finished with no connection. The result is kept on the phone and
 * sent when the app next reaches the server. Sending one twice is safe: the
 * server rewards a lesson once.
 */
import { api, ApiError } from './api';
import { storage } from './storage';

const KEY = 'outbox:lessons';

export interface FinishedLesson {
  courseId: string;
  body: { lessonId: string } & Record<string, unknown>;
}

export function readOutbox(): FinishedLesson[] {
  try {
    const list: unknown = JSON.parse(storage.get(KEY) ?? '[]');
    return Array.isArray(list) ? (list as FinishedLesson[]) : [];
  } catch {
    return [];
  }
}

const write = (list: FinishedLesson[]) => storage.set(KEY, JSON.stringify(list));

let held: FinishedLesson[] | null = null;
const current = () => (held ??= readOutbox());

export function keepForLater(item: FinishedLesson): void {
  held = [...current().filter((i) => i.body.lessonId !== item.body.lessonId), item];
  write(held);
}

/** After storage is wiped: keep these, or with nothing given, forget them all. */
export function resetOutbox(keep: FinishedLesson[] = []): void {
  held = keep;
  if (keep.length > 0) write(keep);
}

let sending = false;

/** Sends what's waiting, in order. Resolves to the courses that changed. */
export async function flushOutbox(): Promise<string[]> {
  if (sending || current().length === 0) return [];
  sending = true;
  const changed = new Set<string>();
  try {
    for (const item of [...current()]) {
      try {
        await api(`/api/courses/${item.courseId}/complete-lesson`, { method: 'POST', body: item.body });
      } catch (err) {
        // Still offline, signed out or a server fault: keep it for next time.
        if (!(err instanceof ApiError) || err.status === 401 || err.status === 429 || err.status >= 500) break;
        // Refused for good (the course was removed, access ended): drop it.
      }
      changed.add(item.courseId);
      held = current().filter((i) => i !== item);
      write(held);
    }
  } finally {
    sending = false;
  }
  return [...changed];
}
