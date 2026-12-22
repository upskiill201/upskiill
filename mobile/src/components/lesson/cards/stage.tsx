/**
 * What every learning card can do besides showing itself: turn its own pages
 * with the lesson's big button, throw sparks where the finger was, and play
 * differently each time its kind comes up.
 */
import { createContext, use, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { storage } from '~/lib/storage';
import { LIVELY } from '~/theme/motion';
import { color } from '~/theme/tokens';

export interface Cue {
  label: string;
  go: () => void;
}
interface Stage {
  /** While a card has a cue, the lesson's button is the card's. */
  setCue: (cue: Cue | null) => void;
  /** Sparks from the last touch. 0 is a small one. */
  sparks: (heat?: 0 | 1 | 2 | 3) => void;
}
export const CardStage = createContext<Stage>({ setCue: () => undefined, sparks: () => undefined });

/** Gives the big button to the card until `label` is null. */
export function useCue(label: string | null, go: () => void): void {
  const { setCue } = use(CardStage);
  const latest = useRef(go);
  useLayoutEffect(() => {
    latest.current = go;
  });
  useLayoutEffect(() => {
    setCue(label === null ? null : { label, go: () => latest.current() });
    return () => setCue(null);
  }, [label, setCue]);
}
export const useSparks = () => use(CardStage).sparks;

/** How many of this kind came before on this phone, so the next plays another way. */
export function useNth(kind: string): number {
  const [n] = useState(() => Number(storage.get(`nth:${kind}`) ?? 0) || 0);
  useEffect(() => storage.set(`nth:${kind}`, String(n + 1)), [kind, n]);
  return n;
}

function Part({ on, tone }: { on: boolean; tone: string }) {
  const fill = useAnimatedStyle(() => ({ transform: [{ scaleX: withSpring(on ? 1 : 0, LIVELY) }] }));
  return (
    <View style={styles.part}>
      <Animated.View style={[styles.fill, { backgroundColor: tone }, fill]} />
    </View>
  );
}
/** How far through the card they are. */
export function Parts({ at, of, tone = color.brand }: { at: number; of: number; tone?: string }) {
  if (of < 2) return null;
  return (
    <View style={styles.parts} accessible accessibilityLabel={`Part ${Math.min(at + 1, of)} of ${of}`}>
      {Array.from({ length: of }, (_, i) => (
        <Part key={i} on={i <= at} tone={tone} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  parts: { flexDirection: 'row', gap: 5 },
  part: { flex: 1, height: 6, borderRadius: 3, backgroundColor: color.border, overflow: 'hidden' },
  fill: { ...StyleSheet.absoluteFill, borderRadius: 3, transformOrigin: 'left' },
});
