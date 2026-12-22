/** One feed out of three: what friends did, what communities are saying, and your own old questions. */
import type { FeedItem } from '~/shared/community-types';
import type { FeedRow } from './network';

export type HomeRow = FeedRow | { key: string; kind: 'post'; item: FeedItem } | { key: 'squad'; kind: 'squad' } | { key: 'duels'; kind: 'duels' };

/** After this many of one kind it's the other's turn, however new they are. */
const RUN = 3;

/**
 * The server has already put each list in its best order, so that order is
 * kept: this only decides, one card at a time, whose turn it is. The newer
 * one goes first, and neither side may talk for too long.
 */
export function mixFeed(friends: FeedRow[], posts: FeedItem[]): HomeRow[] {
  const out: HomeRow[] = [];
  let [f, p, run] = [0, 0, 0];
  let last: 'friend' | 'post' | null = null;
  while (f < friends.length || p < posts.length) {
    const row = friends[f];
    const item = posts[p];
    // Your own question comes where its list put it.
    const friendNewer = !item || (row && (row.kind === 'review' || Date.parse(row.card.createdAt) >= Date.parse(item.post.createdAt)));
    let turn: 'friend' | 'post' = row && friendNewer ? 'friend' : 'post';
    if (run >= RUN && turn === last && row && item) turn = turn === 'friend' ? 'post' : 'friend';
    run = turn === last ? run + 1 : 1;
    last = turn;
    if (turn === 'friend') {
      out.push(row);
      f++;
    } else {
      out.push({ key: item.post.id, kind: 'post', item });
      p++;
    }
  }
  return out;
}

/** The squad and the duels sit among the cards, so the feed itself starts right under the fire. */
export function withGames(rows: HomeRow[], games: ('squad' | 'duels')[]): HomeRow[] {
  const out = [...rows];
  games.forEach((g, i) => out.splice(Math.min(1 + i * 4, out.length), 0, { key: g, kind: g } as HomeRow));
  return out;
}
