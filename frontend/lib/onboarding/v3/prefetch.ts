/**
 * The taste of lesson 1 and the placement test, fetched ahead (founder,
 * 2026-10-27: the wait before the lesson was where people dropped out).
 * Onboarding asks for both as soon as it knows the course, a dozen screens
 * before either opens, so the loader rarely shows at all. One request per
 * course per page load; a failed one is forgotten, so "Try again" refetches.
 */

import type { ScopedMutator } from 'swr';
import type { PlacementTest } from '@/lib/path/testOut';
import { NETWORK_KEYS, type CohortPayload } from '@/lib/network';
import { fetcher } from '@/lib/swr';
import type { CatalogCourse } from './catalog';
import { TASTE_BEFORE_PAYWALL } from './flow';

export type FirstLessonPayload = { lesson: Record<string, unknown> & { id: string } };

const lessons = new Map<string, Promise<FirstLessonPayload>>();
const tests = new Map<string, Promise<{ test: PlacementTest }>>();

function once<T>(cache: Map<string, Promise<T>>, key: string, url: string): Promise<T> {
  let p = cache.get(key);
  if (!p) {
    p = fetch(url).then((r) => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(String(r.status)))));
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}

export function firstLessonOf(courseId: string) {
  return once(lessons, courseId, `/api/onboarding-flow/courses/${courseId}/first-lesson`);
}

export function placementOf(courseId: string) {
  return once(tests, courseId, `/api/onboarding-flow/courses/${courseId}/placement`);
}

/** Image files a lesson's cards show, wherever they sit in its blocks. */
const IMAGE_URL = /^(https?:\/\/|\/)[^\s"']+\.(png|jpe?g|webp|gif|svg|avif)(\?[^\s"']*)?$/i;
function imagesIn(v: unknown, out: Set<string>, depth = 0) {
  if (depth > 8 || out.size >= 24) return;
  if (typeof v === 'string') {
    if (IMAGE_URL.test(v)) out.add(v);
  } else if (Array.isArray(v)) {
    for (const x of v) imagesIn(x, out, depth + 1);
  } else if (v && typeof v === 'object') {
    for (const x of Object.values(v)) imagesIn(x, out, depth + 1);
  }
}

const warmedImages = new Set<string>();
function warmLessonImages(payload: FirstLessonPayload) {
  if (typeof window === 'undefined') return;
  let blocks: unknown = payload.lesson.contentBlocks;
  if (typeof blocks === 'string') {
    try {
      blocks = JSON.parse(blocks);
    } catch {
      return;
    }
  }
  // The taste plays Learn and the first questions: those are the ones to warm.
  const b = (blocks ?? {}) as Record<string, unknown>;
  const urls = new Set<string>();
  imagesIn(b.learn, urls);
  imagesIn(b.apply, urls);
  for (const u of urls) {
    if (warmedImages.has(u)) continue;
    warmedImages.add(u);
    const img = new window.Image();
    img.decoding = 'async';
    img.src = u;
  }
}

/**
 * Warm what comes after the questions, as soon as the course is known (a
 * dozen screens ahead), so neither ever shows a loader (founder, 2026-12-10:
 * "it must not stay loading, or people leave"):
 *  - lesson 1 for the taste (founder brought it back 2026-12-10), and the
 *    pictures on its cards;
 *  - the placement test, for people who say they know some.
 */
export function prefetchStart(course: Pick<CatalogCourse, 'id' | 'placement'>) {
  if (TASTE_BEFORE_PAYWALL) {
    firstLessonOf(course.id)
      .then(warmLessonImages)
      .catch(() => undefined);
  }
  if (course.placement) placementOf(course.id).catch(() => undefined);
}

/**
 * The gift chest's Rive engine (~1.9 MB wasm, from Rive's CDN) and its .riv
 * file (~0.5 MB) used to start downloading only when the chest screen opened,
 * so the chest sat blank for seconds (founder, 2026-12-04). Warmed a few
 * screens ahead instead; the browser cache serves the chest when it mounts.
 */
let chestWarm = false;
export function prefetchChest() {
  if (chestWarm || typeof window === 'undefined') return;
  chestWarm = true;
  fetch('/Rive/treasure_chest.riv').catch(() => {
    chestWarm = false;
  });
  import('@rive-app/react-canvas')
    .then(({ RuntimeLoader }) => RuntimeLoader.awaitInstance())
    .catch(() => undefined);
}

/**
 * "Meet your class", fetched while the learner picks a character (founder,
 * 2026-12-13: the class screen sat loading). Takes the provider-bound
 * `mutate` from useSWRConfig: the app's SWR cache is a custom persisted
 * provider, which the global `mutate` and `preload` never reach. Once per
 * page load; a failed fetch is forgotten so the screen's own fetch retries.
 */
let cohortWarm = false;
export function prefetchCohort(mutate: ScopedMutator, again = false) {
  if ((cohortWarm && !again) || typeof window === 'undefined') return;
  cohortWarm = true;
  mutate(NETWORK_KEYS.cohort, fetcher<CohortPayload>(NETWORK_KEYS.cohort), { revalidate: false }).catch(() => {
    cohortWarm = false;
  });
}
