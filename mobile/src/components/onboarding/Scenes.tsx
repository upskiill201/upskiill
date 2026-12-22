/**
 * The screens between the questions that show instead of ask: a week in the
 * league with your own name in it, friends keeping a fire going, and what
 * you'll be able to do. The people are made up, and it says so.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInLeft, FadeInRight, LinearTransition, useReducedMotion, ZoomIn } from 'react-native-reanimated';
import type { CatalogCourse } from '@/lib/onboarding/v3/catalog';
import { Art } from '~/components/Art';
import { Confetti } from '~/components/Confetti';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { RankMedal } from '~/components/prize/Honors';
import { TopicTile } from '~/components/TopicTile';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { ART } from '~/theme/art';
import { calm, lively, wild } from '~/theme/motion';
import { color, mix, tint } from '~/theme/tokens';

function Example() {
  return (
    <View style={styles.example}>
      <Txt size={12} weight="heavy" caps color={color.textSecondary} maxFontSizeMultiplier={1.1}>
        Example
      </Txt>
    </View>
  );
}

const RIVALS = [
  { id: 'maya-7', name: 'Maya', xp: 310 },
  { id: 'kenji-3', name: 'Kenji', xp: 265 },
  { id: 'sofia-9', name: 'Sofia', xp: 220 },
  { id: 'leo-2', name: 'Leo', xp: 150 },
] as const;
/** Your XP after each lesson: a place further up every time. */
const CLIMB = [40, 170, 240, 285, 340];

export function Race({ name }: { name: string | undefined }) {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(reduce ? CLIMB.length - 1 : 0);
  const won = at === CLIMB.length - 1;
  useEffect(() => {
    if (reduce || won) return;
    const t = setTimeout(() => {
      const last = at + 1 === CLIMB.length - 1;
      setAt(at + 1);
      play(last ? 'rankUp' : 'climb', { rate: last ? 1 : 1 + at * 0.12 });
      haptic[last ? 'success' : 'tap']();
    }, at === 0 ? 1000 : 780);
    return () => clearTimeout(t);
  }, [at, won, reduce]);
  const rows = [...RIVALS.map((r) => ({ ...r, me: false })), { id: 'me', name: name ?? 'You', xp: CLIMB[at], me: true }].sort((x, y) => y.xp - x.xp);
  return (
    <View style={styles.gap}>
      <Example />
      {rows.map((r, i) => (
        <Animated.View key={r.id} layout={reduce ? undefined : lively(LinearTransition)} entering={calm(FadeInDown.delay(i * 60))} style={[styles.row, r.me && styles.me, r.me && won && styles.first]}>
          <View style={styles.rank}>{i < 3 ? <RankMedal rank={(i + 1) as 1 | 2 | 3} size={36} /> : <Txt size={17} weight="display" color={color.textSecondary}>{i + 1}</Txt>}</View>
          <Face userId={r.id} url={null} size={40} />
          <Txt size={17} weight="heavy" numberOfLines={1} style={styles.grow} maxFontSizeMultiplier={1.15}>
            {r.name}
          </Txt>
          <Txt size={15} weight="heavy" color={r.me ? color.brandDeep : color.textSecondary} maxFontSizeMultiplier={1.15}>
            {r.xp} XP
          </Txt>
        </Animated.View>
      ))}
      {won && !reduce && <Confetti pieces={34} top={0.2} />}
    </View>
  );
}

const BEATS = [500, 1100, 1000, 900];
export function Crew({ name }: { name: string | undefined }) {
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(reduce ? BEATS.length : 0);
  useEffect(() => {
    if (reduce || beat >= BEATS.length) return;
    const t = setTimeout(() => {
      setBeat(beat + 1);
      play((['noteFriend', 'cheer', 'like', 'run3'] as const)[beat]);
      haptic[beat === 3 ? 'success' : 'tap']();
    }, BEATS[beat]);
    return () => clearTimeout(t);
  }, [beat, reduce]);
  const lit = beat >= 4;
  return (
    <View style={styles.gap}>
      <Example />
      <View style={styles.talk}>
        {beat >= 1 && (
          <Animated.View entering={lively(FadeInLeft)} style={styles.line}>
            <Face userId="amara-5" url={null} size={44} />
            <View style={styles.said}>
              <Txt size={15.5} weight="bold">
                <Txt weight="heavy">Amara</Txt> got 9 in a row!
              </Txt>
            </View>
          </Animated.View>
        )}
        {beat >= 2 && (
          <Animated.View entering={lively(FadeInRight)} style={[styles.line, styles.mine]}>
            <View style={[styles.said, styles.saidMine]}>
              <Txt size={15.5} weight="heavy" color={color.white}>
                {name ?? 'You'} cheered
              </Txt>
              <Art name="cheer" size={28} />
            </View>
            <Face userId="me" url={null} size={44} />
          </Animated.View>
        )}
        {beat >= 3 && (
          <Animated.View entering={lively(FadeInLeft)} style={styles.line}>
            <Face userId="amara-5" url={null} size={44} />
            <View style={styles.said}>
              <Txt size={15.5} weight="bold">
                Your turn. Keep our fire going!
              </Txt>
            </View>
          </Animated.View>
        )}
      </View>
      <View style={styles.fire}>
        <Animated.View key={String(lit)} entering={lit ? wild(ZoomIn) : FadeIn}>
          <Art name={lit ? 'pace30' : 'pace5'} size={74} />
        </Animated.View>
        <View style={styles.grow}>
          <Txt size={21} weight="display" leading={1.12} color={mix(ART.o, 70, color.ink)}>
            {lit ? 'Everyone learned today' : 'The fire is low'}
          </Txt>
          <Txt size={14.5} weight="bold" color={color.inkSoft}>
            {lit ? 'That keeps it burning for all of you.' : 'It grows with every friend who learns.'}
          </Txt>
        </View>
      </View>
    </View>
  );
}

/** From the course's own promises, never more than it teaches. */
export const promisesOf = (c: CatalogCourse): string[] => [c.outcomes, c.skills, c.realOutputs, c.chapterGoals?.map((g) => g.goal ?? g.title)].find((l) => l && l.length > 0)?.slice(0, 4) ?? [`Finish "${c.firstLesson.title}" today`];

export function Able({ course }: { course: CatalogCourse }) {
  const reduce = useReducedMotion();
  const list = promisesOf(course);
  useEffect(() => {
    if (reduce) return;
    const ts = list.map((_, i) =>
      setTimeout(() => {
        play('match', { rate: 1 + i * 0.1 });
        haptic.tap();
      }, 420 + i * 420),
    );
    return () => ts.forEach(clearTimeout);
    // The list belongs to the course.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, reduce]);
  return (
    <View style={styles.gap}>
      <Animated.View entering={wild(ZoomIn.delay(80))} style={styles.tile}>
        <TopicTile course={course} size={92} />
      </Animated.View>
      {list.map((o, i) => (
        <Animated.View key={o} entering={calm(FadeInDown.delay(360 + i * 420))} style={styles.can}>
          <Animated.View entering={wild(ZoomIn.delay(430 + i * 420))} style={styles.check}>
            <Glyph name="check" size={18} strokeWidth={4.4} color={color.white} />
          </Animated.View>
          <Txt size={16.5} weight="heavy" leading={1.25} style={styles.grow}>
            {o}
          </Txt>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  gap: { gap: 9 },
  grow: { flex: 1 },
  example: { alignSelf: 'flex-start', borderRadius: 9, backgroundColor: color.section, paddingHorizontal: 9, paddingVertical: 3 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 11, borderRadius: 18, backgroundColor: color.section, paddingHorizontal: 12, paddingVertical: 8 },
  me: { backgroundColor: color.selectBg, borderWidth: 2, borderColor: color.brand, zIndex: 2 },
  first: { backgroundColor: tint(color.gold, 34), borderColor: color.gold },
  rank: { width: 36, alignItems: 'center' },
  talk: { minHeight: 168, gap: 10, justifyContent: 'flex-end' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mine: { justifyContent: 'flex-end' },
  said: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 18, borderBottomLeftRadius: 5, backgroundColor: color.section, paddingHorizontal: 14, paddingVertical: 11 },
  saidMine: { borderBottomLeftRadius: 18, borderBottomRightRadius: 5, backgroundColor: color.brand, paddingVertical: 7 },
  fire: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 24, backgroundColor: tint(ART.o, 16), paddingHorizontal: 14, paddingVertical: 10 },
  tile: { alignSelf: 'center', marginBottom: 4 },
  can: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, backgroundColor: color.section, padding: 13 },
  check: { width: 30, height: 30, borderRadius: 15, backgroundColor: color.correct, alignItems: 'center', justifyContent: 'center' },
});
