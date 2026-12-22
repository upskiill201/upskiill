import { Image } from 'expo-image';
import { createContext, Fragment, use, useMemo, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { isText, parseHtml, textOf, type HtmlElement, type HtmlNode } from '~/lib/html';
import { color, font } from '~/theme/tokens';
import { Txt } from './Txt';

const BLOCK = new Set(['p', 'div', 'section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'pre', 'blockquote', 'img', 'hr', 'figure']);
const isBlock = (n: HtmlNode): n is HtmlElement => !isText(n) && BLOCK.has(n.tag);

/** Bold words can hide under a block until they're tapped. */
export const Covered = createContext<{ open: (words: string) => boolean; lift: (words: string) => void } | null>(null);

function Strong({ text, children }: { text: string; children: ReactNode }) {
  const cover = use(Covered);
  if (!cover) return <Text style={styles.strong}>{children}</Text>;
  const open = cover.open(text);
  return (
    <Text style={[styles.strong, open ? styles.lifted : styles.covered]} accessibilityRole={open ? undefined : 'button'} accessibilityLabel={open ? undefined : 'Hidden words'} onPress={open ? undefined : () => cover.lift(text)}>
      {children}
    </Text>
  );
}

function inline(nodes: HtmlNode[]): ReactNode {
  return nodes.map((n, i) => {
    if (isText(n)) return <Fragment key={i}>{n.text.replace(/\s+/g, ' ')}</Fragment>;
    if (n.tag === 'br') return <Fragment key={i}>{'\n'}</Fragment>;
    if (n.tag === 'strong' || n.tag === 'b' || n.tag === 'th')
      return (
        <Strong key={i} text={textOf(n.children)}>
          {inline(n.children)}
        </Strong>
      );
    if (n.tag === 'em' || n.tag === 'i')
      return (
        <Text key={i} style={styles.em}>
          {inline(n.children)}
        </Text>
      );
    if (n.tag === 'code')
      return (
        <Text key={i} style={styles.code}>
          {textOf(n.children)}
        </Text>
      );
    return <Fragment key={i}>{inline(n.children)}</Fragment>;
  });
}

/** Neighbouring inline nodes become one paragraph; blocks stand alone. */
function groups(nodes: HtmlNode[]): (HtmlElement | HtmlNode[])[] {
  const out: (HtmlElement | HtmlNode[])[] = [];
  for (const n of nodes) {
    if (isBlock(n)) out.push(n);
    else {
      const last = out[out.length - 1];
      if (Array.isArray(last)) last.push(n);
      else if (textOf([n]).trim()) out.push([n]);
    }
  }
  return out;
}

function Blocks({ nodes, size, tone }: { nodes: HtmlNode[]; size: number; tone: string }) {
  return groups(nodes).map((g, i) =>
    Array.isArray(g) ? (
      <Txt key={i} size={size} color={tone} leading={1.5} weight="medium">
        {inline(g)}
      </Txt>
    ) : (
      <Block key={i} el={g} size={size} tone={tone} />
    ),
  );
}

function Block({ el, size, tone }: { el: HtmlElement; size: number; tone: string }) {
  if (/^h[1-6]$/.test(el.tag))
    return (
      <Txt size={size + (Number(el.tag[1]) <= 2 ? 8 : 4)} weight="heavy" leading={1.25} accessibilityRole="header">
        {inline(el.children)}
      </Txt>
    );
  switch (el.tag) {
    case 'ul':
    case 'ol':
      return (
        <View style={styles.list}>
          {el.children
            .filter((c): c is HtmlElement => !isText(c) && c.tag === 'li')
            .map((li, i) => (
              <View key={i} style={styles.item}>
                {el.tag === 'ol' ? (
                  <Txt size={size} weight="heavy" color={color.brand} leading={1.5} style={styles.number}>
                    {Number(el.attrs.start ?? 1) + i}.
                  </Txt>
                ) : (
                  <View style={[styles.dot, { marginTop: size * 0.75 - 4 }]} />
                )}
                <View style={styles.itemBody}>
                  <Blocks nodes={li.children} size={size} tone={tone} />
                </View>
              </View>
            ))}
        </View>
      );
    case 'table':
      return <Table el={el} size={size} />;
    case 'pre':
      return <CodeBlock code={textOf(el.children).replace(/\n+$/, '')} />;
    case 'blockquote':
      return (
        <View style={styles.quote}>
          <Blocks nodes={el.children} size={size} tone={tone} />
        </View>
      );
    case 'img':
      return /^https:\/\//.test(el.attrs.src ?? '') ? <Image source={el.attrs.src} accessibilityLabel={el.attrs.alt} style={styles.image} contentFit="contain" transition={120} /> : null;
    case 'hr':
      return <View style={styles.rule} />;
    default:
      return <Blocks nodes={el.children} size={size} tone={tone} />;
  }
}

function rowsOf(el: HtmlElement): HtmlElement[] {
  return el.children.flatMap((c) => (isText(c) ? [] : c.tag === 'tr' ? [c] : rowsOf(c)));
}

function Table({ el, size }: { el: HtmlElement; size: number }) {
  const rows = rowsOf(el).map((r) => r.children.filter((c): c is HtmlElement => !isText(c)));
  const columns = Math.max(0, ...rows.map((r) => r.length));
  // Two or three columns share the width; more scroll sideways.
  const wide = columns > 3;
  const table = (
    <View style={styles.table}>
      {rows.map((cells, r) => (
        <View key={r} style={[styles.row, r % 2 === 1 && styles.rowTint]}>
          {cells.map((c, i) => (
            <View key={i} style={[styles.cell, wide ? styles.cellFixed : styles.cellFlex]}>
              <Txt size={size - 2} weight={c.tag === 'th' || r === 0 ? 'heavy' : 'semibold'}>
                {inline(c.children)}
              </Txt>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
  return wide ? (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {table}
    </ScrollView>
  ) : (
    table
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <ScrollView horizontal style={styles.codeBlock} contentContainerStyle={styles.codeIn} showsHorizontalScrollIndicator={false}>
      <Txt weight="mono" size={14.5} leading={1.55} color={color.white}>
        {code}
      </Txt>
    </ScrollView>
  );
}

export function RichText({ html, nodes, size = 18, tone = color.ink }: { html?: string; nodes?: HtmlNode[]; size?: number; tone?: string }) {
  const tree = useMemo(() => nodes ?? parseHtml(html ?? ''), [html, nodes]);
  return (
    <View style={styles.stack}>
      <Blocks nodes={tree} size={size} tone={tone} />
    </View>
  );
}

/** One line of lesson text that may hold `code` or **bold**. */
export function InlineText({ text, size = 16, tone = color.ink, weight = 'semibold' }: { text: string; size?: number; tone?: string; weight?: 'medium' | 'semibold' | 'bold' | 'heavy' }) {
  // Plain text, not HTML: its < and & are literal.
  const nodes = useMemo(() => parseHtml(text.replace(/&/g, '&amp;').replace(/</g, '&lt;')), [text]);
  return (
    <Txt size={size} color={tone} weight={weight}>
      {nodes.map((n, i) => (isText(n) ? <Fragment key={i}>{n.text}</Fragment> : <Fragment key={i}>{inline([n])}</Fragment>))}
    </Txt>
  );
}

// strong, em and code sit inside a Txt and inherit its size and colour.
const styles = StyleSheet.create({
  stack: { gap: 14 },
  strong: { fontFamily: font.heavy },
  covered: { color: color.brand, backgroundColor: color.brand },
  lifted: { color: color.brandDeep, backgroundColor: color.selectBg },
  em: { fontStyle: 'italic' },
  code: { fontFamily: font.mono, color: color.brandDeep, backgroundColor: color.band },
  list: { gap: 10 },
  item: { flexDirection: 'row', gap: 12 },
  number: { minWidth: 22 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.brand },
  itemBody: { flex: 1, gap: 8 },
  quote: { gap: 8, borderRadius: 16, backgroundColor: color.band, padding: 16 },
  image: { width: '100%', aspectRatio: 16 / 10, borderRadius: 16 },
  rule: { height: 2, backgroundColor: color.border },
  table: { borderWidth: 2, borderColor: color.border, borderRadius: 14, overflow: 'hidden' },
  row: { flexDirection: 'row' },
  rowTint: { backgroundColor: color.section },
  cell: { paddingHorizontal: 12, paddingVertical: 10 },
  cellFlex: { flex: 1 },
  cellFixed: { width: 132 },
  codeBlock: { flexGrow: 0, borderRadius: 16, backgroundColor: color.ink },
  codeIn: { padding: 16 },
});
