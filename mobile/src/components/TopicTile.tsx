/** A topic's own drawing on a tile of its colour, with a deeper edge: how a course looks everywhere in the app. */
import { StyleSheet, View } from 'react-native';
import { color, mix, shade, tint } from '~/theme/tokens';
import { Art, topicArt, type ArtName } from './Art';

const INK: Record<string, string> = {
  Coding: color.brand,
  AI: color.purple,
  'Personal Finance': mix(color.green, 88, color.ink),
  Career: mix(color.amber, 60, color.red),
  Business: color.indigo,
  Communication: mix(color.green, 50, color.brand),
  'Leadership & Management': color.red,
  'Negotiation & Conflict': mix(color.red, 55, color.violet),
};
export const topicInk = (category: string) => INK[category] ?? color.brand;

type Course = { title: string; category: string | null };

/** The course's own drawing: its subject's if it has one, else its topic's. */
export const courseArt = (c: Course): ArtName => {
  const own = topicArt(c.title);
  return own === 'book' ? topicArt(c.category ?? '') : own;
};

export function TopicTile({ course, size }: { course: Course; size: number }) {
  const ink = topicInk(course.category ?? '');
  const lip = Math.max(2, Math.round(size * 0.05));
  return (
    <View style={[styles.tile, { width: size, height: size, borderRadius: size * 0.28, backgroundColor: tint(ink, 24), borderBottomWidth: lip, borderBottomColor: tint(shade(ink), 52) }]}>
      <Art name={courseArt(course)} size={size * 0.7} />
    </View>
  );
}

const styles = StyleSheet.create({ tile: { alignItems: 'center', justifyContent: 'center' } });
