/** The certificate before it's printed: the same navy frame, cream paper and gold, with the name as it's being typed. */
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { GOLD, NIGHT } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { color, mix, tint } from '~/theme/tokens';
import icon from '~assets/icon.png';

const W = 320;
const H = 226;
const CREAM = tint(color.gold, 6);
const SEAL = { x: 272, y: 166 };
const star = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
const CORNERS = [
  [26, 26],
  [W - 26, 26],
  [26, H - 26],
  [W - 26, H - 26],
] as const;

export function Paper({ name, course, width }: { name: string; course?: string; width: number }) {
  const k = width / W;
  const shown = name || 'Your Name';
  return (
    <View style={{ width, height: H * k }} accessible accessibilityRole="image" accessibilityLabel={`A certificate made out to ${shown}${course ? ` for ${course}` : ''}`}>
      <Svg width={width} height={H * k} viewBox={`0 0 ${W} ${H}`}>
        <Defs>
          <LinearGradient id="certFrame" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={NIGHT.m} />
            <Stop offset="1" stopColor={color.ink} />
          </LinearGradient>
          <LinearGradient id="certGold" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={GOLD.m} />
            <Stop offset="0.5" stopColor={GOLD.l} />
            <Stop offset="1" stopColor={GOLD.d} />
          </LinearGradient>
        </Defs>
        <Rect width={W} height={H} rx="14" fill="url(#certFrame)" />
        <Rect x="9" y="9" width={W - 18} height={H - 18} rx="8" fill={CREAM} />
        <G fill="none" stroke={mix(color.gold, 22, CREAM)} strokeWidth="0.7">
          {Array.from({ length: 12 }, (_, i) => (
            <Ellipse key={i} cx={W / 2} cy={H / 2} rx="96" ry="34" transform={`rotate(${i * 15} ${W / 2} ${H / 2})`} />
          ))}
        </G>
        <Rect x="16" y="16" width={W - 32} height={H - 32} rx="4" fill="none" stroke="url(#certGold)" strokeWidth="2.4" />
        <Rect x="20.5" y="20.5" width={W - 41} height={H - 41} rx="2" fill="none" stroke={GOLD.d} strokeWidth="0.7" />
        {CORNERS.map(([x, y]) => (
          <Path key={`${x}-${y}`} d={star(x, y, 8)} fill={GOLD.m} />
        ))}
        <Path d="M104 55h-14l6 7-6 7h14zM216 55h14l-6 7 6 7h-14z" fill={GOLD.dd} />
        <Rect x="98" y="52" width="124" height="17" rx="3" fill={GOLD.m} />
        <Path d="M262 170l-7 34 11-6 7 11 5-34z" fill={color.brandDeep} />
        <Path d="M282 170l7 34-11-6-7 11-5-34z" fill={color.brand} />
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return <Circle key={i} cx={SEAL.x + Math.cos(a) * 20} cy={SEAL.y + Math.sin(a) * 20} r="6" fill={GOLD.d} />;
        })}
        <Circle cx={SEAL.x} cy={SEAL.y} r="21" fill={GOLD.m} />
        <Circle cx={SEAL.x} cy={SEAL.y} r="16.5" fill={CREAM} stroke={GOLD.d} strokeWidth="1" />
      </Svg>
      <Image source={icon} style={[styles.tile, { left: (SEAL.x - 10.5) * k, top: (SEAL.y - 10.5) * k, width: 21 * k, height: 21 * k, borderRadius: 6 * k }]} />
      <View style={[StyleSheet.absoluteFill, { paddingTop: 26 * k, paddingHorizontal: 30 * k }]}>
        <Txt size={17 * k} weight="heavy" center leading={1.25} color={NIGHT.dd} allowFontScaling={false} style={{ letterSpacing: 5 * k }}>
          CERTIFICATE
        </Txt>
        <Txt size={8 * k} weight="heavy" center leading={1.4} color={color.ink} allowFontScaling={false} style={{ letterSpacing: 1.6 * k, marginTop: 7.5 * k }}>
          OF ACHIEVEMENT
        </Txt>
        <Txt size={9 * k} weight="bold" center leading={1.3} color={color.textSecondary} allowFontScaling={false} style={{ marginTop: 12 * k }}>
          This is proudly presented to
        </Txt>
        <Txt size={(shown.length > 22 ? 21 : shown.length > 15 ? 26 : 31) * k} weight="display" center leading={1.25} numberOfLines={1} adjustsFontSizeToFit color={name ? color.ink : color.borderStrong} allowFontScaling={false}>
          {shown}
        </Txt>
        <View style={[styles.rule, { width: 130 * k, height: 1.6 * k }]} />
        <Txt size={9 * k} weight="bold" center leading={1.3} color={color.textSecondary} allowFontScaling={false} style={{ marginTop: 7 * k }}>
          for completing every lesson of
        </Txt>
        <Txt size={13.5 * k} weight="heavy" center leading={1.3} numberOfLines={1} color={color.brandDeep} allowFontScaling={false} style={{ marginHorizontal: 14 * k }}>
          {course ?? 'your course'}
        </Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { position: 'absolute' },
  rule: { alignSelf: 'center', backgroundColor: GOLD.d, borderRadius: 1 },
});
