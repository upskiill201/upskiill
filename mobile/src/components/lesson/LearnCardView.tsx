/**
 * The Learn phase's cards. The ones that ask something of the learner call
 * `onDone` when it's been done, which unlocks Continue (see needsDoing).
 */
import { Image } from 'expo-image';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { applyStatementChanges, promptLabReply, STATEMENT_SECTIONS, type StatementLine } from '@/lib/lesson/blocks';
import { Button } from '~/components/Button';
import { CodePad } from '~/components/code/CodePad';
import { Glyph } from '~/components/Glyph';
import { CodeBlock, InlineText } from '~/components/RichText';
import { Tey, TeySays } from '~/components/Tey';
import { TeyBadge, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { parseHtml } from '~/lib/html';
import type { Card } from '~/lib/lesson';
import { play, playStep } from '~/lib/sounds';
import { calm, lively } from '~/theme/motion';
import { color, font } from '~/theme/tokens';
import { Chat } from './cards/Chat';
import { Compare } from './cards/Compare';
import { Myth } from './cards/Myth';
import { Reading } from './cards/Reading';
import { Parts, useCue, useSparks } from './cards/stage';
import { Steps } from './cards/Steps';
import { Story } from './cards/Story';
import { Tip } from './cards/Tip';
import { TypingDots } from './cards/Typing';
import { Choice } from './Choice';
import { AudioCard, VideoCard } from './Media';

type Of<K extends Card['kind']> = Extract<Card, { kind: K }>;
interface Doing {
  onDone: () => void;
}

const appear = calm(FadeInDown);
const rise = (order: number) => calm(FadeInDown.delay(120 + order * 90));

function Title({ children }: { children: ReactNode }) {
  return children ? (
    <Txt size={27} weight="display" leading={1.14} accessibilityRole="header">
      {children}
    </Txt>
  ) : null;
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <Txt size={13} weight="heavy" caps color={color.brand}>
      {children}
    </Txt>
  );
}

function Caption({ children }: { children?: string }) {
  return children ? <InlineText text={children} size={15} tone={color.textSecondary} /> : null;
}

/** Cuts the text at each hotspot's first appearance. */
function exploreParts(text: string, hotspots: { phrase: string }[]) {
  const at = hotspots
    .map((h, i) => ({ i, from: text.indexOf(h.phrase), to: text.indexOf(h.phrase) + h.phrase.length }))
    .filter((h) => h.from >= 0)
    .sort((a, b) => a.from - b.from);
  const parts: { text: string; spot: number | null }[] = [];
  let pos = 0;
  for (const h of at) {
    // Two phrases that overlap: the later one is listed under the text instead.
    if (h.from < pos) continue;
    if (h.from > pos) parts.push({ text: text.slice(pos, h.from), spot: null });
    parts.push({ text: text.slice(h.from, h.to), spot: h.i });
    pos = h.to;
  }
  if (pos < text.length) parts.push({ text: text.slice(pos), spot: null });
  return { parts, loose: hotspots.map((_, i) => i).filter((i) => !parts.some((p) => p.spot === i)) };
}

/** Tey, leaning in with one line. */
function Said({ act, line, lineKey }: { act: Act; line: string; lineKey: string | number }) {
  return (
    <View style={styles.leans}>
      <TeyBadge size={52} act={act} says={line} />
      <Animated.View key={lineKey} entering={lively(ZoomIn)} style={styles.said}>
        <InlineText text={line} size={17} weight="bold" />
      </Animated.View>
    </View>
  );
}

function Explore({ card, onDone }: { card: Of<'explore'> } & Doing) {
  const { parts, loose } = useMemo(() => exploreParts(card.text, card.hotspots), [card]);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const sparks = useSparks();
  const tap = (i: number) => {
    setOpen(i);
    haptic.select();
    if (seen.includes(i)) return play('tap');
    const next = [...seen, i];
    setSeen(next);
    // Each find is the next note up.
    playStep(next.length);
    const all = next.length === card.hotspots.length;
    sparks(all ? 2 : 0);
    if (all) onDone();
  };
  const left = card.hotspots.findIndex((_, i) => !seen.includes(i));
  useCue(left < 0 ? null : seen.length === 0 ? 'Show me one' : 'Next one', () => tap(left));
  return (
    <View style={styles.stack}>
      <Parts at={seen.length - 1} of={card.hotspots.length} tone={color.correct} />
      <Title>{card.title ?? 'Tap to explore'}</Title>
      <View style={styles.paper}>
        <Txt size={18} leading={1.7}>
          {parts.map((p, i) =>
            p.spot === null ? (
              p.text
            ) : (
              <Text key={i} accessibilityRole="button" onPress={() => tap(p.spot!)} style={[styles.spot, seen.includes(p.spot) && styles.spotSeen, open === p.spot && styles.spotOpen]}>
                {p.text}
              </Text>
            ),
          )}
        </Txt>
      </View>
      {loose.map((i) => (
        <Choice key={i} compact text={card.hotspots[i].phrase} mark={open === i ? 'picked' : 'idle'} onPress={() => tap(i)} />
      ))}
      {open === null ? (
        <Txt weight="bold" color={color.textSecondary}>
          {card.hotspots.length} things are hiding in here. Tap to find them.
        </Txt>
      ) : (
        <Said act={left < 0 ? 'nice' : 'chill'} line={card.hotspots[open].note} lineKey={open} />
      )}
    </View>
  );
}

function PromptLab({ card, onDone }: { card: Of<'promptLab'> } & Doing) {
  const [picked, setPicked] = useState<number[]>([]);
  const [reply, setReply] = useState<number | null>(null);
  const [writing, setWriting] = useState(false);
  const sparks = useSparks();
  const shown = reply === null || writing ? null : card.replies[reply];
  const reached = reply === card.goal && !writing;
  useEffect(() => {
    if (!writing) return;
    const t = setTimeout(() => {
      setWriting(false);
      play(reply === card.goal ? 'right4' : 'textIn');
      if (reply === card.goal) sparks(2);
    }, 1100);
    return () => clearTimeout(t);
  }, [writing, reply, card.goal, sparks]);
  return (
    <View style={styles.stack}>
      <Title>{card.title ?? 'Prompt Lab'}</Title>
      <InlineText text={card.task} size={17} />
      <View style={styles.paper}>
        <Txt size={17} leading={1.6}>
          {card.base}
          {[...picked].sort((a, b) => a - b).map((p) => (
            <Text key={p} style={styles.added}>
              {' '}
              {card.parts[p].text}
            </Text>
          ))}
        </Txt>
      </View>
      <View style={styles.wrap}>
        {card.parts.map((p, i) => (
          <Choice
            key={i}
            compact
            text={p.label}
            mark={picked.includes(i) ? 'picked' : 'idle'}
            disabled={reached || writing}
            onPress={() => {
              setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i]);
              setReply(null);
            }}
          />
        ))}
      </View>
      {!reached && reply === null && (
        <Button
          label="Send prompt"
          onPress={() => {
            const r = promptLabReply(card.replies, new Set(picked));
            setReply(r);
            setWriting(true);
            play('textOut');
            if (r === card.goal) onDone();
          }}
        />
      )}
      {writing && (
        <View style={[styles.said, styles.waits]}>
          <TypingDots />
        </View>
      )}
      {shown && (
        <Animated.View entering={appear} style={styles.options}>
          <View style={styles.said}>
            <InlineText text={shown.text} size={16.5} weight="medium" />
          </View>
          <TeySays act={reached ? 'nice' : 'hmm'} line={shown.note} lineKey={`${reply}`} />
        </Animated.View>
      )}
    </View>
  );
}

const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const SECTION_LABEL: Record<StatementLine['section'], string> = { income: 'Income', expenses: 'Expenses', assets: 'Assets', liabilities: 'Liabilities' };

function MoneyStatement({ card, onDone }: { card: Of<'statement'> } & Doing) {
  const [picks, setPicks] = useState<number[]>([]);
  const [reading, setReading] = useState(false);
  const lines = picks.reduce((acc, p, i) => applyStatementChanges(acc, card.moves[i].options[p].changes), card.start);
  const last = picks.length > 0 ? card.moves[picks.length - 1].options[picks[picks.length - 1]] : null;
  const move = reading ? undefined : card.moves[picks.length];
  const sum = (s: StatementLine['section'], passiveOnly = false) => lines.filter((l) => l.section === s && (!passiveOnly || l.passive)).reduce((t, l) => t + l.amount, 0);
  const totals = [
    { label: 'Cash flow', value: sum('income') - sum('expenses') },
    { label: 'Money working for you', value: sum('income', true) },
  ];
  const changed = (l: StatementLine) => last?.changes.some((c) => c.section === l.section && c.label === l.label) ?? false;
  return (
    <View style={styles.stack}>
      <Title>{card.title}</Title>
      <Txt size={15} weight="bold" color={color.textSecondary}>
        {card.owner} · {card.period}
      </Txt>
      <View style={styles.pair}>
        {totals.map((t) => (
          <View key={t.label} style={[styles.total, t.value > 0 && styles.totalGood]}>
            <Txt size={12} weight="heavy" color={color.textSecondary}>
              {t.label}
            </Txt>
            <Txt size={22} weight="heavy">
              {money(t.value)}
            </Txt>
          </View>
        ))}
      </View>
      <View style={styles.sheet}>
        {STATEMENT_SECTIONS.map((s) => {
          const rows = lines.filter((l) => l.section === s);
          return (
            <View key={s}>
              <Txt size={13} weight="heavy" color={color.brand}>
                {SECTION_LABEL[s]}
              </Txt>
              {rows.length === 0 && <Txt color={color.textMuted}>Nothing yet</Txt>}
              {rows.map((l) => (
                <View key={l.label} style={[styles.money, changed(l) && styles.moneyLit]}>
                  <Txt size={16} style={styles.flex}>
                    {l.label}
                  </Txt>
                  <Txt size={16} weight="heavy">
                    {money(l.amount)}
                  </Txt>
                </View>
              ))}
            </View>
          );
        })}
      </View>
      {last && <TeySays act={last.best ? 'nice' : 'oops'} line={last.note} lineKey={picks.length} />}
      {move && (
        <View style={styles.options}>
          <Txt size={13} weight="heavy" color={color.textSecondary}>
            Move {picks.length + 1} of {card.moves.length}
          </Txt>
          <InlineText text={move.prompt} size={19} weight="heavy" />
          {move.options.map((o, i) => (
            <Choice
              key={i}
              text={o.text}
              onPress={() => {
                setPicks([...picks, i]);
                const more = picks.length + 1 < card.moves.length;
                setReading(more);
                if (!more) onDone();
              }}
            />
          ))}
        </View>
      )}
      {reading && <Button label="Next move" onPress={() => setReading(false)} />}
    </View>
  );
}

function Check({ card, onDone }: { card: Of<'check'> } & Doing) {
  const [pick, setPick] = useState<number | null>(null);
  const right = pick === card.correctIndex;
  const sparks = useSparks();
  return (
    <View style={styles.stack}>
      <Kicker>Quick check</Kicker>
      <Said act={pick === null ? 'hmm' : right ? 'nice' : 'chill'} line={card.question} lineKey="q" />
      <View style={styles.options}>
        {card.options.map(
          (o, i) =>
            o.trim() !== '' && (
              <Choice
                key={i}
                text={o}
                mark={pick === null ? 'idle' : i === card.correctIndex ? 'right' : i === pick ? 'wrong' : 'idle'}
                disabled={pick !== null}
                onPress={() => {
                  setPick(i);
                  const good = i === card.correctIndex;
                  play(good ? 'right3' : 'wrong');
                  haptic[good ? 'success' : 'error']();
                  if (good) sparks(1);
                  onDone();
                }}
              />
            ),
        )}
      </View>
      {pick !== null && <Said act={right ? 'nice' : 'chill'} line={[right ? "That's right!" : 'Not quite.', card.explanation].filter(Boolean).join(' ')} lineKey={pick} />}
    </View>
  );
}

function TryIt({ card, onDone }: { card: Of<'tryIt'> } & Doing) {
  const [code, setCode] = useState(card.code);
  return (
    <View style={styles.stack}>
      <Title>{card.title ?? 'Try it live'}</Title>
      <Caption>{card.caption}</Caption>
      <CodePad language={card.language ?? 'python'} code={code} onCode={setCode} resetTo={card.code} stdin={card.stdin} database={card.database} page={card.page} storage={card.storage} onRan={(r) => (card.expectError || !r.failed) && onDone()} onUnavailable={onDone} />
      {card.challenge && <TeySays act="point" line={card.challenge} lineKey="challenge" />}
    </View>
  );
}

function LongRead({ title, html }: { title?: string; html: string }) {
  const nodes = useMemo(() => parseHtml(html), [html]);
  return <Reading title={title} nodes={nodes} />;
}
function Notes({ paragraphs }: { paragraphs: string[] }) {
  const nodes = useMemo(() => paragraphs.map((p) => ({ tag: 'p', attrs: {}, children: parseHtml(p) })), [paragraphs]);
  return <Reading nodes={nodes} />;
}

export function LearnCardView({ card, title, goals, onDone }: { card: Card; title: string; goals: string[]; onDone: () => void }) {
  switch (card.kind) {
    case 'intro':
      return (
        <View style={styles.opening}>
          <Animated.View entering={lively(ZoomIn)}>
            <Tey act="yes" size={176} />
          </Animated.View>
          <Animated.View entering={rise(0)}>
            <Txt size={33} weight="display" center leading={1.1} accessibilityRole="header">
              {title || 'In this lesson'}
            </Txt>
          </Animated.View>
          <View style={styles.goals}>
            {goals.map((g, i) => (
              <Animated.View key={i} entering={rise(i + 1)} style={styles.goal}>
                <View style={styles.goalDot}>
                  <Glyph name="check" size={16} strokeWidth={4} color={color.white} />
                </View>
                <View style={styles.flex}>
                  <InlineText text={g} size={16.5} weight="bold" />
                </View>
              </Animated.View>
            ))}
          </View>
        </View>
      );
    case 'text':
      return <Reading nodes={card.nodes} />;
    case 'reading':
      return <LongRead title={card.title} html={card.html} />;
    case 'notes':
      return <Notes paragraphs={card.paragraphs} />;
    case 'code':
      return (
        <View style={styles.options}>
          <CodeBlock code={card.code} />
          <Caption>{card.caption}</Caption>
        </View>
      );
    case 'image':
      return (
        <View style={styles.options}>
          <Image source={card.url} accessibilityLabel={card.alt} style={styles.image} contentFit="contain" transition={120} />
          <Caption>{card.caption}</Caption>
        </View>
      );
    case 'callout':
      return <Tip card={card} />;
    case 'video':
      return <VideoCard card={card} onDone={onDone} />;
    case 'audio':
      return <AudioCard card={card} />;
    case 'check':
      return <Check card={card} onDone={onDone} />;
    case 'story':
      return <Story card={card} onDone={onDone} />;
    case 'chat':
      return <Chat card={card} onDone={onDone} />;
    case 'steps':
      return <Steps card={card} onDone={onDone} />;
    case 'compare':
      return <Compare card={card} />;
    case 'explore':
      return <Explore card={card} onDone={onDone} />;
    case 'myth':
      return <Myth card={card} onDone={onDone} />;
    case 'promptLab':
      return <PromptLab card={card} onDone={onDone} />;
    case 'statement':
      return <MoneyStatement card={card} onDone={onDone} />;
    case 'tryIt':
      return <TryIt card={card} onDone={onDone} />;
    case 'empty':
      return <TeySays act="point" line="No reading in this one. Straight to the practice!" lineKey="empty" />;
  }
}

const styles = StyleSheet.create({
  opening: { alignItems: 'center', gap: 14 },
  goals: { alignSelf: 'stretch', gap: 10, marginTop: 6 },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 20, backgroundColor: color.white, paddingHorizontal: 16, paddingVertical: 14 },
  goalDot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: color.correct },
  flex: { flex: 1 },
  stack: { gap: 18 },
  options: { gap: 10 },
  line: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  pair: { flexDirection: 'row', gap: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  leans: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  waits: { paddingVertical: 14 },
  said: { alignSelf: 'flex-start', flexShrink: 1, maxWidth: '94%', transformOrigin: 'left bottom', gap: 2, borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: color.band, paddingHorizontal: 16, paddingVertical: 12 },
  paper: { borderRadius: 18, borderWidth: 2, borderColor: color.border, padding: 16 },
  spot: { fontFamily: font.heavy, color: color.brand, backgroundColor: color.selectBg },
  spotSeen: { color: color.correctInk, backgroundColor: color.correctBg },
  spotOpen: { color: color.white, backgroundColor: color.brand },
  added: { fontFamily: font.heavy, color: color.brand },
  total: { flex: 1, gap: 2, borderRadius: 16, backgroundColor: color.section, padding: 12 },
  totalGood: { backgroundColor: color.correctBg },
  sheet: { gap: 14, borderRadius: 18, borderWidth: 2, borderColor: color.border, padding: 16 },
  money: { flexDirection: 'row', gap: 12, paddingVertical: 4, paddingHorizontal: 6, marginHorizontal: -6, borderRadius: 8 },
  moneyLit: { backgroundColor: color.selectBg },
  image: { width: '100%', aspectRatio: 4 / 3, borderRadius: 18 },
});
