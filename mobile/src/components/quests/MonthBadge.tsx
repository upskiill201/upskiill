/** A month's badge: its little world in a thick frame, with its name on a ribbon. */
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { monthBadge } from '@/lib/quests/monthBadges';
import { MonthScene } from '~/components/prize/MonthScene';
import { Txt } from '~/components/Txt';
import { color, MONTH } from '~/theme/tokens';

const RING = 2 * Math.PI * 47;

export const monthTone = (monthKey: string) => MONTH[monthBadge(monthKey).month];

export function MonthBadge({ monthKey, state, progress = 0, size = 96 }: { monthKey: string; state: 'earned' | 'progress' | 'missed'; /** 0–1 */ progress?: number; size?: number }) {
  const b = monthBadge(monthKey);
  const tone = monthTone(monthKey);
  const inner = state === 'progress' ? size * 0.82 : size;
  return (
    <View style={[styles.box, { width: size, height: size * 1.04 }]} accessible={false}>
      {state === 'progress' && (
        <Svg viewBox="0 0 100 100" width={size} height={size} style={styles.ring}>
          <Circle cx="50" cy="50" r="47" fill="none" stroke={color.white} strokeWidth="5" />
          <Circle cx="50" cy="50" r="47" fill="none" stroke={tone} strokeWidth="5" strokeLinecap="round" strokeDasharray={`${RING * Math.min(1, progress)} ${RING}`} transform="rotate(-90 50 50)" />
        </Svg>
      )}
      <View style={{ width: inner, height: inner * 1.033 }}>
        <MonthScene month={b.month} size={inner} earned={state !== 'missed'} />
        <View style={[styles.name, { top: inner * 0.708, height: inner * 0.183 }]}>
          <Txt size={inner * 0.128} weight="heavy" center leading={1.2} color={state === 'missed' ? color.textSecondary : color.white} maxFontSizeMultiplier={1} style={{ letterSpacing: inner * 0.013 }}>
            {b.short}
          </Txt>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', top: 0, left: 0 },
  name: { position: 'absolute', left: 0, right: 0, alignItems: 'center', justifyContent: 'center' },
});
