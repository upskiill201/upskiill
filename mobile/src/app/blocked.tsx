/** Everyone you've blocked, and the way back. */
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '~/components/BackButton';
import { PersonRow, Problem } from '~/components/friends/Bits';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { Skeleton } from '~/components/Skeleton';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { useBlocks, useFriendActions, useTry } from '~/lib/network';
import { color } from '~/theme/tokens';

export default function Blocked() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate } = useBlocks();
  const { unblock } = useFriendActions();
  const { busy, problem, run } = useTry();
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={[styles.body, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}>
        <Txt size={26} weight="display" center leading={1.6} accessibilityRole="header">
          Blocked people
        </Txt>
        <Problem>{problem}</Problem>
        {!data ? (
          error ? (
            <LoadFailed line="I couldn't load this. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : (
            <Skeleton height={60} radius={20} />
          )
        ) : data.people.length === 0 ? (
          <TeySays pose="waving" lineKey="none" line="Nobody here. If someone is unkind, tap the three dots on what they wrote, and you can block them." />
        ) : (
          data.people.map((p) => (
            <PersonRow key={p.id} who={p}>
              <Pill quiet label="Unblock" says={`Unblock ${p.name}`} busy={busy === p.id} onPress={() => void run(p.id, () => unblock(p.id))} />
            </PersonRow>
          ))
        )}
      </ScrollView>
      <BackButton />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, gap: 12 },
});
