import type { Activity, Buddies, Buddy, Feed, Review } from '~/shared/network-types';
import { ApiError } from '../api';
import { lockedFrom, piecesOf, tally } from '../community';
import { ago, buddyLine, didWhat, duelEnd, feedRows, fireLine, fireSize, squadCode } from '../network';

const card = (id: string, who = 'a', more: Partial<Activity> = {}) => ({ id, type: 'LESSON_COMPLETED', lessonCount: 1, author: { id: who }, ...more }) as Activity;
const buddy = (name: string, learnedToday: boolean, more: Partial<Buddy> = {}): Buddy => ({ id: name, name, avatar: null, streak: 3, streakTogether: 0, learnedToday, nudgedToday: false, canNudge: !learnedToday, ...more });
const camp = (buddies: Buddy[], meLearnedToday: boolean): Buddies => ({ buddies, incoming: [], outgoing: [], max: 5, meLearnedToday });

describe('friends', () => {
  it('slots your own questions between friends, and hides who you blocked', () => {
    const feed = { items: [card('1'), card('2', 'bad'), card('3'), card('4')], reviews: [{ id: 'q' } as Review, { id: 'r' } as Review], hasNetwork: true } as Feed;
    expect(feedRows(feed, new Set(['bad'])).map((r) => r.key)).toEqual(['1', '3', 'review-q', '4', 'review-r']);
    expect(feedRows(undefined, new Set())).toEqual([]);
  });

  it('grows the fire with everyone who learned', () => {
    expect(fireSize(undefined)).toBeCloseTo(0.2);
    expect(fireSize(camp([], true))).toBeCloseTo(1);
    expect(fireSize(camp([buddy('Ana', true), buddy('Ben', false), buddy('Cy', false)], false))).toBeCloseTo(0.4);
    expect(fireLine(camp([buddy('Ana Cruz', false), buddy('Ben', true)], true))).toBe('Only Ana is missing.');
    expect(fireLine(camp([buddy('Ana', true)], false))).toContain('but you');
    expect(fireLine(camp([buddy('Ana', false)], false))).toContain('nearly out');
  });

  it('says what is true about a buddy', () => {
    expect(buddyLine(buddy('Ana Cruz', false, { streakTogether: 1 }))).toBe("Ana hasn't learned today. Your 1 day together is at risk.");
    expect(buddyLine(buddy('Ana', false, { nudgedToday: true }))).toContain('nudged');
    expect(buddyLine(buddy('Ana', true, { live: true, liveLesson: 'Loops' }))).toBe('In a lesson right now: Loops.');
  });

  it('knows who won a duel, and when nobody has yet', () => {
    expect(duelEnd({ status: 'DONE', myScore: 4, theirScore: 2 })).toBe('won');
    expect(duelEnd({ status: 'DONE', myScore: 2, theirScore: 2 })).toBe('tied');
    expect(duelEnd({ status: 'DONE', myScore: 0, theirScore: 2 })).toBe('lost');
    expect(duelEnd({ status: 'OPPONENT_TURN', myScore: 4, theirScore: null })).toBe('waiting');
    expect(duelEnd({ status: 'EXPIRED', myScore: 4, theirScore: null })).toBe('over');
  });

  it('finds a squad code in a link or on its own', () => {
    expect(squadCode('https://www.teyro.app/dashboard/network?squad=NIGHT7&x=1')).toBe('NIGHT7');
    expect(squadCode(' night7 ')).toBe('night7');
  });

  it('words', () => {
    expect(didWhat(card('1', 'a', { lessonCount: 3 }))).toBe('finished 3 lessons');
    const now = Date.parse('2026-12-17T12:00:00Z');
    expect(ago('2026-12-17T11:59:40Z', now)).toBe('just now');
    expect(ago('2026-12-15T12:00:00Z', now)).toBe('2d ago');
  });
});

describe('community', () => {
  it('reads the lock, and only the lock', () => {
    const e = new ApiError('x', 403, { error: { code: 'COMMUNITY_LOCKED' }, reason: 'PLAN', topic: 'coding', communityName: 'Coding', memberCount: 40 });
    expect(lockedFrom(e)).toEqual({ reason: 'PLAN', topic: 'coding', name: 'Coding', members: 40 });
    expect(lockedFrom(new ApiError('x', 403, { error: { code: 'FORBIDDEN' } }))).toBeNull();
    expect(lockedFrom(new Error('x'))).toBeNull();
  });

  it('splits words, people and links', () => {
    expect(piecesOf('Thanks [Ana Cruz](mention:a-1)! See https://a.co/x.')).toEqual([{ text: 'Thanks ' }, { text: '@Ana Cruz', mention: 'a-1' }, { text: '! See ' }, { text: 'https://a.co/x', link: 'https://a.co/x' }, { text: '.' }]);
    expect(piecesOf('plain')).toEqual([{ text: 'plain' }]);
  });

  it('counts votes, and an empty poll has no winner', () => {
    const poll = (a: number, b: number) => ({ myOptionId: null, options: [{ id: 'a', text: 'A', voteCount: a }, { id: 'b', text: 'B', voteCount: b }] });
    expect(tally(poll(3, 1)).map((o) => [o.part, o.ahead])).toEqual([[0.75, true], [0.25, false]]);
    expect(tally(poll(0, 0)).some((o) => o.ahead || o.part)).toBe(false);
  });
});
