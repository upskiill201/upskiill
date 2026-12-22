/**
 * A word that travels. Tapped, it leaves where it was, spins along an arc and
 * snaps into its place; tapped again it hops home. Wrap both homes of the same
 * word in a Leaper with the same id and the flight takes care of itself.
 */
import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ComponentRef, type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { WILD } from '~/theme/motion';

interface Left {
  x: number;
  y: number;
  at: number;
}
interface Seats {
  left: Map<string, Left>;
  /** How to measure whoever is sitting where. */
  at: Map<string, () => void>;
}
const Ground = createContext<Seats | null>(null);
/** The page words leap around on: one per question. */
export function LeapGround({ children }: { children: ReactNode }) {
  const seats = useMemo<Seats>(() => ({ left: new Map(), at: new Map() }), []);
  return <Ground.Provider value={seats}>{children}</Ground.Provider>;
}

/** Something else is about to move this word: note where it is now. */
export function useSendOff(): (id: string) => void {
  const seats = useContext(Ground);
  return (id) => seats?.at.get(id)?.();
}

const FLY_MS = 290;
/** Older than this, it wasn't a tap that brought it here. */
const FRESH_MS = 500;

export function Leaper({ id, home, flat, style, children }: { id: string; /** Its place in the bank, where it hops back to. */ home?: boolean; /** Too long to spin: it glides over with a tilt. */ flat?: boolean; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const seats = useContext(Ground);
  const reduce = useReducedMotion();
  const ref = useRef<ComponentRef<typeof View>>(null);
  const from = useSharedValue({ x: 0, y: 0 });
  const t = useSharedValue(1);
  const squash = useSharedValue(0);
  const seen = useSharedValue(1);

  useLayoutEffect(() => {
    const left = seats?.left.get(id);
    seats?.left.delete(id);
    if (!left || reduce || Date.now() - left.at > FRESH_MS) return;
    seen.set(0);
    ref.current?.measureInWindow((x, y) => {
      from.set({ x: left.x - x, y: left.y - y });
      t.set(0);
      seen.set(1);
      t.set(withTiming(1, { duration: FLY_MS, easing: Easing.inOut(Easing.quad) }));
      squash.set(withDelay(FLY_MS, withSequence(withTiming(1, { duration: 60 }), withSpring(0, WILD))));
    });
    if (home) return;
    play('snap', { wait: FLY_MS / 1000 });
    const land = setTimeout(haptic.tap, FLY_MS);
    return () => clearTimeout(land);
  }, [id, home, seats, reduce, from, t, squash, seen]);

  // Where the finger found it: the other home will want to know.
  const note = () => ref.current?.measureInWindow((x, y) => seats?.left.set(id, { x, y, at: Date.now() }));
  useLayoutEffect(() => {
    seats?.at.set(id, note);
    return () => {
      if (seats?.at.get(id) === note) seats.at.delete(id);
    };
  });

  const fly = useAnimatedStyle(() => {
    const p = t.get();
    const { x, y } = from.get();
    const air = Math.sin(p * Math.PI);
    const turn = (x > 0 ? -1 : 1) * (home ? -1 : 1);
    return {
      opacity: seen.get(),
      zIndex: p < 1 ? 10 : 0,
      transform: [
        { translateX: x * (1 - p) },
        { translateY: y * (1 - p) - air * (home ? 26 : 46) },
        { rotate: `${turn * (flat ? 5 * air : home ? 14 * air : 360 * (1 - p))}deg` },
        { scaleX: 1 + air * (flat ? 0.05 : 0.22) + squash.get() * (flat ? 0.03 : 0.12) },
        { scaleY: 1 + air * (flat ? 0.05 : 0.22) - squash.get() * 0.16 },
      ],
    };
  });
  return (
    <View
      ref={ref}
      collapsable={false}
      style={[{ maxWidth: '100%' }, style]}
      onStartShouldSetResponderCapture={() => {
        note();
        return false;
      }}
    >
      <Animated.View style={fly}>{children}</Animated.View>
    </View>
  );
}
