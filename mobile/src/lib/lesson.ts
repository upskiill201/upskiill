/** Lesson content as the native player wants it, read with the website's own rules. */
import type { Exercise } from '@/lib/lesson/blocks';
import type { LessonContent } from '@/lib/lesson/content';
import { learnCards, type LearnCard } from '@/lib/lesson/learnCards';
import { warm } from './code/runner';
import { splitReading, type HtmlNode } from './html';

/** The website's cards, except that text arrives already parsed. */
export type Card = Exclude<LearnCard, { kind: 'text' }> | { kind: 'text'; nodes: HtmlNode[] };

export function cardsFor(learn: LessonContent['learn']): Card[] {
  // Without a browser's DOM the shared code leaves long text whole; cut it here.
  return learnCards(learn).flatMap((c): Card[] => (c.kind === 'text' ? splitReading(c.html).map((nodes) => ({ kind: 'text', nodes })) : [c]));
}

/** Cards that ask for something before Continue opens. */
export function needsDoing(card: Card): boolean {
  switch (card.kind) {
    case 'story':
      return card.choice !== undefined;
    case 'video':
    case 'check':
    case 'chat':
    case 'steps':
    case 'explore':
    case 'myth':
    case 'promptLab':
    case 'statement':
    case 'tryIt':
      return true;
    default:
      return false;
  }
}

/** Starts the code engines a lesson will need, so its first Run is quick. */
export function warmEngines(cards: Card[], exercises: Exercise[]): void {
  for (const c of cards) if (c.kind === 'tryIt') warm(c.language ?? 'python', c.code);
  for (const e of exercises) if (e.kind === 'writeCode') warm(e.language, e.solution);
}

/** Pictures to fetch while the learner reads, so none pops in late. */
export function imagesIn(cards: Card[]): string[] {
  return cards.flatMap((c) => (c.kind === 'image' ? [c.url] : []));
}
