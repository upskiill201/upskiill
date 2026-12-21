/** The strip of Tey's world a page opens with, and the white page that overlaps it. */
import type { ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isDark, skyNow, type SkyTime } from '~/theme/sky';
import { color } from '~/theme/tokens';
import { Backdrop, hasBackdrop } from './wear/Backdrop';
import { Hills, LAND_H, LAND_W } from './world/Hills';
import { Sky } from './world/Sky';

export function Scene({ height, time = skyNow(), backdrop, children }: { height: number; time?: SkyTime; /** A place the learner bought, instead of Tey's world. */ backdrop?: string | null; children?: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const pan = useSharedValue(1);
  const scale = width / LAND_W;
  return (
    <View style={[styles.scene, { height: height + insets.top }]}>
      {hasBackdrop(backdrop) ? (
        <View style={styles.place}>
          <Backdrop art={backdrop} height={height + insets.top} />
        </View>
      ) : (
        <>
          <Sky time={time} />
          <View style={[styles.land, { height: LAND_H * scale }]}>
            <Hills dark={isDark(time)} pan={pan} scale={scale} />
          </View>
        </>
      )}
      {children}
    </View>
  );
}

/** Goes right under a Scene. */
export const page = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.white },
  body: { marginTop: -34, borderTopLeftRadius: 34, borderTopRightRadius: 34, backgroundColor: color.white, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 32, gap: 16 },
});

const styles = StyleSheet.create({
  scene: { overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end' },
  // Its ground shows above the page that overlaps the scene.
  place: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 20 },
  land: { position: 'absolute', bottom: 0, left: 0 },
});
