/**
 * The chapter you're looking at, pinned over the map as Duolingo pins its unit:
 * one flat coloured card with a deeper edge, the chapter, its title, and a
 * ring of how much of it is done. It changes as the map scrolls.
 */
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import type { PathUnit } from '@/lib/path/model';
import { Pill } from '~/components/Pill';
import { Txt } from '~/components/Txt';
import { color, shade } from '~/theme/tokens';

export const UNIT_CARD_H = 92;

export function UnitCard({ unit, tone, jump }: { unit: PathUnit; tone: string; jump?: () => void }) {
  const skipped = unit.testedOutCount === unit.nodes.length;
  const part = unit.nodes.length ? (unit.doneCount + unit.testedOutCount) / unit.nodes.length : 0;
  return (
    <View style={[styles.card, { backgroundColor: tone, borderBottomColor: shade(tone) }]}>
      <Animated.View key={unit.sectionId} entering={FadeIn.duration(220)} exiting={FadeOut.duration(120)} style={styles.words} accessible accessibilityRole="header" accessibilityLabel={`${unit.marker ?? `Unit ${unit.unitNumber}`}: ${unit.title}. ${unit.doneCount} of ${unit.nodes.length} lessons done.`}>
        <Txt size={13} weight="heavy" caps color={color.onColorSoft} maxFontSizeMultiplier={1.1}>
          {unit.marker ?? `Unit ${unit.unitNumber}`}
          {skipped ? '  ·  jumped over' : ''}
        </Txt>
        <Txt size={20} weight="display" leading={1.18} color={color.white} numberOfLines={2} maxFontSizeMultiplier={1.1}>
          {unit.title}
        </Txt>
      </Animated.View>
      <View style={[styles.side, { borderLeftColor: shade(tone) }]}>
        {jump ? (
          <Pill quiet tone={tone} label="Jump here" says={`Jump to ${unit.title}. Take a test on the chapters before it.`} onPress={jump} />
        ) : (
          <View style={styles.count} accessible accessibilityLabel={`${unit.doneCount + unit.testedOutCount} of ${unit.nodes.length} lessons done`}>
            <Txt size={22} weight="display" leading={1.1} color={color.white} maxFontSizeMultiplier={1.1}>
              {unit.doneCount + unit.testedOutCount}
              <Txt size={15} weight="display" color={color.onColorSoft}>
                /{unit.nodes.length}
              </Txt>
            </Txt>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.max(6, part * 100)}%` }]} />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { height: UNIT_CARD_H, marginHorizontal: 14, flexDirection: 'row', alignItems: 'center', borderRadius: 20, borderBottomWidth: 5, overflow: 'hidden' },
  words: { flex: 1, paddingLeft: 18, paddingRight: 10, gap: 2 },
  side: { alignSelf: 'stretch', justifyContent: 'center', paddingHorizontal: 14, borderLeftWidth: 2 },
  count: { width: 58, alignItems: 'center', gap: 6 },
  track: { alignSelf: 'stretch', height: 7, borderRadius: 4, backgroundColor: color.chip, overflow: 'hidden' },
  fill: { height: 7, borderRadius: 4, backgroundColor: color.white },
});
