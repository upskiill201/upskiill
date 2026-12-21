/** A month of the streak: days in a row join into one band, and a tap says what a day was. */
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInLeft, FadeInRight } from 'react-native-reanimated';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { describeDay, useStreakMonth } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { monthOf, shiftMonth, type CalendarDay } from '~/shared/streak-types';
import { ART } from '~/theme/art';
import { color, tint } from '~/theme/tokens';

const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const CELL = 44;

const counts = (d: CalendarDay | null | undefined) => !!d && (d.status ? d.status !== 'none' : d.isCompleted);

export function Calendar() {
  const now = monthOf(new Date());
  const [month, setMonth] = useState(now);
  const [dir, setDir] = useState(0);
  const [picked, setPicked] = useState<CalendarDay | null>(null);
  const { data, error, mutate, isValidating } = useStreakMonth(month);

  const go = (by: number) => {
    haptic.select();
    play(by > 0 ? 'next' : 'back');
    setDir(by);
    setPicked(null);
    setMonth(shiftMonth(month, by));
  };
  const title = new Date(`${month}-01T12:00:00`).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const lead = data ? new Date(`${data.month}-01T12:00:00`).getDay() : 0;
  const cells: (CalendarDay | null)[] = data ? [...Array.from({ length: lead }, () => null), ...data.days] : [];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => Array.from({ length: 7 }, (_, i) => cells[w * 7 + i] ?? null));
  const practiced = data?.days.filter((d) => d.status === 'lesson').length;
  const frozen = data?.days.filter((d) => d.status === 'frozen').length;

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Arrow back label="Previous month" onPress={() => go(-1)} />
        <View style={styles.title}>
          <Txt size={20} weight="display" center leading={1.2} maxFontSizeMultiplier={1.15}>
            {title}
          </Txt>
          <Txt size={13} weight="bold" center color={color.textSecondary} maxFontSizeMultiplier={1.15}>
            {practiced === undefined ? ' ' : `${practiced} ${practiced === 1 ? 'day' : 'days'} practiced${frozen ? `, ${frozen} frozen` : ''}`}
          </Txt>
        </View>
        <Arrow label="Next month" disabled={month >= now} onPress={() => go(1)} />
      </View>
      <View style={styles.week} accessible={false}>
        {LETTERS.map((l, i) => (
          <View key={i} style={styles.cell}>
            <Txt size={12.5} weight="heavy" color={color.textMuted} maxFontSizeMultiplier={1.1}>
              {l}
            </Txt>
          </View>
        ))}
      </View>
      {data ? (
        <Animated.View key={data.month} entering={dir === 0 ? undefined : (dir > 0 ? FadeInRight : FadeInLeft).duration(200)}>
          {weeks.map((week, w) => (
            <View key={w} style={styles.week}>
              {week.map((d, i) => {
                if (!d) return <View key={i} style={styles.cell} />;
                const on = counts(d);
                const band = tint(d.status === 'frozen' ? color.brand : ART.o, 26);
                return (
                  <Pressable
                    key={i}
                    accessibilityRole="button"
                    accessibilityLabel={describeDay(d)}
                    accessibilityState={{ selected: picked?.date === d.date }}
                    onPress={() => {
                      haptic.select();
                      play('select');
                      setPicked(picked?.date === d.date ? null : d);
                    }}
                    style={styles.cell}
                  >
                    {on && counts(week[i - 1]) && <View style={[styles.band, styles.left, { backgroundColor: band }]} />}
                    {on && counts(week[i + 1]) && <View style={[styles.band, styles.right, { backgroundColor: band }]} />}
                    <View style={[styles.dot, on && { backgroundColor: d.status === 'frozen' ? color.brand : ART.o }, d.isToday && !on && styles.today, picked?.date === d.date && styles.picked]}>
                      {d.status === 'frozen' ? (
                        <Glyph name="snowflake" size={18} strokeWidth={2.6} color={color.white} />
                      ) : d.status === 'repaired' ? (
                        <Glyph name="wrench" size={18} strokeWidth={1.6} color={color.white} />
                      ) : (
                        <Txt size={14.5} weight="heavy" leading={1.2} color={on ? color.white : d.isFuture ? color.borderStrong : color.textSecondary} maxFontSizeMultiplier={1.1}>
                          {d.dayNumber}
                        </Txt>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </Animated.View>
      ) : error ? (
        <View style={styles.failed}>
          <Txt center weight="bold" color={color.textSecondary}>
            I couldn&apos;t load this month.
          </Txt>
          <Button kind="quiet" label="Try again" busy={isValidating} onPress={() => void mutate()} />
        </View>
      ) : (
        <Skeleton height={CELL * 5} />
      )}
      {picked && (
        <Animated.View key={picked.date} entering={FadeIn.duration(140)} style={styles.note} accessibilityLiveRegion="polite">
          <Txt size={14.5} weight="bold" center>
            {describeDay(picked)}
          </Txt>
        </Animated.View>
      )}
    </View>
  );
}

function Arrow({ back, label, disabled, onPress }: { back?: boolean; label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={[styles.arrow, disabled && styles.off, back && styles.flip]}>
      <Glyph name="chevron" size={20} color={color.ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 28, backgroundColor: color.section, padding: 14, paddingBottom: 18, gap: 6 },
  head: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  title: { flex: 1 },
  arrow: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  flip: { transform: [{ rotate: '180deg' }] },
  off: { opacity: 0.35 },
  week: { flexDirection: 'row' },
  cell: { flex: 1, height: CELL, alignItems: 'center', justifyContent: 'center' },
  band: { position: 'absolute', top: 4, bottom: 4 },
  left: { left: 0, right: '50%' },
  right: { right: 0, left: '50%' },
  dot: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  today: { borderWidth: 3, borderColor: ART.o, backgroundColor: color.white },
  picked: { borderWidth: 3, borderColor: color.ink },
  note: { borderRadius: 16, backgroundColor: color.white, paddingHorizontal: 14, paddingVertical: 10, marginTop: 6 },
  failed: { gap: 12, paddingVertical: 24 },
});
