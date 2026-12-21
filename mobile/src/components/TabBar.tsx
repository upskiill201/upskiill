/**
 * The five places, on a round bar floating over the screen (as the website's
 * phone bar does): drawings only, no words; the place you're in sits on a soft
 * tint and pops once when you land; a red dot means something is ready there.
 */
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuestsWaiting } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { useFriendsWaiting } from '~/lib/network';
import { useUnread } from '~/lib/notices';
import { useMe } from '~/lib/queries';
import { play } from '~/lib/sounds';
import { color, tint } from '~/theme/tokens';
import { Face } from './Face';
import { TabArt, type TabArtName } from './TabArt';

const BAR_H = 72;
const GAP = 10;

/** How much of the screen's foot the floating bar covers: tab screens leave this much room at their end. */
export function useTabSpace() {
  const insets = useSafeAreaInsets();
  return BAR_H + GAP + Math.max(insets.bottom - 6, 6) + 12;
}

const TABS: Record<string, { label: string; art: TabArtName | 'face' }> = {
  index: { label: 'Learn', art: 'home' },
  quests: { label: 'Quests', art: 'quests' },
  leagues: { label: 'Leagues', art: 'leagues' },
  friends: { label: 'Friends', art: 'friends' },
  you: { label: 'You', art: 'face' },
};

function Tab({ label, art, on, dot, onPress }: { label: string; art: TabArtName | 'face'; on: boolean; dot: boolean; onPress: () => void }) {
  const reduce = useReducedMotion();
  const { data: me } = useMe();
  const lit = useSharedValue(on ? 1 : 0);
  const pop = useSharedValue(1);
  const press = useSharedValue(1);
  useEffect(() => {
    lit.set(reduce ? (on ? 1 : 0) : withTiming(on ? 1 : 0, { duration: 180 }));
    if (on && !reduce) pop.set(withSequence(withTiming(0.82, { duration: 90 }), withSpring(1, { damping: 7, stiffness: 260 })));
  }, [on, reduce, lit, pop]);
  const tile = useAnimatedStyle(() => ({ opacity: lit.get(), transform: [{ scale: 0.7 + 0.3 * lit.get() }] }));
  const icon = useAnimatedStyle(() => ({ transform: [{ scale: pop.get() * press.get() }] }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: on }}
      accessibilityLabel={dot ? `${label}, something is ready` : label}
      onPressIn={() => press.set(withTiming(0.9, { duration: 80 }))}
      onPressOut={() => press.set(withSpring(1, { damping: 10, stiffness: 400 }))}
      onPress={onPress}
      style={styles.tab}
    >
      <View style={styles.iconBox}>
        <Animated.View style={[styles.tile, tile]} />
        <Animated.View style={icon}>
          {art === 'face' ? (
            <View style={[styles.face, on && styles.faceOn]}>{me ? <Face userId={me.id} url={me.avatarUrl} size={38} /> : <View style={styles.blank} />}</View>
          ) : (
            <TabArt name={art} size={44} />
          )}
        </Animated.View>
        {dot && <Animated.View entering={ZoomIn.springify().damping(9)} style={styles.dot} />}
      </View>
    </Pressable>
  );
}

export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const waiting: Record<string, boolean> = { quests: useQuestsWaiting(), friends: useFriendsWaiting(), you: useUnread() > 0 };
  return (
    <View pointerEvents="box-none" style={[styles.float, { bottom: Math.max(insets.bottom - 6, 6) + GAP }]}>
      <View style={styles.bar} accessibilityRole="tablist">
        {state.routes.map((r, i) => {
          const tab = TABS[r.name];
          if (!tab) return null;
          return (
            <Tab
              key={r.key}
              {...tab}
              on={state.index === i}
              dot={waiting[r.name] === true && state.index !== i}
              onPress={() => {
                haptic.select();
                play('tab');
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
    paddingHorizontal: 8,
    borderRadius: BAR_H / 2,
    backgroundColor: color.white,
    borderWidth: 1,
    borderColor: color.border,
    shadowColor: color.ink,
    shadowOpacity: 0.14,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  tab: { flex: 1, height: BAR_H, alignItems: 'center', justifyContent: 'center' },
  iconBox: { width: 62, height: 56, alignItems: 'center', justifyContent: 'center' },
  tile: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, borderRadius: 18, backgroundColor: color.selectBg, borderWidth: 2, borderColor: tint(color.brand, 30) },
  face: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: color.border, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  faceOn: { borderColor: color.brand },
  blank: { width: 38, height: 38, borderRadius: 19, backgroundColor: color.chip },
  dot: { position: 'absolute', top: 2, right: 6, width: 14, height: 14, borderRadius: 7, borderWidth: 2.5, borderColor: color.white, backgroundColor: color.red },
});
