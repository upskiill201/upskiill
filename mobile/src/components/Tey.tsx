/**
 * Tey, alive (founder, 2026-12-22: a character, never a picture). He breathes,
 * blinks and listens to his music; `act` is what he's doing. With `says` he
 * says it first, then does his act. Poke a big one and he notices.
 */
import { createContext, use, useEffect, useId, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useFrameCallback, useSharedValue } from 'react-native-reanimated';
import { haptic } from '~/lib/haptics';
import { useStill } from '~/lib/still';
import { color, tint } from '~/theme/tokens';
import { born, LOOKS, step, type Act } from './mascot/acts';
import { Fx, UNDER } from './mascot/Fx';
import type { Coat } from './mascot/palette';
import { Rig } from './mascot/Rig';
import { SHOCK_MS, Shock } from './mascot/Shock';
import { Txt } from './Txt';

export type { Act };

/** His box is as wide as his head; arms and jumps may leave it. */
export const TEY_RATIO = 1.14;
const LEFT = 36;
const TOP = 12;
const WIDE = 228;

const CoatOf = createContext<Coat>('blue');
/** Everything Tey wears in here is this colour. */
export const TeyCoat = ({ coat, children }: { coat: Coat; children: ReactNode }) => <CoatOf value={coat}>{children}</CoatOf>;

/** How long he takes to say it. */
export const sayMs = (line: string) => Math.min(3600, 350 + line.length * 42);
/** Poke him once, it's funny. Keep going and he sulks. */
const POKED: Act[] = ['wow', 'scheme', 'oops', 'sulk'];
const AHEAD = { x: 0, y: 0 };

export interface TeyProps {
  size: number;
  act?: Act;
  /** A second of this first: playing it cool before he can't. */
  first?: Act;
  says?: string;
  /** Before he speaks. */
  wait?: number;
  look?: { x: number; y: number };
  /** Changes make him start his act again, with a hop. */
  cue?: string | number;
  /** Standing on something of its own. */
  floating?: boolean;
  /** Facing the other way. */
  flip?: boolean;
  /** Changes put a bolt through him: he lights up down to his wiring. */
  zap?: number;
  /** Not to be poked: he's in a button or a list. */
  shy?: boolean;
}

export function Tey({ size, act = 'chill', first, says, wait = 0, look = AHEAD, cue, floating = false, flip = false, zap = 0, shy = false }: TeyProps) {
  const k = size / WIDE;
  const id = `tey${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const still = useStill();
  const coat = use(CoatOf);

  // Speaking comes first, a poke comes before everything.
  const [spoken, setSpoken] = useState<string>();
  const [begun, setBegun] = useState<string>();
  const [poke, setPoke] = useState(0);
  const [poked, setPoked] = useState(false);
  useEffect(() => {
    if (!says) return;
    const a = setTimeout(() => setBegun(says), wait);
    const b = setTimeout(() => setSpoken(says), wait + sayMs(says));
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [says, wait]);
  useEffect(() => {
    if (poke === 0) return;
    const t = setTimeout(() => setPoked(false), 1700);
    return () => clearTimeout(t);
  }, [poke]);
  const [held, setHeld] = useState(first !== undefined);
  useEffect(() => {
    const t = setTimeout(() => setHeld(false), 1100);
    return () => clearTimeout(t);
  }, []);
  const [shocked, setShocked] = useState(0);
  useEffect(() => {
    if (zap === 0 || still) return;
    const t = setTimeout(() => setShocked(zap), SHOCK_MS);
    return () => clearTimeout(t);
  }, [zap, still]);
  const zapped = zap !== 0 && shocked !== zap && !still;
  const speaking = !still && says !== undefined && begun === says && spoken !== says;
  const now: Act = zapped ? 'zapped' : poked ? POKED[poke % POKED.length] : speaking ? 'talk' : held && first && !still ? first : act;

  const [start] = useState(() => born(now, look.x, look.y));
  const body = useSharedValue(start);
  const { x, y } = look;
  // A new act starts from its first second; so does a cue.
  useEffect(() => {
    body.set((b) => ({ ...b, s: 0 }));
  }, [now, body]);
  useEffect(() => {
    if (cue !== undefined) body.set((b) => ({ ...b, s: 0, popV: b.popV + 8 }));
  }, [cue, body]);
  const life = useFrameCallback((f) => {
    'worklet';
    const dt = Math.min(0.034, (f.timeSincePreviousFrame ?? 16) / 1000);
    body.set(step(body.get(), now, x, y, dt));
  }, false);
  useEffect(() => {
    life.setActive(!still);
    if (still) body.set(born(now, x, y));
  }, [still, life, now, x, y, body]);

  const { mouth, front, fx } = LOOKS[now];
  const big = size >= 80;
  const ink = coat === 'white' ? color.white : color.brand;
  const drawing = (
    <View style={{ position: 'absolute', left: flip ? undefined : -LEFT * k, right: flip ? -LEFT * k : undefined, top: -TOP * k, transform: flip ? [{ scaleX: -1 }] : undefined }}>
      {big && fx && UNDER.has(fx) && !still && <Fx clock={body} k={k} kind={fx} ink={ink} />}
      {zapped && <Shock key={`a${zap}`} k={k} under />}
      <Rig clock={body} k={k} id={id} coat={coat} mouth={mouth} front={front} book={now === 'read'} lit={now === 'torch' && !still} shades={LOOKS[now].shades} ground={big && !floating} />
      {zapped && <Shock key={`b${zap}`} k={k} />}
      {big && fx && !UNDER.has(fx) && !still && <Fx clock={body} k={k} kind={fx} ink={ink} />}
    </View>
  );
  const box = { width: size, height: size * TEY_RATIO };
  if (!big || shy) {
    return (
      <View style={box} accessible={false} importantForAccessibility="no-hide-descendants">
        {drawing}
      </View>
    );
  }
  return (
    <Pressable
      style={box}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      onPress={() => {
        haptic.tap();
        body.set((b) => ({ ...b, popV: b.popV + 9 }));
        setPoke((n) => n + 1);
        setPoked(true);
      }}
    >
      {drawing}
    </Pressable>
  );
}

/** Just him from the shoulders up, in a round frame: chats and headers. */
export function TeyBadge({ size, act, says, cue }: { size: number; act?: Act; says?: string; cue?: string | number }) {
  const inside = size * 0.92;
  return (
    <View style={[styles.badge, { width: size, height: size, borderRadius: size / 2 }]}>
      <View style={{ position: 'absolute', left: (size - inside) / 2, top: size * 0.05 }}>
        <Tey size={inside} act={act} says={says} cue={cue} floating shy />
      </View>
    </View>
  );
}

/** Tey with a speech bubble. A new `lineKey` brings the new line in, and he says it. */
export function TeySays({ act, line, lineKey }: { act: Act; line: string; lineKey: string | number }) {
  return (
    <View style={styles.row}>
      <Tey act={act} size={72} says={line} />
      <Animated.View key={lineKey} entering={FadeIn.duration(180)} style={styles.bubble}>
        <Txt weight="bold" size={15.5}>
          {line}
        </Txt>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { overflow: 'hidden', backgroundColor: tint(color.brand, 24) },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  bubble: { flex: 1, borderWidth: 2, borderColor: color.border, borderRadius: 20, borderBottomLeftRadius: 6, backgroundColor: color.white, paddingHorizontal: 16, paddingVertical: 12 },
});
