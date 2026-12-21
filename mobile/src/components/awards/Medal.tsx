/** A family's medal at one of its levels, drawn from what the server knows. */
import { Award as Drawing } from '~/components/prize/Award';
import { gradeOf, markOf, type Award } from '~/lib/awards';

export function Medal({ award, level = Math.max(1, award.won), size }: { award: Award; /** Left out: the best they have, or the first one to win. */ level?: number; size: number }) {
  const tier = award.tiers[level - 1];
  return <Drawing id={award.id} grade={gradeOf(level, award.tiers.length)} size={size} locked={!tier?.isUnlocked} mark={tier && markOf(award.id, tier.target)} />;
}
