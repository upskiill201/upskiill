/** One learner on the board. */
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { BoardRow } from '@/lib/leaderboard/leagueClimb';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { RankMedal } from '~/components/prize/Honors';
import { Trophy } from '~/components/prize/Trophy';
import { Txt } from '~/components/Txt';
import { color } from '~/theme/tokens';

export const ROW_H = 68;

export function Rank({ rank, tone = color.textSecondary }: { rank: number; tone?: string }) {
  if (rank <= 3)
    return (
      <View style={styles.rank}>
        <RankMedal rank={rank as 1 | 2 | 3} size={40} />
      </View>
    );
  return (
    <View style={styles.rank}>
      <Txt size={17} weight="display" leading={1.25} color={tone} maxFontSizeMultiplier={1.1}>
        {rank}
      </Txt>
    </View>
  );
}

export const Row = memo(function Row({ row, zone, was, showLeague, frame, glass }: { row: BoardRow; zone: 'up' | 'down' | null; /** Their rank last time. */ was?: number; /** A shared board mixes leagues. */ showLeague?: boolean; frame?: string | null; /** On a celebration stage: light on dark. */ glass?: boolean }) {
  const moved = was === undefined ? 0 : was - row.rank;
  const ink = glass ? (row.isMe ? color.ink : color.white) : row.isMe ? color.brandDeep : null;
  const tone = glass && ink ? ink : zone === 'up' ? color.correctInk : zone === 'down' ? color.wrongInk : color.textSecondary;
  return (
    <View
      style={[styles.row, row.isMe && styles.me, glass && (row.isMe ? styles.gold : styles.glass)]}
      accessible
      accessibilityLabel={`Number ${row.rank}, ${row.isMe ? 'you' : row.name}, ${row.weeklyXp} XP${moved > 0 ? `, up ${moved}` : moved < 0 ? `, down ${-moved}` : ''}`}
    >
      <Rank rank={row.rank} tone={tone} />
      <Face userId={row.userId} url={row.avatarUrl} size={46} frame={frame} />
      <Txt size={16.5} weight="heavy" numberOfLines={1} style={styles.name} color={ink ?? color.ink} maxFontSizeMultiplier={1.2}>
        {row.isMe ? 'You' : row.name}
      </Txt>
      {showLeague && row.league && <Trophy tier={row.league} size={30} />}
      {moved !== 0 && (
        <View style={styles.moved}>
          <Glyph name={moved > 0 ? 'chevronUp' : 'chevronDown'} size={14} strokeWidth={4} color={moved > 0 ? color.correctInk : color.wrongInk} />
          <Txt size={13} weight="heavy" color={moved > 0 ? color.correctInk : color.wrongInk} maxFontSizeMultiplier={1.1}>
            {Math.abs(moved)}
          </Txt>
        </View>
      )}
      <Txt size={15} weight="heavy" color={ink ?? color.textSecondary} maxFontSizeMultiplier={1.15}>
        {row.weeklyXp.toLocaleString()} XP
      </Txt>
    </View>
  );
});

const styles = StyleSheet.create({
  row: { height: ROW_H, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, borderRadius: 22, backgroundColor: color.white },
  me: { backgroundColor: color.selectBg },
  glass: { backgroundColor: 'rgba(255, 255, 255, 0.14)' },
  gold: { backgroundColor: color.gold, borderBottomWidth: 4, borderBottomColor: color.goldDark },
  rank: { width: 36, height: 40, alignItems: 'center', justifyContent: 'center' },
  name: { flex: 1 },
  moved: { flexDirection: 'row', alignItems: 'center', gap: 1 },
});
