/** Bank it, or let it ride? The room goes quiet but for a heartbeat, and it says exactly what each one does. */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { Chunky, Title } from '~/components/celebrate/Glory';
import { Stage } from '~/components/celebrate/Stage';
import { Glyph } from '~/components/Glyph';
import { PressFace } from '~/components/PressFace';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { heatOf } from '~/lib/lessonRun';
import { rideBonus, type Pot } from '~/lib/pot';
import { play } from '~/lib/sounds';
import { calm, WILD, wild } from '~/theme/motion';
import { color, deep, dusk, shade } from '~/theme/tokens';
import { HEAT } from './heat';
import { Over } from './Over';

export function Offer({ pot, last, onBank, onRide }: { pot: Pot; /** It's the last question. */ last: boolean; onBank: () => void; onRide: () => void }) {
  const reduce = useReducedMotion();
  const heat = heatOf(pot.run) || 1;
  const { tone, fire, core } = HEAT[heat];
  const [chosen, setChosen] = useState<'bank' | 'ride' | null>(null);
  const beat = useSharedValue(0);
  const go = useSharedValue(0);
  useEffect(() => {
    play('offer');
    haptic.heavy();
    if (reduce) return;
    beat.set(withRepeat(withSequence(withTiming(1, { duration: 110 }), withTiming(0.25, { duration: 130 }), withTiming(0.8, { duration: 110 }), withTiming(0, { duration: 480 })), -1));
  }, [reduce, beat]);
  const choose = (what: 'bank' | 'ride') => {
    if (chosen) return;
    setChosen(what);
    play(what);
    haptic.success();
    go.set(what === 'ride' ? withSequence(withSpring(1, WILD), withDelay(120, withTiming(3, { duration: 260, easing: Easing.in(Easing.quad) }))) : withTiming(-1, { duration: 420, easing: Easing.in(Easing.back(1.6)) }));
    setTimeout(what === 'bank' ? onBank : onRide, reduce ? 250 : 720);
  };
  const flame = useAnimatedStyle(() => ({ transform: [{ scale: 1 + beat.get() * 0.1 + Math.max(0, go.get()) * 0.35 + Math.min(0, go.get()) * 0.8 }, { translateY: Math.min(0, go.get()) * -120 }] }));
  const more = rideBonus(pot.run);
  const size = 210;
  return (
    <Over tone={dusk(tone)} from={{ x: 0.5, y: 0.4 }}>
      <Stage tone={dusk(tone)}>
        <Animated.View entering={wild(ZoomIn)} style={[styles.center, { width: size, height: size }]}>
          <Animated.View style={[StyleSheet.absoluteFill, flame]}>
            <Svg viewBox="0 0 120 120" width={size} height={size}>
              <Paint of={[fire, core]} />
              <FlameShape fire={fire} core={core} />
            </Svg>
            <View style={styles.sum}>
              <Chunky size={64}>{String(pot.loose)}</Chunky>
              <Txt size={17} weight="display" leading={1} color={color.ink}>
                XP
              </Txt>
            </View>
          </Animated.View>
        </Animated.View>
        <Animated.View entering={calm(FadeInDown.delay(180))} style={styles.words}>
          <Title size={40} tone={tone}>
            {last ? 'All on the last one?' : `${pot.run} in a row!`}
          </Title>
          <Txt size={18} weight="bold" center color={color.white}>
            {last ? 'One question left, and your pot is loose.' : 'Your pot is loose. What now?'}
          </Txt>
        </Animated.View>
        <Animated.View entering={calm(FadeInDown.delay(320))} style={styles.pair}>
          <Pick tone={color.correct} glyph="lock" title="Bank it" line={`Keep ${pot.loose} XP, safe for good`} dim={chosen === 'ride'} onPress={() => choose('bank')} />
          <Pick tone={tone} glyph="flame" title="Let it ride" line={`Next one right: +${more} more. Miss: the pot spills`} dim={chosen === 'bank'} onPress={() => choose('ride')} />
        </Animated.View>
      </Stage>
    </Over>
  );
}

function Pick({ tone, glyph, title, line, dim, onPress }: { tone: string; glyph: 'lock' | 'flame'; title: string; line: string; dim: boolean; onPress: () => void }) {
  return (
    <View style={[styles.pick, dim && styles.dim]}>
      <PressFace face={tone} lip={shade(deep(tone, 84))} depth={6} radius={24} feel="press" sound={null} label={`${title}. ${line}`} onPress={onPress} style={styles.face}>
        <Glyph name={glyph} size={34} strokeWidth={3.6} color={color.white} />
        <Txt size={24} weight="display" leading={1.05} center color={color.white} maxFontSizeMultiplier={1.1}>
          {title}
        </Txt>
        <Txt size={14} weight="bold" leading={1.3} center color={color.white} maxFontSizeMultiplier={1.15}>
          {line}
        </Txt>
      </PressFace>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  sum: { position: 'absolute', left: 0, right: 0, bottom: '14%', alignItems: 'center' },
  words: { gap: 4 },
  pair: { flexDirection: 'row', gap: 12, alignSelf: 'stretch', marginTop: 14 },
  pick: { flex: 1 },
  dim: { opacity: 0.35 },
  face: { minHeight: 168, alignItems: 'center', justifyContent: 'center', gap: 7, paddingHorizontal: 12, paddingVertical: 14 },
});
