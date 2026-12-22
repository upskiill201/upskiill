/** The big-moment stage: one clean colour, nothing moving behind the moment (founder, 2026-12-21: no stripes). */
import { use, useState, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { coatOn } from '~/components/mascot/palette';
import { TeyCoat, type Act } from '~/components/Tey';
import { Backdrop } from '~/components/wear/Backdrop';
import { dusk } from '~/theme/tokens';
import { TeyLine, useSmall } from './Glory';
import { Inset, Struck } from './parts';

const PAD = 24;

interface StageProps {
  tone: string;
  /** Kept so callers needn't change: there's no light to place any more. */
  at?: number;
  /** A backdrop from the shop, in place of the rays. */
  place?: string;
  /** Tey's words, beside him above the button. */
  says?: { line: string; act?: Act; wait?: number };
  children: ReactNode;
  footer?: ReactNode;
  /** A small action in the top corner, out of the way of the moment (Share). */
  corner?: ReactNode;
}

export function Stage({ tone, place, says, children, footer, corner }: StageProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const small = useSmall();
  const struck = use(Struck);
  const [hard] = useState(struck);
  const dark = place ? dusk(tone) : tone;
  return (
    <Animated.View entering={hard ? undefined : FadeIn.duration(220)} style={[styles.stage, { backgroundColor: dark, paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }]}>
      <View style={[StyleSheet.absoluteFill, styles.clip]}>
        {place ? (
          <>
            <Backdrop art={place} height={height * 0.72} />
            <Svg style={StyleSheet.absoluteFill} width={width} height={height}>
              <Defs>
                <LinearGradient id="stageFloor" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0.24" stopColor={dark} stopOpacity={0} />
                  <Stop offset="0.54" stopColor={dark} />
                </LinearGradient>
              </Defs>
              <Rect width={width} height={height} fill="url(#stageFloor)" />
            </Svg>
          </>
        ) : null}
      </View>
      <TeyCoat coat={coatOn(dark)}>
        <Inset value={{ x: PAD, y: insets.top + 12 }}>
          <View style={[styles.middle, small && styles.snug]}>{children}</View>
        </Inset>
        {says && <TeyLine {...says} />}
      </TeyCoat>
      {footer}
      {corner && <View style={[styles.corner, { top: insets.top + 10 }]}>{corner}</View>}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, paddingHorizontal: PAD },
  clip: { overflow: 'hidden', pointerEvents: 'none' },
  snug: { gap: 8 },
  corner: { position: 'absolute', right: 16 },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
});
