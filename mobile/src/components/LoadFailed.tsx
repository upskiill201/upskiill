/** Something didn't load: Tey says so, and one button asks again. */
import { StyleSheet, View } from 'react-native';
import { Button } from './Button';
import { TeySays } from './Tey';

export function LoadFailed({ line, busy, onRetry }: { line: string; busy: boolean; onRetry: () => void }) {
  return (
    <View style={styles.box} accessibilityLiveRegion="polite">
      <TeySays pose="thinking" lineKey="failed" line={line} />
      <Button label="Try again" busy={busy} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { gap: 16, paddingVertical: 12 } });
