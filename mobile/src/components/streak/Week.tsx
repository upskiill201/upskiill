/** Seven days ending today: what each one was, and the run they make. */
import { StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { buildWeek, type WeekCell } from '@/lib/streak/week';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import type { CalendarDay } from '~/shared/streak-types';
import { ART } from '~/theme/art';
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

const NAME = { lesson: 'practiced', frozen: 'saved by a freeze', repaired: 'repaired', none: 'no practice' } as const;
const INK = { lesson: ART.o, repaired: ART.o, frozen: color.brand, none: color.border } as const;

function Day({ cell, order }: { cell: WeekCell; order: number }) {
  const reduce = useReducedMotion();
  const lit = cell.status !== 'none';
  return (
    <View style={styles.day} accessible accessibilityLabel={`${cell.isToday ? 'Today' : new Date(`${cell.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long' })}: ${NAME[cell.status]}`}>
      <Txt size={13} weight="heavy" color={cell.isToday ? ART.od : color.textSecondary} maxFontSizeMultiplier={1.1}>
        {cell.letter}
      </Txt>
      <View style={[styles.dot, cell.isToday && !lit && styles.today]}>
        {lit && (
          <Animated.View entering={reduce ? undefined : lively(ZoomIn.delay(250 + order * 60))} style={[styles.dot, { backgroundColor: INK[cell.status] }]}>
            <Glyph name={cell.status === 'frozen' ? 'snowflake' : cell.status === 'repaired' ? 'wrench' : 'check'} size={18} strokeWidth={cell.status === 'lesson' ? 4 : 2.6} color={color.white} />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

export function Week({ days, streak, todayDone }: { days: CalendarDay[] | undefined; streak: number; todayDone: boolean }) {
  return (
    <View style={styles.row}>
      {buildWeek({ calendar: days, streak, todayDone, span: 'rolling' }).map((c, i) => (
        <Day key={c.date} cell={c} order={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', gap: 6 },
  dot: { width: 34, height: 34, borderRadius: 17, backgroundColor: color.border, alignItems: 'center', justifyContent: 'center' },
  today: { backgroundColor: color.white, borderWidth: 3, borderColor: ART.o, borderStyle: 'dashed' },
});
