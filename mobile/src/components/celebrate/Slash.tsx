/** A torn strip of light rips across the screen with a giant Tey in it. One second, then the score. */
import { useEffect, useEffectEvent, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { seeded } from '@/lib/path/journey';
import { Tey, TeyCoat, type Act } from '~/components/Tey';
import type { FinishKind } from '~/lib/voice';
import { color, dusk, tint } from '~/theme/tokens';
import { Title } from './Glory';
import { Impact } from './Reveal';

export const SLASH_MS = 1150;
const LOOKS: Record<FinishKind, Act[]> = {
  perfect: ['flex', 'blown', 'shades', 'bow'],
  onFire: ['torch', 'rock', 'floss', 'dab'],
  standard: ['yes', 'dab', 'robot', 'clap', 'rock', 'floss', 'shades'],
  practice: ['clap', 'robot', 'dab', 'nice'],
};
let last: Act | null = null;
/** One of his acts for this kind of finish, never the one he did last. */
export function actFor(kind: FinishKind): Act {
  const fresh = LOOKS[kind].filter((a) => a !== last);
  return (last = fresh[Math.floor(Math.random() * fresh.length)]);
}

/** The strip, with torn steps along both edges. */
function strip(seed: number, w: number, tall: number): string {
  const r = seeded(seed);
  const edge = (y: number, back: boolean) => {
    const out: string[] = [];
    const cuts = [0, 0.22 + r() * 0.12, 0.55 + r() * 0.14, 0.82 + r() * 0.08, 1];
    for (let i = 0; i < 4; i++) {
      const lift = (i % 2 ? 1 : -1) * tall * (0.05 + r() * 0.07);
      out.push(`${cuts[i] * w} ${y + lift}`, `${cuts[i + 1] * w + tall * 0.07} ${y + lift}`);
    }
    return back ? out.reverse() : out;
  };
  return `M${[...edge(tall * 0.16, false), ...edge(tall * 0.84, true)].join('L')}Z`;
}

function Strip({ t, i, w, tall, fill }: { t: SharedValue<number>; i: number; w: number; tall: number; fill: string }) {
  const late = i * 45;
  const rip = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - late) / 170));
    const out = Math.min(1, Math.max(0, (t.get() - SLASH_MS + 200 - late) / 160));
    return { transform: [{ rotate: '-9deg' }, { translateX: -w * (1 - p) * (1 - p) * 1.1 + w * 1.1 * out * out + Math.sin(t.get() / 130 + i) * 5 }] };
  });
  return (
    <Animated.View style={[styles.strip, { left: -w * 0.2, width: w * 1.4, height: tall }, rip]}>
      <Svg width={w * 1.4} height={tall}>
        <Path d={strip(i * 9 + 7, w * 1.4, tall)} fill={fill} />
      </Svg>
    </Animated.View>
  );
}

function Fleck({ t, i, w, tall }: { t: SharedValue<number>; i: number; w: number; tall: number }) {
  const [y, size, quick, late] = [((i * 37) % 100) / 100, 7 + ((i * 13) % 11), 0.8 + ((i * 7) % 6) / 6, (i * 53) % 400];
  const fly = useAnimatedStyle(() => {
    const p = Math.max(0, (t.get() - late) / 620) * quick;
    return { opacity: p <= 0 || p >= 1 ? 0 : 1, transform: [{ translateX: -30 + p * (w + 60) }, { translateY: -p * w * 0.158 }, { rotate: '45deg' }] };
  });
  return <Animated.View style={[styles.fleck, { top: tall * (0.1 + y * 0.95), width: size, height: size }, fly]} />;
}

export function Slash({ kind, title, tone, onDone }: { kind: FinishKind; title: string; tone: string; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { width: w, height: h } = useWindowDimensions();
  const [act] = useState(() => actFor(kind));
  const t = useSharedValue(0);
  const done = useEffectEvent(onDone);
  useEffect(() => {
    if (!reduce) t.set(withTiming(SLASH_MS, { duration: SLASH_MS, easing: Easing.linear }));
    const end = setTimeout(() => done(), reduce ? 0 : SLASH_MS);
    return () => clearTimeout(end);
  }, [t, reduce]);
  const size = Math.min(330, w * 0.76);
  const tall = size * 1.42;
  const him = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - 60) / 210));
    const out = Math.min(1, Math.max(0, (t.get() - SLASH_MS + 170) / 170));
    const over = Math.sin(Math.min(1, t.get() / 420) * Math.PI) * 0.1;
    return { opacity: 1 - out, transform: [{ translateX: -w * 1.1 * (1 - p) ** 2 + t.get() * 0.012 }, { rotate: `${(1 - p) * -30 - 5}deg` }, { scale: 0.92 + over - out * 0.35 }] };
  });
  const words = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (t.get() - 150) / 190));
    return { opacity: p, transform: [{ scale: 2.6 - 1.6 * (1 - (1 - p) ** 3) }] };
  });
  const top = h * 0.4 - tall / 2;
  return (
    <Pressable style={[styles.all, { backgroundColor: dusk(tone) }]} onPress={onDone} accessibilityLabel={title}>
      <Animated.View style={[styles.band, { top, height: tall }]}>
        <Strip t={t} i={2} w={w} tall={tall * 1.18} fill={tint(tone, 60)} />
        <Strip t={t} i={1} w={w} tall={tall} fill={color.gold} />
        <Strip t={t} i={0} w={w} tall={tall * 0.86} fill={color.white} />
        {Array.from({ length: 12 }, (_, i) => (
          <Fleck key={i} t={t} i={i} w={w} tall={tall} />
        ))}
        <Animated.View style={him}>
          <TeyCoat coat={kind === 'perfect' ? 'royal' : 'blue'}>
            <Tey act={act} size={size} floating shy />
          </TeyCoat>
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.words, { top: h * 0.4 + tall * 0.52 }, words]}>
        <Title size={52} tone={tone}>
          {title}
        </Title>
      </Animated.View>
      <Impact at={0.4} big={kind === 'perfect'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  all: { flex: 1, overflow: 'hidden' },
  band: { position: 'absolute', left: 0, right: 0, alignItems: 'center', justifyContent: 'center' },
  strip: { position: 'absolute' },
  fleck: { position: 'absolute', left: 0, backgroundColor: color.white, borderRadius: 2 },
  words: { position: 'absolute', left: 16, right: 16 },
});
