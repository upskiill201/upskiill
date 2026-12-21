/** Who has been helping: your level, and the week's board. */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Bar } from '~/components/Bar';
import { PersonRow, Switch } from '~/components/friends/Bits';
import { Rank } from '~/components/league/Row';
import { LoadFailed } from '~/components/LoadFailed';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { countOf, useBoards } from '~/lib/community';
import { useHidden } from '~/lib/network';
import { color, tint } from '~/theme/tokens';

type Span = 'weekly' | 'allTime';

export function Helpers({ communityId, myId }: { communityId: string; myId?: string }) {
  const { data, error, isValidating, mutate } = useBoards(communityId);
  const hidden = useHidden();
  const [span, setSpan] = useState<Span>('weekly');
  if (!data)
    return error ? (
      <LoadFailed line="I couldn't find the helpers. Try again?" busy={isValidating} onRetry={() => void mutate()} />
    ) : (
      <View style={styles.box} accessible accessibilityLabel="Loading the helpers">
        <Skeleton height={110} radius={26} />
        <Skeleton height={64} radius={20} />
        <Skeleton height={64} radius={20} />
      </View>
    );
  const { me } = data;
  const rows = data[span].entries.filter((e) => !hidden.has(e.userId));
  return (
    <View style={styles.box}>
      <View style={styles.level}>
        <Txt size={24} weight="display" leading={1.15}>
          Level {me.level}: {me.levelName}
        </Txt>
        <Bar value={me.levelProgress} tone={color.purple} height={18} back={color.white} />
        <Txt size={14.5} weight="bold" color={color.inkSoft}>
          {me.pointsToNextLevel === null ? 'The top level. Wow.' : `${countOf(me.pointsToNextLevel, 'point')} to the next level. Likes on your posts and answers count.`}
        </Txt>
      </View>
      <Switch
        tone={color.purple}
        options={[
          { id: 'weekly', label: 'This week' },
          { id: 'allTime', label: 'All time' },
        ]}
        value={span}
        onChange={setSpan}
      />
      {rows.length === 0 ? (
        <TeySays pose="pointing" lineKey={span} line="Nobody is on the board yet. One good answer puts you at the top!" />
      ) : (
        <View>
          {rows.map((e) => (
            <View key={e.userId} style={styles.row}>
              <Rank rank={e.rank} />
              <View style={styles.flex}>
                <PersonRow size={46} who={{ id: e.userId, name: e.userId === myId ? 'You' : e.fullName, avatar: e.avatarUrl }} line={e.isCreator ? 'Teacher' : null}>
                  <Txt size={17} weight="display" leading={1.25} color={e.userId === myId ? color.brandDeep : color.textSecondary} accessibilityLabel={countOf(e.points, 'point')}>
                    {e.points}
                  </Txt>
                </PersonRow>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  box: { gap: 14 },
  level: { gap: 9, borderRadius: 26, backgroundColor: tint(color.purple, 14), padding: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
