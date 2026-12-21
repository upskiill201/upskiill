/**
 * The map is the surface of a small world. Rows near the top roll over the
 * horizon as if drawn on a globe seen from above: they shorten (a sphere's
 * orthographic projection, R·sin(d/R)) and fade into the sky; at the bottom
 * the ground curves gently away. The middle of the screen stays flat, so the
 * lesson you're looking at never bends.
 *
 * Every row is moved by its own top and bottom edge, so rows always meet:
 * the warp is a smooth curve cut into the map's thin rows.
 */
import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

/** From the list's top: where the flat ground begins, and the globe's radius above it. */
export const FLAT_TOP = 150;
const R_TOP = 118;
/** The horizon: everything above it has rolled out of sight. */
export const HORIZON = FLAT_TOP - R_TOP;
/** From the list's bottom: a gentler curve. */
const FLAT_BOTTOM = 120;
const R_BOTTOM = 260;

/** Where a point `u` px from the list's top is drawn. */
export function warp(u: number, h: number): number {
  'worklet';
  if (u < FLAT_TOP) {
    const a = Math.min((FLAT_TOP - u) / R_TOP, Math.PI / 2);
    return FLAT_TOP - R_TOP * Math.sin(a);
  }
  const b = h - FLAT_BOTTOM;
  if (u > b) {
    const a = Math.min((u - b) / R_BOTTOM, Math.PI / 2);
    return b + R_BOTTOM * Math.sin(a);
  }
  return u;
}

/** One map row, bent to the world under it. */
export function Curved({ offset, height, scroll, view, children }: { offset: number; height: number; scroll: SharedValue<number>; view: SharedValue<number>; children: ReactNode }) {
  const look = useAnimatedStyle(() => {
    const h = view.get();
    const top = offset - scroll.get();
    if (h <= 0 || (top > FLAT_TOP && top + height < h - FLAT_BOTTOM)) return { opacity: 1, transform: [{ translateY: 0 }, { scaleY: 1 }, { scaleX: 1 }] };
    const a = warp(top, h);
    const b = warp(top + height, h);
    const s = Math.max(0.0001, (b - a) / height);
    // Toward the horizon the ground thins into the sky.
    const mid = (a + b) / 2;
    const haze = mid < FLAT_TOP ? Math.max(0, Math.min(1, (mid - HORIZON) / (FLAT_TOP - HORIZON))) : 1;
    // and draws in at the sides, so the land is the top of a ball.
    const k = mid < FLAT_TOP ? 0.9 + 0.1 * Math.max(0, Math.min(1, s)) : 1;
    return { opacity: haze, transform: [{ translateY: a - top }, { scaleY: s }, { scaleX: k }] };
  });
  return <Animated.View style={[styles.row, { height }, look]}>{children}</Animated.View>;
}

/** The top of the map fades to the page, so lessons roll away softly instead of being cut off. */
export function TopFade({ width, color: page }: { width: number; color: string }) {
  const h = FLAT_TOP - 30;
  return (
    <View pointerEvents="none" style={[styles.horizon, { height: h }]}>
      <Svg width={width} height={h}>
        <Defs>
          <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={page} stopOpacity={1} />
            <Stop offset="0.3" stopColor={page} stopOpacity={0.85} />
            <Stop offset="1" stopColor={page} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <Rect width={width} height={h} fill="url(#fade)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { transformOrigin: 'top', overflow: 'visible' },
  horizon: { position: 'absolute', left: 0, right: 0, top: 0 },
});
