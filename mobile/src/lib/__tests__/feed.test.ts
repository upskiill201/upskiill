import type { FeedItem } from '~/shared/community-types';
import { mixFeed, withGames } from '../feed';
import type { FeedRow } from '../network';

const at = (h: number) => new Date(Date.UTC(2026, 11, 22, h)).toISOString();
const did = (id: string, h: number) => ({ key: id, kind: 'activity', at: 0, card: { id, createdAt: at(h) } }) as unknown as FeedRow;
const said = (id: string, h: number) => ({ post: { id, createdAt: at(h) } }) as unknown as FeedItem;
const keys = (rows: { key: string }[]) => rows.map((r) => r.key).join('');

it('puts the newer card first and keeps each list in its own order', () => {
  expect(keys(mixFeed([did('a', 9), did('b', 5)], [said('x', 7), said('y', 3)]))).toBe('axby');
});
it('never lets one side talk for more than three cards', () => {
  expect(keys(mixFeed([did('a', 9), did('b', 9), did('c', 9), did('d', 9), did('e', 9)], [said('x', 1), said('y', 1)]))).toBe('abcxdey');
});
it('loses nothing when one side is empty', () => {
  expect(keys(mixFeed([], [said('x', 1), said('y', 2)]))).toBe('xy');
  expect(keys(mixFeed([did('a', 1)], []))).toBe('a');
  expect(mixFeed([], [])).toEqual([]);
});
it('seats the squad and duels among the cards', () => {
  expect(withGames(mixFeed([did('a', 9), did('b', 8)], []), ['duels', 'squad']).map((r) => r.key)).toEqual(['a', 'duels', 'b', 'squad']);
  expect(withGames([], ['squad']).map((r) => r.key)).toEqual(['squad']);
});
