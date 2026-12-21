import { Image } from 'expo-image';
import { StyleSheet, View, type DimensionValue } from 'react-native';
import { color, mix, tint } from '~/theme/tokens';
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

/** A course's cover, or its drawing on its topic's colour while there isn't one. */
export function CourseCover({ course, url, width, height, radius = 18 }: { course: Course; url?: string | null; width: DimensionValue; height: number; radius?: number }) {
  return (
    <View style={[styles.box, { width, height, borderRadius: radius, backgroundColor: tint(topicInk(course.category ?? ''), 18) }]}>
      <Art name={courseArt(course)} size={height * 0.62} />
      {url && <Image source={url} style={StyleSheet.absoluteFill} contentFit="cover" transition={180} />}
    </View>
  );
}

const styles = StyleSheet.create({ box: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' } });
