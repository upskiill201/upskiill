/** Asked before unsaved changes are thrown away. */
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { color } from '~/theme/tokens';
import { Button } from './Button';
import { Sheet } from './Sheet';
import { Txt } from './Txt';

export function LeaveSheet({ open, line, onStay }: { open: boolean; line: string; onStay: () => void }) {
  return (
    <Sheet open={open} onClose={onStay} label="Leave without saving?">
      <View style={styles.box}>
        <Txt size={26} weight="display" center leading={1.1} accessibilityRole="header">
          Leave without saving?
        </Txt>
        <Txt weight="bold" center color={color.inkSoft}>
          {line}
        </Txt>
        <Button label="Keep editing" onPress={onStay} />
        <Button
          kind="quiet"
          tone={color.wrongInk}
          label="Leave"
          onPress={() => {
            onStay();
            router.back();
          }}
        />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({ box: { gap: 12 } });
