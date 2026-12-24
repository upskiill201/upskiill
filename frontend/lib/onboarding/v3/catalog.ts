/**
 * The onboarding course catalog (GET /onboarding-flow/catalog): every course
 * a newcomer can start, with its real first lesson, from the live database.
 * Categories are derived from it, so a category with no course never shows.
 */

export interface CatalogCourse {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string | null;
  thumbnailUrl: string | null;
  isOriginal: boolean;
  chapterOneLessons: number;
  chapterOneMinutes: number;
  totalLessons: number;
  /** Chapters with at least one published lesson. */
  chapters: number;
  /** Offers the placement test ("I already know some"). */
  placement: boolean;
  firstLesson: { id: string; title: string; durationMinutes: number; exercises: number };
  /** The value story, from the course's own fields (lib/onboarding/v3/value.ts). Optional: older servers don't send them. */
  subtitle?: string | null;
  endOutcome?: string | null;
  outcomes?: string[];
  skills?: string[];
  realOutputs?: string[];
  totalMinutes?: number;
  chapterGoals?: { title: string; goal: string | null }[];
}

let cache: Promise<CatalogCourse[]> | null = null;

export function fetchCatalog(): Promise<CatalogCourse[]> {
  if (!cache) {
    cache = fetch('/api/onboarding-flow/catalog')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .catch((err) => {
        cache = null;
        throw err;
      });
  }
  return cache;
}
