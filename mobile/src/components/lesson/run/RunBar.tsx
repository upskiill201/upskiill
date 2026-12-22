/**
 * The top of a lesson: a bar that runs into a pot of XP. A flame rides its
 * tip while the right answers keep coming, and burns hotter as they do.
 */
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, ZoomIn, ZoomOut, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Art } from '~/components/Art';
import { Glyph } from '~/components/Glyph';
import { FlameShape } from '~/components/prize/Everyday';
import { Paint } from '~/components/prize/kit';
import { Txt } from '~/components/Txt';
import { heatOf } from '~/lib/lessonRun';
import { wild, LIVELY, WILD } from '~/theme/motion';
import { color, tint } from '~/theme/tokens';
import { Current, Overload, Short, Surge } from './Charge';
import { HEAT } from './heat';

const EDGE = 4;
const THICK = 18;

export interface RunBarProps {
  value: number;
  tone: string;
  /** Where each phase ends, 0–1, with the last one at the pot. */
  stations: number[];
  /** Right answers in a row. */
  run: number;
  /** What the pot holds; null when this lesson pays nothing new. */
  xp: number | null;
  /** Holds the bar back until the sparks reach it. */
  wait?: number;
  /** Changes just before a bolt leaves the bar. */
  charge?: number;
  /** Everything right, all the way: the bar turns every colour at once. */
  rainbow?: boolean;
  /** Where the bar is on the screen, for things that fly to it. */
  onPlace?: (r: { x: number; y: number; width: number }) => void;
}

export function RunBar({ value, tone, stations, run, xp, wait = 0, charge = 0, rainbow, onPlace }: RunBarProps) {
  const reduce = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [hits, setHits] = useState(0);
  const track = useRef<ComponentRef<typeof View>>(null);
  const p = useSharedValue(value);
  const before = useRef(value);
  const heat = heatOf(run);
  const look = heat ? HEAT[heat] : null;
  /** Counts the runs that ended with something to lose. */
  const [shorts, setShorts] = useState({ run, n: 0 });
  if (shorts.run !== run) setShorts({ run, n: shorts.n + (run === 0 && shorts.run >= 3 ? 1 : 0) });

  useEffect(() => {
    const grew = value > before.current;
    before.current = value;
    if (reduce) p.set(value);
    else p.set(withDelay(grew ? wait : 0, withSpring(value, LIVELY)));
    if (!grew) return;
    const t = setTimeout(() => setHits((n) => n + 1), wait + 60);
    return () => clearTimeout(t);
  }, [value, wait, p, reduce]);

  const live = !reduce && width > 0;
  const fill = useAnimatedStyle(() => ({ width: Math.max(THICK - 6, Math.min(1, p.get()) * width) }));
  const tip = useAnimatedStyle(() => ({ transform: [{ translateX: Math.max(THICK / 2, Math.min(1, p.get()) * width) }] }));
  return (
    <>
      <View ref={track} collapsable={false} style={styles.track} onLayout={(e) => {
        setWidth(e.nativeEvent.layout.width - EDGE * 2);
        track.current?.measureInWindow((x, y, w, h) => onPlace?.({ x: x + EDGE, y: y + h / 2, width: w - EDGE * 2 }));
      }} accessibilityRole="progressbar" accessibilityLabel="Lesson progress" accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}>
        <Animated.View style={[styles.fill, { backgroundColor: look?.tone ?? tone }, fill]}>
          {rainbow && width > 0 && <Rainbow width={width} />}
          <View style={styles.shine} />
          {!reduce && width > 0 && <Sweep width={width} fast={heat} />}
        </Animated.View>
        {live && charge > 0 && <View style={styles.wires}><Overload key={charge} width={Math.max(THICK * 2, Math.min(1, value) * width)} thick={THICK} /></View>}
        {live && heat >= 2 && <View style={styles.wires}><Current width={width} thick={THICK} heat={heat} p={p} /></View>}
        {live && hits > 0 && run > 0 && <View style={styles.wires}><Surge key={hits} width={width} thick={THICK} heat={heat} p={p} wait={0} /></View>}
        {width > 0 && stations.slice(0, -1).map((at) => <Station key={at} left={at * width} done={value >= at - 0.001} tone={look?.tone ?? tone} />)}
        <Animated.View style={[styles.tip, tip]}>
          {hits > 0 && !reduce && <TipBurst key={hits} c={look?.tone ?? tone} />}
          {live && shorts.n > 0 && <Short key={`short${shorts.n}`} />}
          {heat > 0 ? <TipFlame key="lit" run={run} /> : null}
        </Animated.View>
      </View>
      <Pot xp={xp} wait={wait} />
    </>
  );
}

const ARC = [color.wrong, color.amber, color.gold, color.correct, color.brand, color.purple, color.wrong];
/** Every colour, sliding along the bar. */
function Rainbow({ width }: { width: number }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (!reduce) t.set(withRepeat(withTiming(1, { duration: 1100, easing: Easing.linear }), -1));
  }, [t, reduce]);
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: -width * (1 - t.get()) }] }));
  return (
    <Animated.View style={[styles.arc, slide]}>
      <Svg width={width * 2} height={THICK}>
        <Defs>
          <LinearGradient id="barArc" x1="0" y1="0" x2="1" y2="0">
            {[...ARC, ...ARC.slice(1)].map((c, i, all) => (
              <Stop key={i} offset={String(i / (all.length - 1))} stopColor={c} />
            ))}
          </LinearGradient>
        </Defs>
        <Rect width={width * 2} height={THICK} fill="url(#barArc)" />
      </Svg>
    </Animated.View>
  );
}

/** Android can't slant a view, so there the light is tilted, and tall enough to reach both edges. */
const LEAN = Platform.OS === 'android' ? [{ rotate: '24deg' }, { scaleY: 1.6 }] : [{ skewX: '-24deg' }];

/** Light running along the bar, quicker when it's hot. */
function Sweep({ width, fast }: { width: number; fast: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(0);
    t.set(withRepeat(withSequence(withTiming(1, { duration: 1100 - fast * 110, easing: Easing.inOut(Easing.quad) }), withDelay(1500 - fast * 260, withTiming(1, { duration: 1 })), withTiming(0, { duration: 1 })), -1));
  }, [t, fast]);
  const go = useAnimatedStyle(() => ({ transform: [{ translateX: -50 + t.get() * (width + 60) }, ...LEAN] }));
  return <Animated.View style={[styles.sweep, go]} />;
}

function Station({ left, done, tone }: { left: number; done: boolean; tone: string }) {
  return (
    <View style={[styles.station, { left: left + EDGE - 11, backgroundColor: done ? tone : color.white, borderColor: done ? color.white : color.borderStrong }]}>
      {done && (
        <Animated.View entering={wild(ZoomIn)}>
          <Glyph name="check" size={11} strokeWidth={5} color={color.white} />
        </Animated.View>
      )}
    </View>
  );
}

const SPRAY = Array.from({ length: 9 }, (_, i) => ({ a: -2.9 + (i / 8) * 2.7 + (i % 2) * 0.16, far: 22 + ((i * 13) % 19), size: 4 + (i % 3) * 2 }));
function Bit({ t, a, far, size, c }: { t: SharedValue<number>; a: number; far: number; size: number; c: string }) {
  const fly = useAnimatedStyle(() => {
    const q = t.get();
    return { opacity: 1 - q * q, transform: [{ translateX: Math.cos(a) * far * q }, { translateY: Math.sin(a) * far * q + 26 * q * q }, { scale: 1 - q * 0.6 }] };
  });
  return <Animated.View style={[styles.bit, { width: size, height: size, borderRadius: size / 2, marginLeft: -size / 2, marginTop: -size / 2, backgroundColor: c }, fly]} />;
}
/** Sparks off the tip each time it moves. */
function TipBurst({ c }: { c: string }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: 620, easing: Easing.out(Easing.quad) }));
  }, [t]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.6 * (1 - t.get()), transform: [{ scale: 0.4 + t.get() * 1.5 }] }));
  return (
    <>
      <Animated.View style={[styles.ring, { borderColor: c }, ring]} />
      {SPRAY.map((b, i) => (
        <Bit key={i} t={t} {...b} c={i % 2 ? color.gold : c} />
      ))}
    </>
  );
}

/** The flame on the tip, with the run in its heart. */
function TipFlame({ run }: { run: number }) {
  const reduce = useReducedMotion();
  const heat = heatOf(run) || 1;
  const { fire, core, ink } = HEAT[heat];
  const size = 38 + heat * 3;
  const lick = useSharedValue(0);
  const jump = useSharedValue(1);
  useEffect(() => {
    if (!reduce) lick.set(withRepeat(withTiming(1, { duration: 420 - heat * 40, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [reduce, lick, heat]);
  useEffect(() => {
    if (!reduce) jump.set(withSequence(withTiming(1.5, { duration: 110 }), withSpring(1, WILD)));
  }, [run, reduce, jump]);
  const burn = useAnimatedStyle(() => ({ transform: [{ scale: jump.get() }, { scaleY: 0.96 + lick.get() * 0.09 }, { rotate: `${-3 + lick.get() * 6}deg` }] }));
  return (
    <Animated.View entering={wild(ZoomIn)} exiting={ZoomOut.duration(160)} style={[styles.flame, { width: size, height: size, left: -size / 2, top: -size * 0.66 }]} accessible accessibilityLabel={`${run} right in a row`}>
      <Animated.View style={[styles.burn, burn]}>
        <Svg viewBox="0 0 120 120" width={size} height={size}>
          <Paint of={[fire, core]} />
          <FlameShape fire={fire} core={core} />
        </Svg>
      </Animated.View>
      <View style={styles.count}>
        <Txt size={run > 9 ? 13 : 15} weight="display" leading={1} center color={ink} maxFontSizeMultiplier={1}>
          {run}
        </Txt>
      </View>
    </Animated.View>
  );
}

/** The XP this lesson will pay so far. It lands when the lesson is finished. */
function Pot({ xp, wait }: { xp: number | null; wait: number }) {
  const reduce = useReducedMotion();
  const [held, setHeld] = useState({ n: xp ?? 0, gain: 0 });
  const thump = useSharedValue(1);
  useEffect(() => {
    if (xp === null || xp === held.n) return;
    const t = setTimeout(
      () => {
        setHeld({ n: xp, gain: xp - held.n });
        if (!reduce) thump.set(withSequence(withTiming(1.34, { duration: 100 }), withSpring(1, WILD)));
      },
      xp > held.n ? wait + 90 : 0,
    );
    return () => clearTimeout(t);
  }, [xp, held.n, wait, reduce, thump]);
  const hit = useAnimatedStyle(() => ({ transform: [{ scale: thump.get() }] }));
  return (
    <View style={styles.pot} accessible accessibilityLabel={xp === null ? undefined : `${held.n} XP when you finish`}>
      <Animated.View style={hit}>
        <Art name="xp" size={34} />
      </Animated.View>
      {xp !== null && (
        <Txt size={20} weight="display" leading={1.1} color={color.goldDark} maxFontSizeMultiplier={1.1} style={styles.sum}>
          {held.n}
        </Txt>
      )}
      {held.gain > 0 && !reduce && <Gain key={held.n} n={held.gain} />}
    </View>
  );
}

function Gain({ n }: { n: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) }));
  }, [t]);
  const rise = useAnimatedStyle(() => ({ opacity: t.get() < 0.6 ? 1 : (1 - t.get()) * 2.5, transform: [{ translateY: 14 + t.get() * 22 }, { scale: 0.7 + Math.min(0.3, t.get()) }] }));
  return (
    <Animated.View style={[styles.gain, rise]}>
      <Txt size={17} weight="display" leading={1.1} color={color.goldDark} maxFontSizeMultiplier={1}>
        +{n}
      </Txt>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  track: { flex: 1, height: THICK + EDGE * 2, borderRadius: 13, padding: EDGE, backgroundColor: color.white },
  fill: { height: THICK, borderRadius: THICK / 2, overflow: 'hidden' },
  arc: { position: 'absolute', left: 0, top: 0 },
  wires: { position: 'absolute', left: EDGE, top: EDGE, pointerEvents: 'none' },
  shine: { position: 'absolute', top: 3.5, left: 8, right: 8, height: 4, borderRadius: 2, backgroundColor: color.gloss },
  sweep: { position: 'absolute', top: 0, bottom: 0, width: 26, backgroundColor: color.gloss },
  station: { position: 'absolute', top: 2, width: 22, height: 22, borderRadius: 11, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
  tip: { position: 'absolute', left: EDGE, top: EDGE + THICK / 2, pointerEvents: 'none' },
  bit: { position: 'absolute' },
  ring: { position: 'absolute', left: -16, top: -16, width: 32, height: 32, borderRadius: 16, borderWidth: 4 },
  flame: { position: 'absolute' },
  burn: { transformOrigin: 'center bottom' },
  count: { position: 'absolute', left: 0, right: 0, bottom: '13%' },
  pot: { flexDirection: 'row', alignItems: 'center', marginLeft: -4, minWidth: 34 },
  sum: { minWidth: 20, textShadowColor: tint(color.gold, 30), textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 0 },
  gain: { position: 'absolute', right: 0, top: 18 },
});
