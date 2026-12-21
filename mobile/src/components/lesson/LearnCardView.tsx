/**
 * The Learn phase's cards. The ones that ask something of the learner call
 * `onDone` when it's been done, which unlocks Continue (see needsDoing).
 */
import { Image } from 'expo-image';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { applyStatementChanges, CAST_NAMES, promptLabReply, STATEMENT_SECTIONS, type StatementLine, type StorySpeaker } from '@/lib/lesson/blocks';
import { Button } from '~/components/Button';
import { CodePad } from '~/components/code/CodePad';
import { Glyph } from '~/components/Glyph';
import { CodeBlock, InlineText, RichText } from '~/components/RichText';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import type { Card } from '~/lib/lesson';
import { color, font } from '~/theme/tokens';
import { Choice } from './Choice';
import { AudioCard, VideoCard } from './Media';

type Of<K extends Card['kind']> = Extract<Card, { kind: K }>;
interface Doing {
  onDone: () => void;
}

const appear = FadeInDown.springify().damping(16).stiffness(200);
const rise = (order: number) => FadeInDown.delay(120 + order * 90).springify().damping(15).stiffness(180);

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

const speakerName = (s: StorySpeaker) => (s === 'narrator' ? null : s === 'tey' ? 'Tey' : CAST_NAMES[s]);

function Story({ card, onDone }: { card: Of<'story'> } & Doing) {
  const [pick, setPick] = useState<number | null>(null);
  const chosen = pick === null ? null : card.choice?.options[pick];
  return (
    <View style={styles.stack}>
      <Title>{card.title}</Title>
      {card.beats.map((b, i) => {
        const name = speakerName(b.speaker);
        return name === null ? (
          <InlineText key={i} text={b.text} size={18} weight="medium" />
        ) : (
          <View key={i} style={styles.said}>
            <Txt size={13} weight="heavy" color={color.brand}>
              {name}
            </Txt>
            <InlineText text={b.text} size={17} />
          </View>
        );
      })}
      {card.choice && (
        <View style={styles.options}>
          <InlineText text={card.choice.prompt} size={19} weight="heavy" />
          {card.choice.options.map((o, i) => (
            <Choice
              key={i}
              text={o.text}
              mark={pick === null ? 'idle' : o.best ? 'right' : i === pick ? 'picked' : 'idle'}
              disabled={pick !== null}
              onPress={() => {
                setPick(i);
                onDone();
              }}
            />
          ))}
        </View>
      )}
      {chosen && <TeySays pose={chosen.best ? 'cheering' : 'thinking'} line={chosen.outcome} lineKey={`${pick}`} />}
    </View>
  );
}

function Chat({ card, onDone }: { card: Of<'chat'> } & Doing) {
  const [said, setSaid] = useState<string[]>([]);
  const shown = Math.min(card.turns.length, said.length + 1);
  const last = card.turns[shown - 1];
  // The last message may have no replies: reading it is the end.
  const finished = shown === card.turns.length && (!last.replies?.length || said.length >= shown);
  const answer = (text: string) => {
    const next = [...said, text];
    setSaid(next);
    const end = card.turns[next.length];
    if (!end || (next.length === card.turns.length - 1 && !end.replies?.length)) onDone();
  };
  useEffect(() => {
    // A one-message chat is done as soon as it's shown.
    if (card.turns.length === 1 && !card.turns[0].replies?.length) onDone();
  }, [card, onDone]);
  return (
    <View style={styles.options}>
      <Kicker>Chat with Tey</Kicker>
      {card.turns.slice(0, shown).map((t, i) => (
        <View key={i} style={styles.options}>
          <Animated.View entering={appear} style={styles.tey}>
            <InlineText text={t.tey} size={17} tone={color.white} />
          </Animated.View>
          {said[i] !== undefined && (
            <Animated.View entering={appear} style={styles.me}>
              <Txt weight="bold">{said[i]}</Txt>
            </Animated.View>
          )}
        </View>
      ))}
      {!finished && (
        <View style={styles.replies}>
          {(last.replies?.length ? last.replies : ['Go on']).map((r) => (
            <Choice key={r} compact text={r} onPress={() => answer(r)} />
          ))}
        </View>
      )}
    </View>
  );
}

function Steps({ card, onDone }: { card: Of<'steps'> } & Doing) {
  const [shown, setShown] = useState(1);
  const all = shown >= card.steps.length;
  return (
    <View style={styles.stack}>
      <Title>{card.title}</Title>
      {card.steps.slice(0, shown).map((s, i) => (
        <Animated.View key={i} entering={appear} style={styles.step}>
          <View style={styles.stepNo}>
            <Txt size={15} weight="heavy" color={color.white}>
              {i + 1}
            </Txt>
          </View>
          <View style={styles.stepBody}>
            <InlineText text={s.title} size={18} weight="heavy" />
            <InlineText text={s.body} size={16.5} weight="medium" />
            {s.code && <CodeBlock code={s.code} />}
          </View>
        </Animated.View>
      ))}
      {!all && (
        <Button
          kind="quiet"
          label={`Step ${shown + 1} of ${card.steps.length}`}
          onPress={() => {
            setShown(shown + 1);
            if (shown + 1 >= card.steps.length) onDone();
          }}
        />
      )}
    </View>
  );
}

function Compare({ card }: { card: Of<'compare'> }) {
  return (
    <View style={styles.stack}>
      <Title>{card.title}</Title>
      <View style={[styles.side, { backgroundColor: color.wrongBg }]}>
        <Txt size={13} weight="heavy" caps color={color.wrongInk}>
          {card.before.label ?? 'Before'}
        </Txt>
        <InlineText text={card.before.text} size={16.5} />
      </View>
      <View style={[styles.side, { backgroundColor: color.correctBg }]}>
        <Txt size={13} weight="heavy" caps color={color.correctInk}>
          {card.after.label ?? 'After'}
        </Txt>
        <InlineText text={card.after.text} size={16.5} />
      </View>
      {card.notes.map((n, i) => (
        <View key={i} style={styles.line}>
          <Glyph name="check" size={20} color={color.correct} />
          <View style={styles.flex}>
            <InlineText text={n} size={16.5} />
          </View>
        </View>
      ))}
    </View>
  );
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

function Explore({ card, onDone }: { card: Of<'explore'> } & Doing) {
  const { parts, loose } = useMemo(() => exploreParts(card.text, card.hotspots), [card]);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const tap = (i: number) => {
    setOpen(i);
    const next = seen.includes(i) ? seen : [...seen, i];
    setSeen(next);
    if (next.length === card.hotspots.length) onDone();
  };
  return (
    <View style={styles.stack}>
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
        <Txt color={color.textSecondary}>Tap each highlighted part to see why it matters.</Txt>
      ) : (
        <TeySays pose="pointing" line={card.hotspots[open].note} lineKey={open} />
      )}
      <Txt size={14} weight="bold" color={color.textSecondary}>
        {seen.length} of {card.hotspots.length} found
      </Txt>
    </View>
  );
}

function Myth({ card, onDone }: { card: Of<'myth'> } & Doing) {
  const [said, setSaid] = useState<boolean[]>([]);
  const i = Math.min(said.length, card.statements.length - 1);
  const answer = (fact: boolean) => {
    const next = [...said, fact];
    setSaid(next);
    if (next.length === card.statements.length) onDone();
  };
  return (
    <View style={styles.stack}>
      <Title>Myth or fact?</Title>
      {card.statements.slice(0, i + 1).map((s, n) => {
        const mine = said[n];
        const right = mine === s.isFact;
        return (
          <Animated.View key={n} entering={appear} style={[styles.side, { backgroundColor: mine === undefined ? color.band : right ? color.correctBg : color.wrongBg }]}>
            <InlineText text={s.text} size={18} weight="bold" />
            {mine !== undefined && (
              <>
                <Txt size={14} weight="heavy" color={right ? color.correctInk : color.wrongInk}>
                  {right ? 'Right' : 'Not quite'}: it&apos;s a {s.isFact ? 'fact' : 'myth'}
                </Txt>
                <InlineText text={s.explain} size={15.5} />
              </>
            )}
          </Animated.View>
        );
      })}
      {said.length < card.statements.length && (
        <View style={styles.pair}>
          <View style={styles.flex}>
            <Choice text="Myth" onPress={() => answer(false)} />
          </View>
          <View style={styles.flex}>
            <Choice text="Fact" onPress={() => answer(true)} />
          </View>
        </View>
      )}
    </View>
  );
}

function PromptLab({ card, onDone }: { card: Of<'promptLab'> } & Doing) {
  const [picked, setPicked] = useState<number[]>([]);
  const [reply, setReply] = useState<number | null>(null);
  const shown = reply === null ? null : card.replies[reply];
  const reached = reply === card.goal;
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
            disabled={reached}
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
            if (r === card.goal) onDone();
          }}
        />
      )}
      {shown && (
        <Animated.View entering={appear} style={styles.options}>
          <View style={styles.said}>
            <InlineText text={shown.text} size={16.5} weight="medium" />
          </View>
          <TeySays pose={reached ? 'cheering' : 'thinking'} line={shown.note} lineKey={`${reply}`} />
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
      {last && <TeySays pose={last.best ? 'cheering' : 'thinking'} line={last.note} lineKey={picks.length} />}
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
  return (
    <View style={styles.stack}>
      <Kicker>Quick check</Kicker>
      <TeySays pose={pick === null ? 'thinking' : right ? 'cheering' : 'pointing'} line={card.question} lineKey="q" />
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
                  onDone();
                }}
              />
            ),
        )}
      </View>
      {pick !== null && <TeySays pose={right ? 'cheering' : 'thinking'} line={[right ? "That's right!" : 'Not quite.', card.explanation].filter(Boolean).join(' ')} lineKey={pick} />}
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
      {card.challenge && <TeySays pose="pointing" line={card.challenge} lineKey="challenge" />}
    </View>
  );
}

const CALLOUT = {
  tip: { label: 'Tip', face: color.band, ink: color.brand, glyph: 'bulb' },
  warning: { label: 'Watch out', face: color.wrongBg, ink: color.wrongInk, glyph: 'flag' },
  remember: { label: 'Remember', face: color.correctBg, ink: color.correctInk, glyph: 'star' },
} as const;

export function LearnCardView({ card, title, goals, onDone }: { card: Card; title: string; goals: string[]; onDone: () => void }) {
  switch (card.kind) {
    case 'intro':
      return (
        <View style={styles.opening}>
          <Animated.View entering={ZoomIn.springify().damping(12)}>
            <Tey pose="cheering" size={176} />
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
      return <RichText nodes={card.nodes} />;
    case 'reading':
      return (
        <View style={styles.stack}>
          <Title>{card.title}</Title>
          <RichText html={card.html} />
        </View>
      );
    case 'notes':
      return (
        <View style={styles.stack}>
          {card.paragraphs.map((p, i) => (
            <InlineText key={i} text={p} size={18} weight="medium" />
          ))}
        </View>
      );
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
    case 'callout': {
      const look = CALLOUT[card.tone];
      return (
        <View style={[styles.side, { backgroundColor: look.face }]}>
          <View style={styles.line}>
            <Glyph name={look.glyph} size={22} color={look.ink} />
            <Txt weight="heavy" color={look.ink}>
              {look.label}
            </Txt>
          </View>
          <InlineText text={card.text} size={18} />
        </View>
      );
    }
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
      return <TeySays pose="pointing" line="No reading in this one. Straight to the practice!" lineKey="empty" />;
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
  said: { alignSelf: 'flex-start', maxWidth: '94%', gap: 2, borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: color.band, paddingHorizontal: 16, paddingVertical: 12 },
  tey: { alignSelf: 'flex-start', maxWidth: '88%', borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: color.brand, paddingHorizontal: 16, paddingVertical: 12 },
  me: { alignSelf: 'flex-end', maxWidth: '80%', borderRadius: 18, borderBottomRightRadius: 6, borderWidth: 2, borderColor: color.border, backgroundColor: color.section, paddingHorizontal: 16, paddingVertical: 10 },
  replies: { alignItems: 'flex-end', gap: 8 },
  step: { flexDirection: 'row', gap: 12 },
  stepNo: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: color.brand },
  stepBody: { flex: 1, gap: 8 },
  side: { gap: 8, borderRadius: 18, padding: 16 },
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
