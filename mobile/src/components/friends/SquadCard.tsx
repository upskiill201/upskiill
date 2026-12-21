/** The squad: up to six people filling one chest together, week by week. */
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Art } from '~/components/Art';
import { Bar } from '~/components/Bar';
import { Face } from '~/components/Face';
import { ChestArt } from '~/components/prize/Honors';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import type { Squad } from '~/shared/network-types';
import { color, mix } from '~/theme/tokens';

export const CAMP = mix(color.green, 70, color.ink);
export const squadLeft = (s: Squad) => {
  const n = Math.max(0, s.weeklyGoal - s.lessonsThisWeek);
  return s.goalMet || n === 0 ? 'Chest won! Open yours in Quests.' : `${n} ${n === 1 ? 'lesson' : 'lessons'} to the chest`;
};

export function SquadCard({ squad: s }: { squad: Squad | null }) {
  const open = () => {
    haptic.tap();
    play('next');
    router.push('/squad');
  };
  if (!s)
    return (
      <Pressable accessibilityRole="button" accessibilityLabel="Start a squad. Up to six people fill one chest together every week." onPress={open} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
        <Art name="tent" size={88} />
        <View style={styles.flex}>
          <Txt size={23} weight="display" leading={1.1} color={color.white}>
            Start a squad
          </Txt>
          <Txt size={14.5} weight="bold" leading={1.35} color={color.white}>
            Up to six people. One chest to win together, every week.
          </Txt>
        </View>
      </Pressable>
    );
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Your squad, ${s.name}. ${s.lessonsThisWeek} of ${s.weeklyGoal} lessons this week. ${squadLeft(s)}`} onPress={open} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.flex, styles.gap]}>
        <View style={styles.top}>
          <View style={styles.flex}>
            <Txt size={23} weight="display" leading={1.1} numberOfLines={1} color={color.white}>
              {s.name}
            </Txt>
            <Txt size={14.5} weight="bold" color={color.white}>
              {squadLeft(s)}
            </Txt>
          </View>
          <ChestArt state={s.goalMet ? 'ready' : 'locked'} size={74} />
        </View>
        <Bar value={s.lessonsThisWeek / s.weeklyGoal} tone={color.gold} back={color.chip} height={18} />
        <View style={styles.faces}>
          {s.members.map((m, i) => (
            <View key={m.id} style={[styles.face, i > 0 && styles.over, m.learnedToday && styles.lit]}>
              <Face userId={m.id} url={m.avatar} size={34} />
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 28, backgroundColor: CAMP, paddingHorizontal: 18, paddingVertical: 16 },
  pressed: { opacity: 0.9 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  faces: { flexDirection: 'row' },
  face: { borderRadius: 22, borderWidth: 3, borderColor: color.white },
  over: { marginLeft: -8 },
  lit: { borderColor: color.gold },
});
