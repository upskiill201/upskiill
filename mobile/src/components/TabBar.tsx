/**
 * The five places, on a round bar floating over the screen (as the website's
 * phone bar does): drawings only, no words. A light in each place's own colour
 * slides to where you tap, the drawing there acts (the arrow hits, the shield's
 * star spins), and a number says how many things are waiting.
 */
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolateColor, useAnimatedReaction, useAnimatedStyle, useDerivedValue, useReducedMotion, useSharedValue, withSpring, withTiming, ZoomIn, ZoomOut, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLeague, useQuestsWaiting } from '~/lib/habits';
import { placesLost } from '~/lib/league';
import { useFriendsWaiting } from '~/lib/network';
import { useUnread } from '~/lib/notices';
import { useMe } from '~/lib/queries';
import { touch } from '~/lib/touch';
import { lively, LIVELY } from '~/theme/motion';
import { shadow } from '~/theme/shadow';
import { ART } from '~/theme/art';
import { color, tint } from '~/theme/tokens';
import { Face } from './Face';
import { TabArt, type TabArtName } from './TabArt';
import { Txt } from './Txt';

const BAR_H = 72;
const GAP = 10;
const PAD = 8;
const LIGHT = 62;

/** How much of the screen's foot the floating bar covers: tab screens leave this much room at their end. */
export function useTabSpace() {
  const insets = useSafeAreaInsets();
  return BAR_H + GAP + Math.max(insets.bottom - 6, 6) + 12;
}

const TABS: Record<string, { label: string; art: TabArtName | 'face'; tone: string; waiting: (n: number) => string }> = {
  index: { label: 'Learn', art: 'home', tone: color.brand, waiting: String },
  quests: { label: 'Quests', art: 'quests', tone: color.red, waiting: (n) => `${n} ${n === 1 ? 'chest' : 'chests'} to open` },
  leagues: { label: 'Leagues', art: 'leagues', tone: ART.y, waiting: (n) => `you dropped ${n} ${n === 1 ? 'place' : 'places'}` },
  friends: { label: 'Friends', art: 'friends', tone: ART.t, waiting: (n) => `${n} waiting for you` },
  you: { label: 'You', art: 'face', tone: color.purple, waiting: (n) => `${n} new` },
};
const TONES = Object.values(TABS).map((t) => tint(t.tone, 20));
const EDGES = Object.values(TABS).map((t) => tint(t.tone, 46));
const PLACES = TONES.map((_, i) => i);

function Tab({ label, art, tone, waiting, on, at, index, count, onDown, onUp, onPress }: { label: string; art: TabArtName | 'face'; tone: string; waiting: (n: number) => string; on: boolean; at: SharedValue<number>; index: number; count: number; onDown: () => void; onUp: () => void; onPress: () => void }) {
  const reduce = useReducedMotion();
  const { data: me } = useMe();
  const press = useSharedValue(1);
  // Read where the finger is, not where the screen has got to: it lights before the page is ready.
  const lit = useDerivedValue(() => (reduce ? (at.get() === index ? 1 : 0) : withTiming(at.get() === index ? 1 : 0, { duration: 160 })));
  const act = useSharedValue(1);
  useAnimatedReaction(
    () => at.get() === index,
    (here, was) => {
      if (!here || was === null || was || reduce) return;
      act.set(0);
      act.set(withTiming(1, { duration: 620, easing: Easing.linear }));
    },
  );
  const icon = useAnimatedStyle(() => ({ transform: [{ translateY: -2 * lit.get() }, { scale: press.get() * (0.92 + 0.14 * lit.get()) }] }));
  const face = useAnimatedStyle(() => ({ transform: [{ rotate: `${Math.sin(act.get() * Math.PI * 4) * (1 - act.get()) * 14}deg` }] }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: on }}
      accessibilityLabel={count > 0 ? `${label}, ${waiting(count)}` : label}
      onPressIn={() => {
        press.set(withTiming(0.86, { duration: 60 }));
        onDown();
      }}
      onPressOut={() => {
        press.set(reduce ? 1 : withSpring(1, LIVELY));
        onUp();
      }}
      onPress={onPress}
      style={styles.tab}
    >
      <View style={styles.iconBox}>
        <Animated.View style={icon}>
          {art === 'face' ? (
            <Animated.View style={[styles.face, on && { borderColor: tone }, face]}>{me ? <Face userId={me.id} url={me.avatarUrl} size={38} /> : <View style={styles.blank} />}</Animated.View>
          ) : (
            <TabArt name={art} size={44} t={act} />
          )}
        </Animated.View>
        {count > 0 && (
          <Animated.View key={count} entering={lively(ZoomIn)} exiting={ZoomOut.duration(100)} style={styles.count}>
            <Txt size={11.5} weight="heavy" leading={1.2} color={color.white} maxFontSizeMultiplier={1}>
              {count > 9 ? '9+' : count}
            </Txt>
          </Animated.View>
        )}
      </View>
    </Pressable>
  );
}

export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { data: league } = useLeague();
  const counts: Record<string, number> = { quests: useQuestsWaiting(), leagues: placesLost(league), friends: useFriendsWaiting(), you: useUnread() };
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(0);
  // The tab under the finger. A finger that slides off puts it back.
  const at = useSharedValue(state.index);
  const chosen = useRef(state.index);
  const each = wide / state.routes.length;
  const slide = useDerivedValue(() => (reduce ? at.get() : withSpring(at.get(), LIVELY)));
  const light = useAnimatedStyle(() => {
    const p = slide.get();
    // It stretches while it travels and settles round.
    const far = Math.min(1, Math.abs(at.get() - p));
    return { backgroundColor: interpolateColor(p, PLACES, TONES), borderColor: interpolateColor(p, PLACES, EDGES), transform: [{ translateX: PAD + p * each + (each - LIGHT) / 2 }, { scaleX: 1 + far * 0.35 }, { scaleY: 1 - far * 0.16 }] };
  });
  useEffect(() => {
    chosen.current = state.index;
    at.set(state.index);
  }, [state.index, at]);
  return (
    <View pointerEvents="box-none" style={[styles.float, { bottom: Math.max(insets.bottom - 6, 6) + GAP }]}>
      <View style={styles.bar} accessibilityRole="tablist" onLayout={(e) => setWide(e.nativeEvent.layout.width - PAD * 2 - 2)}>
        {wide > 0 && <Animated.View pointerEvents="none" style={[styles.light, light]} />}
        {state.routes.map((r, i) => {
          const tab = TABS[r.name];
          if (!tab) return null;
          return (
            <Tab
              key={r.key}
              {...tab}
              on={state.index === i}
              at={at}
              index={i}
              count={state.index === i ? 0 : (counts[r.name] ?? 0)}
              onDown={() => {
                touch('select', 'tab');
                at.set(i);
              }}
              onUp={() => at.set(chosen.current)}
              onPress={() => {
                chosen.current = i;
                at.set(i);
                const e = emitter.emit({ type: 'tabPress', target: r.key, canPreventDefault: true });
                if (state.index !== i && !e.defaultPrevented) navigateToTab(r.key);
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  float: { position: 'absolute', left: 14, right: 14 },
  bar: {
    height: BAR_H,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: PAD,
    borderRadius: BAR_H / 2,
    backgroundColor: color.white,
    borderWidth: 1,
    borderColor: color.border,
    ...shadow(color.ink, 0.14, 22, 10),
  },
  tab: { flex: 1, height: BAR_H, alignItems: 'center', justifyContent: 'center' },
  iconBox: { width: 62, height: 56, alignItems: 'center', justifyContent: 'center' },
  light: { position: 'absolute', left: 0, top: (BAR_H - 58) / 2 - 1, width: LIGHT, height: 58, borderRadius: 21, borderWidth: 2 },
  face: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: color.border, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  blank: { width: 38, height: 38, borderRadius: 19, backgroundColor: color.chip },
  count: { position: 'absolute', top: -3, right: 0, minWidth: 23, height: 23, borderRadius: 12, borderWidth: 2.5, borderColor: color.white, backgroundColor: color.red, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
});
