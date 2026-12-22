import type { ArtName } from '@/components/art/Art';
import { SUBJECTS } from './subjects';

/**
 * The drawing for a topic's community (backend community-topics.ts: the
 * website's subjects plus a catch-all, "skills").
 */
export function topicArt(topic: string | null | undefined): ArtName {
  return SUBJECTS.find((s) => s.id === topic)?.art ?? 'people';
}
