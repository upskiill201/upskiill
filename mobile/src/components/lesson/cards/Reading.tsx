/**
 * Reading, a bite at a time: stacking up, one big page after another, or with
 * the words that matter covered until you lift them.
 */
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Covered, RichText } from '~/components/RichText';
import { Txt } from '~/components/Txt';
import { hasBold, htmlBites } from '~/lib/bites';
import { haptic } from '~/lib/haptics';
import { isText, textOf, type HtmlNode } from '~/lib/html';
import { play } from '~/lib/sounds';
import { lively } from '~/theme/motion';
import { dealIn, dealOut } from '../run/moves';
import { Parts, useCue, useNth, useSparks } from './stage';

const boldIn = (nodes: HtmlNode[]): string[] => nodes.flatMap((n) => (isText(n) ? [] : n.tag === 'strong' || n.tag === 'b' ? [textOf(n.children)] : boldIn(n.children)));
/** Pages with a wide or tall thing in them need the room as it is. */
const plain = (nodes: HtmlNode[]) => nodes.every((n) => isText(n) || !['table', 'pre', 'img', 'figure', 'blockquote'].includes(n.tag));

export function Reading({ title, nodes }: { title?: string; nodes: HtmlNode[] }) {
  const parts = useMemo(() => htmlBites(nodes), [nodes]);
  const n = useNth('reading');
  const [at, setAt] = useState(0);
  const [lifted, setLifted] = useState<string[]>([]);
  const sparks = useSparks();
  const bold = useMemo(() => parts.some(hasBold), [parts]);
  const ways = (['stack', 'pages', 'covered'] as const).filter((w) => w !== 'covered' || bold);
  const way = ways[n % ways.length];
  const hidden = way === 'covered' ? boldIn(parts[at] ?? []).filter((w) => !lifted.includes(w)) : [];
  const more = at + 1 < parts.length;
  const lift = (words: string) => {
    play('match');
    haptic.select();
    sparks(0);
    setLifted((l) => [...l, words]);
  };
  useCue(hidden.length ? 'Show me' : more ? 'Continue' : null, () => {
    if (hidden.length) {
      play('match');
      return setLifted([...lifted, ...hidden]);
    }
    play('leap');
    setAt(at + 1);
  });
  const page = parts[at] ?? [];
  const body =
    way === 'pages' ? (
      <View style={styles.page}>
        <Animated.View key={at} entering={at ? dealIn : undefined} exiting={dealOut}>
          <RichText nodes={page} size={plain(page) && textOf(page).length < 170 ? 23 : 18} />
        </Animated.View>
      </View>
    ) : (
      parts.slice(0, at + 1).map((p, i) => (
        <Animated.View key={i} entering={i ? lively(FadeInDown) : undefined} style={i < at && styles.past}>
          <RichText nodes={p} size={i === at ? 19 : 17} />
        </Animated.View>
      ))
    );
  return (
    <View style={styles.stack}>
      <Parts at={at} of={parts.length} />
      {title && (
        <Txt size={at && way === 'pages' ? 17 : 26} weight="display" leading={1.14} accessibilityRole="header">
          {title}
        </Txt>
      )}
      {way === 'covered' ? <Covered value={{ open: (w) => lifted.includes(w), lift }}>{body}</Covered> : body}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 16 },
  page: { minHeight: 210, justifyContent: 'center' },
  past: { opacity: 0.6 },
});
