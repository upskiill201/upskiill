/** A card that rises from the bottom. Drag it down or tap outside to close. */
import { useEffect, useRef, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { play } from '~/lib/sounds';
import { color, radius } from '~/theme/tokens';

interface SheetProps {
  open: boolean;
  /** Leave out for a sheet the learner has to answer. */
  onClose?: () => void;
  label: string;
  tone?: string;
  children: ReactNode;
}

const SPRING = { damping: 24, stiffness: 320, mass: 0.8 } as const;

export function Sheet({ open, ...rest }: SheetProps) {
  return (
    <Modal visible={open} transparent animationType="none" statusBarTranslucent onRequestClose={rest.onClose}>
      {open && <SheetBody {...rest} />}
    </Modal>
  );
}

function SheetBody({ onClose, label, tone = color.white, children }: Omit<SheetProps, 'open'>) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const y = useSharedValue(height * 0.5);
  const drag = useRef({ y: 0, t: 0 });

  useEffect(() => {
    play('sheetOpen');
    y.set(withSpring(0, SPRING));
  }, [y]);
  const rise = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));

  const close = () => {
    if (!onClose) return;
    play('sheetClose');
    y.set(
      withTiming(height * 0.6, { duration: 150 }, (done) => {
        if (done) scheduleOnRN(onClose);
      }),
    );
  };

  return (
    <View style={styles.root} accessibilityViewIsModal accessibilityLabel={label}>
      <Animated.View entering={FadeIn.duration(140)} style={[StyleSheet.absoluteFill, { backgroundColor: color.scrim }]}>
        <Pressable style={styles.fill} accessibilityRole="button" accessibilityLabel="Close" disabled={!onClose} onPress={close} />
      </Animated.View>
      <Animated.View style={[styles.sheet, { backgroundColor: tone, paddingBottom: insets.bottom + 40, marginBottom: -24, maxHeight: height * 0.86 }, rise]}>
        {onClose && (
          <View
            style={styles.grip}
            onStartShouldSetResponder={() => true}
            onResponderGrant={(e) => {
              drag.current = { y: e.nativeEvent.pageY, t: e.nativeEvent.timestamp };
            }}
            onResponderMove={(e) => {
              y.set(Math.max(0, e.nativeEvent.pageY - drag.current.y));
            }}
            onResponderRelease={(e) => {
              const dy = e.nativeEvent.pageY - drag.current.y;
              const speed = dy / Math.max(1, e.nativeEvent.timestamp - drag.current.t);
              if (dy > 90 || speed > 0.8) close();
              else y.set(withSpring(0, SPRING));
            }}
          >
            <View style={styles.handle} />
          </View>
        )}
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  fill: { flex: 1 },
  // The extra 24 below the screen edge hides the spring's overshoot.
  sheet: { borderTopLeftRadius: radius.card + 4, borderTopRightRadius: radius.card + 4, paddingHorizontal: 24, paddingTop: 20 },
  grip: { height: 32, marginTop: -20, alignItems: 'center', justifyContent: 'center' },
  handle: { width: 40, height: 5, borderRadius: 3, backgroundColor: color.borderStrong },
});
