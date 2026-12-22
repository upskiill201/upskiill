/**
 * The pieces every big moment is built from. Nothing sits on a card: prizes
 * stand in the light on a podium, and numbers are solid enough to pick up.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { Art, type ArtName } from '~/components/Art';
import { GOLD, type Stuff } from '~/components/prize/kit';
import { Living } from '~/components/prize/Living';
import { Tey, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play, playCount } from '~/lib/sounds';
import { LIVELY, WILD, CALM } from '~/theme/motion';
import { color, font, mix, shade, tint } from '~/theme/tokens';
import { Blaze } from './parts';

/** The smallest phones: everything a size down. */
export const useSmall = () => useWindowDimensions().height < 640;

const idOf = (c: string) => c.replace('#', '');

/** Thick, two-tone lettering with a rim and an underside. For numbers and very short words. */
export function Chunky({ children: text, size, s = GOLD }: { children: string; size: number; s?: Stuff }) {
  const rim = Math.max(2, size * 0.05);
  const lip = size * 0.11;
  const type = { fontFamily: font.display, fontSize: size, lineHeight: Math.round(size * 1.18), textAlign: 'center' as const };
  const layer = (c: string) => ({ children: text, numberOfLines: 1, maxFontSizeMultiplier: 1, style: [type, { color: c }] });
  return (
    <View style={{ paddingHorizontal: rim * 2, paddingBottom: lip }} accessible accessibilityLabel={text}>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {[lip, lip * 0.5, -rim].flatMap((y) =>
          [-rim, 0, rim].map((x) => (
            <View key={`${x} ${y}`} style={[StyleSheet.absoluteFill, { transform: [{ translateX: x }, { translateY: y }] }]}>
              <Txt {...layer(s.dd)} />
            </View>
          )),
        )}
        <Txt {...layer(s.m)} />
        {/* The top half catches the light. */}
        <View style={[styles.shine, { height: size * 0.6 }]}>
          <Txt {...layer(s.l)} />
        </View>
      </View>
    </View>
  );
}

/** A number on its way up to what was earned. */
export function useCountUp(to: number, wait = 0, ms = 750): number {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce || to === 0) return;
    const t0 = Date.now() + wait;
    let beat = 0;
    const tick = setInterval(() => {
      const p = Math.min(1, Math.max(0, (Date.now() - t0) / ms));
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p > 0 && p < 0.9 && beat++ % 2 === 0) playCount(beat, ms / 40);
      if (p === 1) {
        clearInterval(tick);
        play('countDone');
      }
    }, 40);
    return () => clearInterval(tick);
  }, [to, wait, ms, reduce]);
  return reduce ? to : n;
}

/** Soft light behind a prize, breathing. */
export function Halo({ size, c = color.gold }: { size: number; c?: string }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (!reduce) t.set(withRepeat(withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [reduce, t]);
  const breathe = useAnimatedStyle(() => ({ opacity: 0.75 + t.get() * 0.25, transform: [{ scale: 0.96 + t.get() * 0.08 }] }));
  return (
    <Animated.View style={[styles.halo, { width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }, breathe]}>
      <Svg viewBox="0 0 100 100" width={size} height={size}>
        <Defs>
          <RadialGradient id={`halo${idOf(c)}`} cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={tint(c, 50)} stopOpacity={0.85} />
            <Stop offset="0.45" stopColor={c} stopOpacity={0.32} />
            <Stop offset="1" stopColor={c} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" r="50" fill={`url(#halo${idOf(c)})`} />
      </Svg>
    </Animated.View>
  );
}

/** What heroes and prizes stand on: a lit drum that fades into the floor. */
export function Podium({ width = 240, tone }: { width?: number; tone: string }) {
  const id = idOf(tone);
  return (
    <View style={styles.through}>
      <Svg viewBox="0 0 240 78" width={width} height={(width * 78) / 240}>
        <Defs>
          <LinearGradient id={`side${id}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={tint(tone, 72)} />
            <Stop offset="1" stopColor={tone} stopOpacity={0} />
          </LinearGradient>
          <RadialGradient id={`top${id}`} cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={tint(tone, 18)} />
            <Stop offset="1" stopColor={tint(tone, 58)} />
          </RadialGradient>
        </Defs>
        <Path d="M8 24V58C8 70 58 78 120 78S232 70 232 58V24Z" fill={`url(#side${id})`} />
        <Ellipse cx="120" cy="28" rx="112" ry="22" fill={mix(tone, 70, color.ink)} />
        <Ellipse cx="120" cy="23" rx="112" ry="22" fill={tint(tone, 30)} />
        <Ellipse cx="120" cy="23" rx="98" ry="17" fill={`url(#top${id})`} />
      </Svg>
    </View>
  );
}

/** Something to look up at: the thing itself turning, and the podium under it (no glow behind it: clean, one colour). */
export function OnPodium({ size, tone, still, blaze, children }: { size: number; tone: string; glow?: string; /** Light bursts out behind it as it lands, this colour. */ blaze?: string; /** Moves by itself already. */ still?: boolean; children: ReactNode }) {
  return (
    <View style={styles.stand}>
      <View style={{ marginBottom: -size * 0.15, zIndex: 1 }}>
        {blaze && <Blaze size={size} fill={blaze} />}
        {still ? children : <Living size={size}>{children}</Living>}
      </View>
      <Podium width={size * 1.12} tone={tone} />
    </View>
  );
}

const Arc = Animated.createAnimatedComponent(Circle);
const ROUND = 2 * Math.PI * 43;

/** One score: its picture in a ring that fills, and a solid number over the edge. */
export function ScoreRing({ art, value, sign = '', label, s, full = 1, order = 0, children }: { art: ArtName; value: number; /** Goes after the number. */ sign?: string; label: string; s: Stuff; /** How much of the ring fills, 0–1. */ full?: number; order?: number; children?: ReactNode }) {
  const reduce = useReducedMotion();
  const ring = useSmall() ? 78 : 96;
  const wait = 380 + order * 190;
  const n = useCountUp(value, wait);
  const pop = useSharedValue(reduce ? 1 : 0);
  const fill = useSharedValue(reduce ? full : 0);
  const thump = useSharedValue(1);
  useEffect(() => {
    if (!reduce) {
      pop.set(withDelay(wait - 120, withSpring(1, LIVELY)));
      fill.set(withDelay(wait, withTiming(full, { duration: 850, easing: Easing.out(Easing.cubic) })));
      thump.set(withDelay(wait + 740, withSequence(withTiming(1.22, { duration: 90 }), withSpring(1, WILD))));
    }
    const a = setTimeout(() => play('stat'), wait);
    const b = setTimeout(() => haptic.tap(), wait + 740);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduce, wait, full, pop, fill, thump]);
  const come = useAnimatedStyle(() => ({ opacity: Math.min(1, pop.get() * 2), transform: [{ scale: 0.4 + pop.get() * 0.6 }] }));
  const hit = useAnimatedStyle(() => ({ transform: [{ scale: thump.get() }] }));
  const arc = useAnimatedProps(() => ({ strokeDashoffset: ROUND * (1 - fill.get()) }));
  return (
    <Animated.View style={[styles.score, { width: ring + 8 }, come]} accessible accessibilityLabel={`${label}: ${value}${sign}`}>
      <View style={[styles.ring, { width: ring, height: ring }]}>
        <Svg viewBox="0 0 100 100" width={ring} height={ring} style={StyleSheet.absoluteFill}>
          <Circle cx="50" cy="50" r="43" fill={color.ink} fillOpacity={0.28} stroke={color.white} strokeOpacity={0.16} strokeWidth={9} />
          <Arc animatedProps={arc} cx="50" cy="50" r="43" fill="none" stroke={s.m} strokeWidth={9} strokeLinecap="round" strokeDasharray={ROUND} transform="rotate(-90 50 50)" />
        </Svg>
        <View style={styles.front}>
          <Art name={art} size={ring * 0.58} />
        </View>
      </View>
      <Animated.View style={[styles.number, hit]}>
        <Chunky size={ring * 0.355} s={s}>{`${n}${sign}`}</Chunky>
      </Animated.View>
      <Txt size={14} weight="heavy" center color={color.white} maxFontSizeMultiplier={1.15}>
        {label}
      </Txt>
      {children}
    </Animated.View>
  );
}

/** White headline with a little depth, so it belongs with the solid numbers. */
export function Title({ children, size = 40, tone }: { children: string; size?: number; tone: string }) {
  const small = useSmall();
  return (
    <Txt size={small ? Math.round(size * 0.8) : size} weight="display" center leading={1.06} color={color.white} accessibilityRole="header" style={{ textShadowColor: shade(mix(tone, 55, color.ink)), textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 0 }}>
      {children}
    </Txt>
  );
}

const LETTER_MS = 22;

/** Tey says it, letter by letter. Beside him, or over his head when he is the one on the podium. */
export function TeyLine({ line, act = 'hey', over = false, wait = 500 }: { line: string; act?: Act; over?: boolean; wait?: number }) {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState({ line, n: 0 });
  useEffect(() => {
    if (reduce) return;
    const t0 = Date.now() + wait;
    const tick = setInterval(() => {
      const n = Math.max(0, Math.floor((Date.now() - t0) / LETTER_MS));
      setTyped({ line, n });
      if (n >= line.length) clearInterval(tick);
    }, 33);
    return () => clearInterval(tick);
  }, [line, wait, reduce]);
  const n = reduce ? line.length : typed.line === line ? typed.n : 0;
  const t = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (!reduce) t.set(withDelay(Math.max(0, wait - 260), withSpring(1, CALM)));
  }, [reduce, t, wait]);
  const come = useAnimatedStyle(() => ({ opacity: Math.min(1, t.get() * 2), transform: [{ scale: 0.88 + t.get() * 0.12 }] }));
  const bubble = (
    <View style={[styles.bubble, !over && styles.beside]}>
      <Svg viewBox="0 0 20 14" width={20} height={14} style={over ? styles.tailDown : styles.tailLeft}>
        <Path d="M0 0H20C14 2 11 7 10 14C9 7 6 2 0 0Z" fill={color.white} fillOpacity={0.17} />
      </Svg>
      <Txt size={16} weight="bold" leading={1.35} center={over} color={color.white} maxFontSizeMultiplier={1.2}>
        {line.slice(0, n)}
        <Txt size={16} weight="bold" leading={1.35} color="transparent" maxFontSizeMultiplier={1.2}>
          {line.slice(n)}
        </Txt>
      </Txt>
    </View>
  );
  return (
    <Animated.View style={[over ? styles.over : styles.row, come]} accessible accessibilityLabel={`Tey says: ${line}`} accessibilityLiveRegion="polite">
      {!over && <Tey act={act} size={78} says={line} wait={wait} />}
      {bubble}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shine: { position: 'absolute', left: 0, right: 0, top: 0, overflow: 'hidden' },
  halo: { position: 'absolute', left: '50%', top: '42%', pointerEvents: 'none' },
  through: { pointerEvents: 'none' },
  stand: { alignItems: 'center' },
  score: { alignItems: 'center' },
  ring: { alignItems: 'center', justifyContent: 'center', paddingBottom: 6 },
  front: { zIndex: 1 },
  number: { marginTop: -25 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', transformOrigin: 'left center', marginBottom: 16 },
  over: { alignItems: 'center', maxWidth: 330, transformOrigin: 'center bottom', marginBottom: 14 },
  bubble: { borderRadius: 22, backgroundColor: 'rgba(255, 255, 255, 0.17)', paddingHorizontal: 18, paddingVertical: 12 },
  beside: { flexShrink: 1 },
  tailDown: { position: 'absolute', bottom: -14, left: '50%', marginLeft: -10 },
  tailLeft: { position: 'absolute', left: -17, top: '50%', marginTop: -7, transform: [{ rotate: '90deg' }] },
});
