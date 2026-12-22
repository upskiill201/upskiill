/** The posts they kept, newest first. They're on the phone, so there's nothing to wait for. */
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, TopStrip } from '~/components/BackButton';
import { PostCard } from '~/components/community/PostCard';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { useHidden } from '~/lib/network';
import { useSaved } from '~/lib/saved';
import { color } from '~/theme/tokens';

export default function Saved() {
  const insets = useSafeAreaInsets();
  const hidden = useHidden();
  const list = useSaved().filter((s) => !hidden.has(s.post.author.id));
  return (
    <View style={styles.page}>
      <FlatList
        data={list}
        keyExtractor={(s) => s.post.id}
        renderItem={({ item }) => <PostCard post={item.post} from={item.community.name || null} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.body, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 24 }]}
        ListHeaderComponent={
          <Txt size={30} weight="display" leading={1.1} accessibilityRole="header" style={styles.title}>
            Saved
          </Txt>
        }
        ListEmptyComponent={<TeySays act="read" lineKey="none" line="Nothing here yet. Tap Save on a post, and I'll keep it for you." />}
      />
      <TopStrip />
      <BackButton />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20 },
  title: { marginBottom: 14 },
});
