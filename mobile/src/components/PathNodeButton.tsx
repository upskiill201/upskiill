/**
 * A lesson on the map, Duolingo-deep: an oval coin standing on its own edge, a
 * diagonal shine, a solid white mark. The next lesson wears a ring that fills
 * as the chapter does, and a START flag. When a lesson unlocks, its lock
 * shakes loose and bursts, and the colour floods in.
 */
import { memo, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { ClipPath, Defs, Ellipse, G, Path } from 'react-native-svg';
import { NODE_H, NODE_W } from '@/lib/path/journey';
import type { PathNode } from '@/lib/path/model';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { useStill } from '~/lib/still';
import { SWIPE_MS, touch } from '~/lib/touch';
import { WILD, LIVELY } from '~/theme/motion';
import { alpha, color, shade, tint } from '~/theme/tokens';
import { NodeIcon, type NodeIconName } from './map/NodeIcon';
import { Txt } from './Txt';

/** The face is an oval this tall; the edge under it is DEPTH deep. */
const DEPTH = 8;
const FACE_H = NODE_H - DEPTH;
const RING = 11;
const AEllipse = Animated.createAnimatedComponent(Ellipse);

const RHYTHM: NodeIconName[] = ['star', 'book', 'dumbbell', 'star', 'bulb'];

export function nodeIcon(node: PathNode): NodeIconName {
  if (node.state === 'paywalled') return 'lock';
  if (node.lesson.milestone === 'UNIT_CHALLENGE') return 'trophy';
  if (node.lesson.milestone === 'CHECKPOINT') return 'medal';
  const type = node.lesson.lessonType?.toLowerCase() ?? '';
  if (type.includes('video')) return 'play';
  if (type.includes('audio')) return 'headphones';
  if (type.includes('code')) return 'code';
  return RHYTHM[(node.numberInUnit - 1) % RHYTHM.length];
}

const STATE_LABEL: Record<PathNode['state'], string> = { done: 'done', current: 'up next', locked: 'locked', paywalled: 'not in your plan' };

/** One coin face: the oval, a shine across it, the mark. */
function Coin({ face, mark, id }: { face: string; mark: { name: NodeIconName; ink: string }; id: string }) {
  const s = 30;
  return (
    <Svg width={NODE_W} height={FACE_H}>
      <Defs>
        <ClipPath id={id}>
          <Ellipse cx={NODE_W / 2} cy={FACE_H / 2} rx={NODE_W / 2} ry={FACE_H / 2} />
        </ClipPath>
      </Defs>
      <Ellipse cx={NODE_W / 2} cy={FACE_H / 2} rx={NODE_W / 2} ry={FACE_H / 2} fill={face} />
      <G clipPath={`url(#${id})`}>
        <Path d={`M${NODE_W * 0.18} ${FACE_H + 4}L${NODE_W * 0.62} -4L${NODE_W * 0.8} -4L${NODE_W * 0.36} ${FACE_H + 4}Z`} fill={color.white} opacity={0.2} />
        <Path d={`M${NODE_W * 0.86} -4L${NODE_W * 0.94} -4L${NODE_W * 0.5} ${FACE_H + 4}L${NODE_W * 0.42} ${FACE_H + 4}Z`} fill={color.white} opacity={0.12} />
      </G>
      <G transform={`translate(${(NODE_W - s) / 2} ${(FACE_H - s) / 2}) scale(${s / 24})`}>
        <NodeIcon name={mark.name} ink={mark.ink} cut={face} />
      </G>
    </Svg>
  );
}

/** Ramanujan's perimeter of an ellipse, for the ring's dash. */
const around = (a: number, b: number) => Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));

/** Round the next lesson: how far through this chapter they are. */
function Ring({ tone, part }: { tone: string; part: number }) {
  const reduce = useReducedMotion();
  const rx = NODE_W / 2 + RING;
  const ry = NODE_H / 2 + RING - 2;
  const len = around(rx, ry);
  const fill = useSharedValue(reduce ? part : 0);
  useEffect(() => {
    fill.set(reduce ? part : withDelay(350, withTiming(part, { duration: 900, easing: Easing.out(Easing.cubic) })));
  }, [part, reduce, fill]);
  const arc = useAnimatedProps(() => ({ strokeDashoffset: len * (1 - Math.max(0.04, fill.get())) }));
  const w = rx * 2 + 8;
  const h = ry * 2 + 8;
  return (
    <Svg pointerEvents="none" width={w} height={h} style={[styles.ring, { left: (NODE_W - w) / 2, top: (NODE_H - h) / 2 }]}>
      <Ellipse cx={w / 2} cy={h / 2} rx={rx} ry={ry} stroke={color.border} strokeWidth={8} fill="none" />
      <AEllipse cx={w / 2} cy={h / 2} rx={rx} ry={ry} stroke={tone} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${len}`} animatedProps={arc} transform={`rotate(-90 ${w / 2} ${h / 2})`} />
    </Svg>
  );
}

/** Light breathing out from under the next lesson, so the eye lands there first. */
function Halo({ tone }: { tone: string }) {
  const still = useStill();
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(still ? withTiming(0) : withRepeat(withTiming(1, { duration: 1700, easing: Easing.out(Easing.quad) }), -1));
  }, [still, t]);
  const near = useAnimatedStyle(() => ({ opacity: 0.34 * (1 - t.get()), transform: [{ scale: 1 + t.get() * 0.5 }] }));
  return (
    <>
      <View style={[styles.halo, { backgroundColor: alpha(tone, 0.16) }]} />
      <Animated.View style={[styles.halo, { backgroundColor: tone }, near]} />
    </>
  );
}

function StartFlag({ tone, label }: { tone: string; label: string }) {
  const still = useStill();
  const y = useSharedValue(0);
  useEffect(() => {
    y.set(still ? withTiming(0) : withDelay(300, withRepeat(withTiming(-6, { duration: 760, easing: Easing.inOut(Easing.quad) }), -1, true)));
  }, [still, y]);
  const bob = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.flagWrap, bob]}>
      <View style={styles.flag}>
        <Txt size={15} weight="heavy" caps color={tone} maxFontSizeMultiplier={1.1}>
          {label}
        </Txt>
      </View>
      <View style={styles.tail} />
    </Animated.View>
  );
}

/** The burst when a lesson opens: a ring of light and eight sparks flying out. */
function Burst({ tone, go }: { tone: string; go: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(go, withTiming(1, { duration: 760, easing: Easing.out(Easing.cubic) })));
  }, [go, t]);
  const ring = useAnimatedStyle(() => ({ opacity: t.get() === 0 ? 0 : 1 - t.get(), transform: [{ scale: 0.7 + t.get() * 1.3 }] }));
  return (
    <View pointerEvents="none" style={styles.burst}>
      <Animated.View style={[styles.burstRing, { borderColor: color.gold }, ring]} />
      {Array.from({ length: 8 }, (_, i) => (
        <Spark key={i} angle={(i / 8) * Math.PI * 2 + 0.2} t={t} ink={i % 2 ? color.gold : tint(tone, 40)} />
      ))}
    </View>
  );
}

function Spark({ angle, t, ink }: { angle: number; t: ReturnType<typeof useSharedValue<number>>; ink: string }) {
  const look = useAnimatedStyle(() => {
    const p = t.get();
    const far = 26 + p * 46;
    return { opacity: p === 0 ? 0 : 1 - p * p, transform: [{ translateX: Math.cos(angle) * far }, { translateY: Math.sin(angle) * far * 0.86 }, { scale: 1 - p * 0.6 }, { rotate: `${45 + p * 90}deg` }] };
  });
  return <Animated.View style={[styles.spark, { backgroundColor: ink }, look]} />;
}

export interface Unlocking {
  /** 'to' opens with the burst; 'from' is the lesson just finished, which pops as the light leaves it. */
  role: 'from' | 'to';
  /** When it happens, after the map has walked there. */
  at: number;
}

interface Props {
  node: PathNode;
  tone: string;
  /** How much of this chapter is done, 0–1, for the ring round the next lesson. */
  part?: number;
  unlocking?: Unlocking | null;
  onOpen: (node: PathNode) => void;
}

export const PathNodeButton = memo(function PathNodeButton({ node, tone, part = 0, unlocking, onOpen }: Props) {
  const reduce = useReducedMotion();
  const isNext = node.state === 'current' || node.state === 'paywalled';
  const locked = node.state === 'locked';
  const opening = unlocking?.role === 'to' && !reduce;
  const finishing = unlocking?.role === 'from' && !reduce;
  const icon = nodeIcon(node);
  const gold = node.state === 'done' && (icon === 'trophy' || icon === 'medal');
  const face = locked ? color.border : node.state === 'paywalled' ? color.textMuted : gold ? color.gold : tone;
  const lip = locked ? color.borderStrong : node.state === 'paywalled' ? shade(color.textMuted) : gold ? color.goldDark : shade(tone);

  const press = useSharedValue(0);
  const pop = useSharedValue(1);
  const shake = useSharedValue(0);
  const grey = useSharedValue(opening ? 1 : 0);
  const extras = useSharedValue(opening ? 0 : 1);

  useEffect(() => {
    if (!unlocking || reduce) return;
    const at = unlocking.at;
    if (unlocking.role === 'from') {
      pop.set(withDelay(at, withSequence(withTiming(1.14, { duration: 160 }), withSpring(1, WILD))));
      return;
    }
    // Shown locked first, then it breaks open.
    grey.set(1);
    extras.set(0);
    const t = setTimeout(() => {
      play('run2');
      haptic.success();
    }, at + 420);
    shake.set(withDelay(at, withSequence(withTiming(-1, { duration: 70 }), withRepeat(withTiming(1, { duration: 70 }), 5, true), withTiming(0, { duration: 70 }))));
    grey.set(withDelay(at + 420, withTiming(0, { duration: 260 })));
    pop.set(withDelay(at + 380, withSequence(withTiming(0.8, { duration: 90 }), withTiming(1.28, { duration: 170, easing: Easing.out(Easing.quad) }), withSpring(1, WILD))));
    extras.set(withDelay(at + 700, withTiming(1, { duration: 300 })));
    return () => clearTimeout(t);
  }, [unlocking, reduce, pop, shake, grey, extras]);

  const top = useAnimatedStyle(() => ({ transform: [{ translateY: press.get() * (DEPTH - 2) }] }));
  const body = useAnimatedStyle(() => ({ transform: [{ scale: pop.get() }, { rotate: `${shake.get() * 7}deg` }] }));
  const greyLook = useAnimatedStyle(() => ({ opacity: grey.get() }));
  const later = useAnimatedStyle(() => ({ opacity: extras.get() }));

  return (
    <View style={styles.box}>
      {isNext && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, later]}>
          {node.state === 'current' && <Halo tone={tone} />}
          <Ring tone={node.state === 'paywalled' ? color.textMuted : tone} part={part} />
        </Animated.View>
      )}
      {(opening || finishing) && <Burst tone={tone} go={(unlocking?.at ?? 0) + (opening ? 420 : 60)} />}
      <Animated.View style={body}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Lesson ${node.number}: ${node.lesson.title}, ${STATE_LABEL[node.state]}`}
          hitSlop={8}
          unstable_pressDelay={SWIPE_MS}
          onPressIn={() => {
            press.set(withTiming(1, { duration: 50 }));
            touch('tap', locked ? 'locked' : 'tap');
          }}
          onPressOut={() => press.set(withSpring(0, LIVELY))}
          onPress={() => onOpen(node)}
          style={styles.box}
        >
          <Svg width={NODE_W} height={FACE_H} style={styles.lip}>
            <Ellipse cx={NODE_W / 2} cy={FACE_H / 2} rx={NODE_W / 2} ry={FACE_H / 2} fill={lip} />
          </Svg>
          {opening && (
            <Animated.View style={[styles.lip, greyLook]}>
              <Svg width={NODE_W} height={FACE_H}>
                <Ellipse cx={NODE_W / 2} cy={FACE_H / 2} rx={NODE_W / 2} ry={FACE_H / 2} fill={color.borderStrong} />
              </Svg>
            </Animated.View>
          )}
          <Animated.View style={top}>
            <Coin id={`c${node.lesson.id}`} face={face} mark={{ name: icon, ink: locked ? color.textMuted : color.white }} />
            {opening && (
              <Animated.View style={[StyleSheet.absoluteFill, greyLook]}>
                <Coin id={`g${node.lesson.id}`} face={color.border} mark={{ name: 'lock', ink: color.textSecondary }} />
              </Animated.View>
            )}
          </Animated.View>
        </Pressable>
      </Animated.View>
      {isNext && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, later]}>
          <StartFlag tone={node.state === 'paywalled' ? color.textSecondary : tone} label={node.state === 'paywalled' ? 'Locked' : 'Start'} />
        </Animated.View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  box: { width: NODE_W, height: NODE_H },
  lip: { position: 'absolute', top: DEPTH, left: 0 },
  ring: { position: 'absolute' },
  halo: { position: 'absolute', left: -24, right: -24, top: -22, bottom: -22, borderRadius: 70 },
  flagWrap: { position: 'absolute', bottom: NODE_H + RING + 4, left: -40, right: -40, alignItems: 'center' },
  flag: { backgroundColor: color.white, borderRadius: 14, borderWidth: 2, borderColor: color.border, paddingHorizontal: 16, paddingVertical: 8 },
  tail: { width: 13, height: 13, marginTop: -7.5, backgroundColor: color.white, borderRightWidth: 2, borderBottomWidth: 2, borderColor: color.border, transform: [{ rotate: '45deg' }] },
  burst: { position: 'absolute', left: 0, top: 0, width: NODE_W, height: NODE_H, alignItems: 'center', justifyContent: 'center' },
  burstRing: { position: 'absolute', width: NODE_W + 12, height: NODE_H + 4, borderRadius: NODE_W, borderWidth: 8 },
  spark: { position: 'absolute', width: 10, height: 10, borderRadius: 2.5 },
});
