/** A friend is in a lesson at the same moment: their face drops in to say so, then leaves you to it. */
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Face } from '~/components/Face';
import { Txt } from '~/components/Txt';
import { useLearningToo } from '~/lib/network';
import { color } from '~/theme/tokens';

const STAY_MS = 4500;

export function Company({ lessonId }: { lessonId: string | null }) {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const others = useLearningToo(lessonId);
  // Each friend is announced once a lesson.
  const [told, setTold] = useState<readonly string[]>([]);
  const now = others.filter((o) => !told.includes(o.id));
  const ids = now.map((o) => o.id).join(' ');
  useEffect(() => {
    if (!ids) return;
    const t = setTimeout(() => setTold((before) => [...before, ...ids.split(' ')]), STAY_MS);
    return () => clearTimeout(t);
  }, [ids]);
  if (now.length === 0) return null;
  return (
    <Animated.View entering={reduce ? undefined : FadeInUp.springify().damping(15)} exiting={reduce ? undefined : FadeOutUp.duration(180)} style={[styles.pill, { top: insets.top + 58 }]} accessibilityLiveRegion="polite" accessible>
      {now.slice(0, 2).map((o) => (
        <Face key={o.id} userId={o.id} url={o.avatar} size={32} />
      ))}
      <Txt size={15} weight="heavy" numberOfLines={1} maxFontSizeMultiplier={1.15}>
        {now.length === 1 ? `${now[0].name} is learning too` : `${now[0].name} and ${now.length - 1} more are learning too`}
      </Txt>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pill: { position: 'absolute', alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 9, borderRadius: 24, backgroundColor: color.white, paddingLeft: 7, paddingRight: 17, paddingVertical: 6, pointerEvents: 'none', shadowColor: color.ink, shadowOpacity: 0.16, shadowRadius: 14, shadowOffset: { width: 0, height: 5 } },
});
