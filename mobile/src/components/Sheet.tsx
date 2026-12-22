/** A card that rises from the bottom. Drag it down or tap outside to close. */
import { useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { play } from '~/lib/sounds';
import { color, radius } from '~/theme/tokens';

interface SheetProps {
  open: boolean;
  /** Leave out for a sheet the learner has to answer. */
  onClose?: () => void;
  /** Android's back button on a sheet that can't be closed: the same as its one way out. */
  onBack?: () => void;
  label: string;
  tone?: string;
  children: ReactNode;
}

const SPRING = { damping: 24, stiffness: 320, mass: 0.8 } as const;

export function Sheet({ open, onBack, ...rest }: SheetProps) {
  // Android's back button: the sheet slides away as if it had been dragged down.
  const slideAway = useRef<() => void>(null);
  return (
    <Modal visible={open} transparent animationType="none" statusBarTranslucent onRequestClose={() => (onBack ?? slideAway.current)?.()}>
      {open && <SheetBody {...rest} ref={slideAway} />}
    </Modal>
  );
}

function SheetBody({ onClose, label, tone = color.white, children, ref }: Omit<SheetProps, 'open' | 'onBack'> & { ref: Ref<() => void> }) {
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
  useImperativeHandle(ref, () => close);

  return (
    <KeyboardAvoidingView behavior="padding" enabled={Platform.OS === 'android'} style={styles.root} accessibilityViewIsModal accessibilityLabel={label}>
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
    </KeyboardAvoidingView>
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
