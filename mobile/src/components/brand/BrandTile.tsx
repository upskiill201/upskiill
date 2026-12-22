/** A rounded tile with a brand's own mark on it, for "How did you hear about Teyro?". */
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { color } from '~/theme/tokens';
import { BRAND_PATHS } from './paths';

const LOOK: Record<string, { bg: string | 'gram'; fg: string; ring?: boolean }> = {
  tiktok: { bg: color.ink, fg: color.white },
  instagram: { bg: 'gram', fg: color.white },
  youtube: { bg: color.wrong, fg: color.white },
  google: { bg: color.white, fg: color.brand, ring: true },
  linkedin: { bg: color.brandDeep, fg: color.white },
  'app-store': { bg: color.brand, fg: color.white },
  'google-play': { bg: color.white, fg: color.correctDark, ring: true },
  x: { bg: color.black, fg: color.white },
};

export const hasBrand = (id: string) => id in LOOK;

export function BrandTile({ id: asked, size = 52 }: { id: string; size?: number }) {
  const id = asked === 'app-store' && Platform.OS === 'android' ? 'google-play' : asked;
  const look = LOOK[id];
  const mark = BRAND_PATHS[id];
  if (!look || !mark) return null;
  const [, , w, h] = mark.vb.split(' ').map(Number);
  const scale = (size * 0.52) / Math.max(w, h);
  const dx = (size - w * scale) / 2;
  const dy = (size - h * scale) / 2;
  return (
    <View style={[styles.tile, { width: size, height: size, borderRadius: size * 0.28 }, look.ring && styles.ring]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size}>
        {look.bg === 'gram' && (
          <Defs>
            <LinearGradient id="gram" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={color.purple} />
              <Stop offset="0.6" stopColor={color.wrong} />
              <Stop offset="1" stopColor={color.amber} />
            </LinearGradient>
          </Defs>
        )}
        <Rect width={size} height={size} fill={look.bg === 'gram' ? 'url(#gram)' : look.bg} />
        <G transform={`translate(${dx} ${dy}) scale(${scale})`}>
          <Path d={mark.d} fill={look.fg} />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { overflow: 'hidden' },
  ring: { borderWidth: 2, borderColor: color.border },
});
