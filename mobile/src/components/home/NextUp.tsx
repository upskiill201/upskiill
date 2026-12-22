/**
 * The next lesson, always one tap away: its name, how long it takes, what it
 * pays, and Start. It stands over the map wherever you've scrolled to.
 */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import type { PathNode } from '@/lib/path/model';
import { Art } from '~/components/Art';
import { Glyph } from '~/components/Glyph';
import { PressFace } from '~/components/PressFace';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { useStill } from '~/lib/still';
import { calm } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { color, shade } from '~/theme/tokens';

export const NEXT_UP_H = 92;

export function NextUp({ node, tone, nudge, pot, onStart, onPlace }: { node: PathNode; tone: string; nudge: string; /** This lesson has a pot to win on top. */ pot: boolean; onStart: () => void; /** This course can work out where they should start. */ onPlace?: () => void }) {
  const { lesson } = node;
  const still = useStill();
  const beat = useSharedValue(0);
  const shine = useSharedValue(0);
  useEffect(() => {
    if (still) {
      beat.set(withTiming(0));
      shine.set(0);
      return;
    }
    beat.set(withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }), -1, true));
    shine.set(withDelay(900, withRepeat(withSequence(withTiming(1, { duration: 820, easing: Easing.inOut(Easing.quad) }), withDelay(2600, withTiming(0, { duration: 0 }))), -1)));
  }, [still, beat, shine]);
  const glow = useAnimatedStyle(() => ({ opacity: 0.2 + beat.get() * 0.25, transform: [{ scaleX: 1 + beat.get() * 0.025 }, { scaleY: 1 + beat.get() * 0.1 }] }));
  const sweep = useAnimatedStyle(() => ({ transform: [{ translateX: -120 + shine.get() * 520 }] }));
  const push = useAnimatedStyle(() => ({ transform: [{ translateX: beat.get() * 3 }] }));
  const minutes = lesson.durationMinutes ? `${lesson.durationMinutes} min` : null;
  return (
    <Animated.View key={lesson.id} entering={calm(FadeInDown.delay(120))}>
      <Animated.View pointerEvents="none" style={[styles.glow, { backgroundColor: tone }, glow]} />
      <PressFace face={tone} lip={shade(tone)} radius={26} depth={6} sound="start" label={`Start ${lesson.title}. ${[minutes, lesson.xpReward ? `${lesson.xpReward} XP` : null, nudge].filter(Boolean).join('. ')}`} onPress={onStart} style={styles.card} containerStyle={styles.lift}>
        <Animated.View pointerEvents="none" style={[styles.shine, sweep]}>
          <Svg width={90} height={NEXT_UP_H}>
            <Path d={`M46 0H82L44 ${NEXT_UP_H}H8Z`} fill={color.white} opacity={0.2} />
          </Svg>
        </Animated.View>
        <View style={styles.words}>
          <Txt size={13} weight="heavy" color={color.onColorSoft} numberOfLines={1} maxFontSizeMultiplier={1.1}>
            {nudge}
          </Txt>
          <Txt size={20} weight="display" leading={1.12} color={color.white} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} maxFontSizeMultiplier={1.1}>
            {lesson.title}
          </Txt>
          <View style={styles.facts}>
            {minutes && <Fact art="clock" words={minutes} />}
            {lesson.xpReward ? <Fact art="xp" words={`${lesson.xpReward} XP`} /> : null}
            {pot && <Fact art="flame" words="+ a pot" />}
          </View>
        </View>
        <View style={styles.go}>
          <Txt size={17} weight="heavy" caps color={tone} maxFontSizeMultiplier={1.1}>
            Start
          </Txt>
          <Animated.View style={push}>
            <Glyph name="play" size={16} color={tone} />
          </Animated.View>
        </View>
      </PressFace>
      {onPlace && (
        <Tap accessibilityRole="button" sound="next" onPress={onPlace} hitSlop={6} style={styles.place}>
          <Txt size={13.5} weight="heavy" color={tone} maxFontSizeMultiplier={1.1}>
            I know some of this
          </Txt>
        </Tap>
      )}
    </Animated.View>
  );
}

function Fact({ art, words }: { art: 'clock' | 'xp' | 'flame'; words: string }) {
  return (
    <View style={styles.fact}>
      <Art name={art} size={17} />
      <Txt size={13} weight="heavy" color={color.white} maxFontSizeMultiplier={1.05}>
        {words}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  lift: shadow(color.ink, 0.22, 16, 8),
  glow: { position: 'absolute', left: -5, right: -5, top: -5, bottom: -3, borderRadius: 32 },
  card: { height: NEXT_UP_H - 6, flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 18, paddingRight: 14, overflow: 'hidden' },
  shine: { position: 'absolute', left: 0, top: 0 },
  words: { flex: 1, gap: 2 },
  facts: { flexDirection: 'row', gap: 12, marginTop: 2 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  go: { flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 50, borderRadius: 17, backgroundColor: color.white, paddingHorizontal: 16 },
  place: { position: 'absolute', right: 6, top: -40, backgroundColor: color.white, borderRadius: 14, paddingHorizontal: 13, paddingVertical: 7, ...shadow(color.ink, 0.14, 8, 3) },
});
