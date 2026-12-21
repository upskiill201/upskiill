/** What the learner's XP does when it lands on its card: sparks, a comet, or their best run stacked up. */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeInUp, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming, ZoomIn, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { useSmall } from '~/components/celebrate/Glory';
import { BLUE, FIRE, GOLD, Spark } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { color, shade, tint } from '~/theme/tokens';

/** Lies over its parent card. */
export function XpEffect({ art, combo, wait = 520 }: { art: string | null | undefined; combo: number; wait?: number }) {
  const reduce = useReducedMotion();
  if (reduce || !art) return null;
  return (
    <View style={[StyleSheet.absoluteFill, styles.over]} accessible={false}>
      {art === 'xpfx-spark' ? <Sparks wait={wait} /> : art === 'xpfx-comet' ? <Comet wait={wait} /> : art === 'xpfx-combo' ? <Combo n={combo} wait={wait} /> : null}
    </View>
  );
}

const r = seeded(4241);
const SPARKS = Array.from({ length: 26 }, (_, i) => {
  const a = -Math.PI / 2 + (r() - 0.5) * 2.7;
  const far = 60 + r() * 95;
  return { x: Math.cos(a) * far, y: Math.sin(a) * far, size: 10 + r() * 14, at: (i % 13) / 13 * 0.5, ink: [GOLD.m, FIRE.l, color.white][i % 3] };
});

function OneSpark({ s, t }: { s: (typeof SPARKS)[number]; t: SharedValue<number> }) {
  const fly = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - s.at) / 0.5));
    return { opacity: p <= 0 || p >= 1 ? 0 : Math.min(1, (1 - p) * 2.4), transform: [{ translateX: s.x * p }, { translateY: s.y * p + 120 * p * p }, { rotate: `${p * 160}deg` }, { scale: 1 - p * 0.5 }] };
  });
  return (
    <Animated.View style={[styles.mote, fly]}>
      <Svg viewBox="0 0 20 20" width={s.size} height={s.size}>
        <Spark x={10} y={10} r={10} c={s.ink} />
      </Svg>
    </Animated.View>
  );
}

function Sparks({ wait }: { wait: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait, withTiming(1, { duration: 1500, easing: Easing.linear })));
  }, [t, wait]);
  return (
    <>
      {SPARKS.map((s, i) => (
        <OneSpark key={i} s={s} t={t} />
      ))}
    </>
  );
}

function Comet({ wait }: { wait: number }) {
  const t = useSharedValue(0);
  const hit = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(wait - 300, withTiming(1, { duration: 620, easing: Easing.in(Easing.quad) })));
    hit.set(withDelay(wait + 320, withTiming(1, { duration: 620, easing: Easing.out(Easing.quad) })));
    const b = setTimeout(() => haptic.heavy(), wait + 320);
    return () => clearTimeout(b);
  }, [t, hit, wait]);
  // In from the top right, over an arc, into the middle of the card.
  const fly = useAnimatedStyle(() => {
    const p = t.get();
    const x = 290 * (1 - p);
    const y = -330 * (1 - p) * (1 - p * 0.35);
    return { opacity: p === 0 || p === 1 ? 0 : 1, transform: [{ translateX: x }, { translateY: y }, { rotate: `${8 - p * 14}deg` }] };
  });
  const ring = useAnimatedStyle(() => {
    const p = hit.get();
    return { opacity: p === 0 ? 0 : 1 - p, borderWidth: 1 + (1 - p) * 10, transform: [{ scale: 0.3 + p * 1.5 }] };
  });
  return (
    <>
      <Animated.View style={[styles.ring, ring]} />
      <Animated.View style={[styles.comet, fly]}>
        <Svg viewBox="0 0 130 130" width={130} height={130}>
          <Defs>
            <LinearGradient id="cometTail" x1="1" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={BLUE.l} stopOpacity={0} />
              <Stop offset="1" stopColor={BLUE.l} />
            </LinearGradient>
          </Defs>
          <Path d="M128 2C112 48 74 92 38 118L14 92C42 58 84 20 128 2Z" fill="url(#cometTail)" />
          <Circle cx="25" cy="105" r="18" fill={tint(color.brand, 30)} />
          <Circle cx="25" cy="105" r="11" fill={color.white} />
        </Svg>
      </Animated.View>
      {SPARKS.slice(0, 12).map((s, i) => (
        <OneSpark key={i} s={{ ...s, at: 0, ink: i % 2 ? BLUE.l : color.white }} t={hit} />
      ))}
    </>
  );
}

const BLOCKS = [color.brand, color.white, color.wrong, color.amber, color.correct];

/** A block drops out of the card for each right answer in a row, then the count. */
function Combo({ n, wait }: { n: number; wait: number }) {
  // On the smallest phones only the count fits under the score.
  const blocks = useSmall() ? 0 : Math.min(4, n);
  if (n < 2) return null;
  return (
    <View style={styles.combo}>
      {Array.from({ length: blocks }, (_, i) => (
        <Animated.View key={i} entering={FadeInUp.delay(wait + i * 80).springify().damping(13).stiffness(260)} style={[styles.block, { backgroundColor: BLOCKS[i % 5], borderBottomColor: shade(BLOCKS[i % 5]) }]} />
      ))}
      <Animated.View entering={ZoomIn.delay(wait + blocks * 80).springify().damping(9)} style={styles.tag}>
        <Txt size={14} weight="heavy" color={color.ink} center numberOfLines={1} maxFontSizeMultiplier={1}>
          {n} in a row
        </Txt>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  over: { alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' },
  mote: { position: 'absolute' },
  ring: { position: 'absolute', width: 130, height: 130, borderRadius: 65, borderColor: BLUE.l },
  // The head sits on the middle of the card when it lands.
  comet: { position: 'absolute', marginLeft: 80, marginTop: -80 },
  combo: { position: 'absolute', top: '100%', alignItems: 'center', marginTop: 3 },
  tag: { borderRadius: 14, backgroundColor: color.gold, paddingHorizontal: 12, paddingVertical: 5, marginTop: 4 },
  block: { width: 52, height: 11, borderRadius: 4, borderBottomWidth: 3, marginTop: 1 },
});
