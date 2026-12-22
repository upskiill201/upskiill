/**
 * Tey's chats, made to feel sent and not printed: long messages arrive as a few
 * short texts, each after the time it takes to type, and no two chats in a row
 * open, reply or look the same.
 */
import { bites } from './bites';

/** One message as the texts Tey would really send. */
export const texts = (message: string) => bites(message, 90, 3);

/** Long enough to believe, too short to mind. */
export const typingMs = (text: string, first: boolean) => Math.round(Math.min(1700, Math.max(650, 420 + text.length * 11)) * (first ? 1 : 0.8));

export type Opening = 'typing' | 'knock' | 'missed';
export type Sending = 'tap' | 'compose' | 'flick';
export interface ChatStyle {
  /** Tey starts typing, sends a notification to open, or has already texted. */
  opening: Opening;
  /** The reply goes at a touch, is typed out and sent, or is flicked up. */
  sending: Sending;
  paper: 0 | 1 | 2 | 3;
  /** Which of the learner's messages Tey puts a heart on. */
  love: number;
  /** Where Tey stops typing, thinks, and starts again. */
  rethink: number;
}
const OPENINGS: Opening[] = ['typing', 'knock', 'missed'];
const SENDINGS: Sending[] = ['tap', 'compose', 'flick'];

/** The `n`th chat on this phone: 36 go by before one comes back. */
export function chatStyle(n: number): ChatStyle {
  return {
    opening: OPENINGS[n % 3],
    sending: SENDINGS[(n + Math.floor(n / 3)) % 3],
    paper: (n % 4) as ChatStyle['paper'],
    love: n % 2,
    rethink: 1 + (n % 3),
  };
}

export interface Beat {
  typing: boolean;
  ms: number;
}
/** What happens before Tey's next text: it's delivered, read, then typed. */
export function beatsBefore({ text, first, turn, style }: { text: string; first: boolean; turn: number; style: ChatStyle }): Beat[] {
  if (turn === 0 && style.opening === 'missed') return [{ typing: false, ms: first ? 350 : 260 }];
  const type = typingMs(text, first);
  if (!first) return [{ typing: false, ms: 260 }, { typing: true, ms: type }];
  const read: Beat[] = turn === 0 ? [{ typing: false, ms: 450 }] : [{ typing: false, ms: 320 }, { typing: false, ms: 420 }];
  if (turn === style.rethink) return [...read, { typing: true, ms: 750 }, { typing: false, ms: 520 }, { typing: true, ms: type }];
  return [...read, { typing: true, ms: type }];
}
/** After the last reply there's nothing to type: it's read, and that's the end. */
export const LAST_BEATS: Beat[] = [
  { typing: false, ms: 320 },
  { typing: false, ms: 650 },
];
