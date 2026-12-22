/** The nine kinds of question. The player owns the answer; these show it and change it. */
import { Fragment, useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, { LinearTransition, useReducedMotion } from 'react-native-reanimated';
import {
  BLANK_RE,
  CAST_NAMES,
  fillBlankBank,
  gradeExercise,
  pairMatchIsRight,
  seededShuffle,
  tapBuildBank,
  type CastId,
  type Exercise,
  type ExerciseResponse,
  type FillBlankExercise,
  type FindBugExercise,
  type MatchPairsExercise,
  type McqExercise,
  type OrderLinesExercise,
  type SortGroupsExercise,
  type TapBuildExercise,
  type TypeAnswerExercise,
} from '@/lib/lesson/blocks';
import type { HintMemory } from '@/lib/lesson/hints';
import { CodeExercise } from '~/components/code/CodeExercise';
import { CodeBlock, InlineText } from '~/components/RichText';
import { Tey, type Act } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { calm } from '~/theme/motion';
import { color, font } from '~/theme/tokens';
import { play } from '~/lib/sounds';
import { CastFace } from './cards/Story';
import { TypingDots } from './cards/Typing';
import { Choice, type Mark } from './Choice';
import { Leaper, LeapGround, useSendOff } from './run/Leaper';
import { land } from './run/moves';

interface ViewProps<E extends Exercise> {
  ex: E;
  response: ExerciseResponse | null;
  onChange: (r: ExerciseResponse | null) => void;
  /** The answer has been checked: show what was right. */
  checked: boolean;
  memory: HintMemory;
}

const move = calm(LinearTransition);
const isCode = (ex: { language?: string }) => Boolean(ex.language && ex.language !== 'plaintext');

/** Someone texts you: they type, then it lands. The answers don't wait for it. */
function Incoming({ text, who }: { text: string; who?: CastId }) {
  const reduce = useReducedMotion();
  const [here, setHere] = useState(reduce);
  useEffect(() => {
    if (here) return;
    const t = setTimeout(() => {
      play('textIn');
      setHere(true);
    }, 850);
    return () => clearTimeout(t);
  }, [here]);
  return (
    <View style={styles.incoming}>
      {who && <CastFace who={who} size={48} />}
      <View style={styles.message}>
        {who && (
          <Txt size={13} weight="heavy" color={color.brand}>
            {CAST_NAMES[who]}
          </Txt>
        )}
        {/* The words hold their place, so nothing jumps when they arrive. */}
        <View style={!here && styles.unsent}>
          <InlineText text={text} size={17} />
        </View>
        {!here && (
          <View style={styles.dots}>
            <TypingDots />
          </View>
        )}
      </View>
    </View>
  );
}

function Mcq({ ex, response, onChange, checked, memory }: ViewProps<McqExercise>) {
  const picked = response?.kind === 'mcq' ? response.optionId : null;
  return (
    <View style={styles.stack}>
      {ex.code && <CodeBlock code={ex.code} />}
      {ex.message && <Incoming text={ex.message} who={ex.character} />}
      <View style={styles.options} accessibilityRole="radiogroup">
        {ex.options.map((o, i) => {
          const mark: Mark = checked ? (o.id === ex.correctOptionId ? 'right' : o.id === picked ? 'wrong' : 'idle') : o.id === picked ? 'picked' : memory.eliminated.includes(o.id) ? 'out' : 'idle';
          return (
            <Animated.View key={o.id} entering={land(i)}>
              <Choice text={o.text} mark={mark} mono={ex.variant === 'predictOutput'} disabled={checked} onPress={() => onChange({ kind: 'mcq', optionId: o.id })} />
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}

function FillBlank({ ex, response, onChange, checked }: ViewProps<FillBlankExercise>) {
  const bank = useMemo(() => fillBlankBank(ex), [ex]);
  const filled = response?.kind === 'fillBlank' ? response.filled : ex.blanks.map(() => null);
  const set = (next: (string | null)[]) => onChange(next.some((f) => f !== null) ? { kind: 'fillBlank', filled: next } : null);
  const code = isCode(ex);
  // Text, blank number, text, blank number...
  const lines = useMemo(() => ex.template.split('\n').map((l) => l.split(BLANK_RE)), [ex.template]);
  return (
    <View style={styles.stack}>
      <View style={[styles.template, styles.over, code && styles.templateCode]}>
        {lines.map((parts, li) => (
          <View key={li} style={styles.templateLine}>
            {parts.map((part, pi) => {
              if (pi % 2 === 1) {
                const n = Number(part) - 1;
                const value = filled[n] ?? null;
                const right = checked && ex.blanks[n]?.answers.some((a) => a.trim() === value?.trim());
                return value === null ? (
                  <View key={pi} style={styles.blank} accessibilityLabel="Empty blank" />
                ) : (
                  <Leaper key={pi} id={value} style={styles.landed}>
                    <Choice compact mono={code} text={value} sound="hopOut" mark={checked ? (right ? 'right' : 'wrong') : 'picked'} disabled={checked} onPress={() => set(filled.map((f, i) => (i === n ? null : f)))} />
                  </Leaper>
                );
              }
              // Words wrap one by one around the blanks; code keeps its spaces.
              const words = code ? [part] : part.split(/(?<=\s)/);
              return (
                <Fragment key={pi}>
                  {words.map((w, wi) => w !== '' && <Txt key={wi} weight={code ? 'mono' : 'semibold'} size={code ? 15 : 18} leading={1.7} color={code ? color.white : color.ink}>{w}</Txt>)}
                </Fragment>
              );
            })}
          </View>
        ))}
      </View>
      <View style={styles.bank}>
        {bank.map((word) => {
          const used = filled.includes(word);
          const free = filled.indexOf(null);
          return used ? (
            <Ghost key={word} text={word} mono={code} />
          ) : (
            <Leaper key={word} id={word} home>
              <Choice compact mono={code} text={word} disabled={checked || free < 0} onPress={() => set(filled.map((f, i) => (i === free ? word : f)))} />
            </Leaper>
          );
        })}
      </View>
    </View>
  );
}

/** Keeps a used tile's place in the bank, so nothing jumps. */
function Ghost({ text, mono }: { text: string; mono?: boolean }) {
  return (
    <View style={styles.ghost} accessibilityElementsHidden>
      <Txt weight={mono ? 'mono' : 'bold'} size={mono ? 15 : 16} style={styles.unseen}>
        {text}
      </Txt>
    </View>
  );
}

function FindBug({ ex, response, onChange, checked, memory }: ViewProps<FindBugExercise>) {
  const picked = response?.kind === 'findBug' ? response.line : null;
  return (
    <View style={styles.options}>
      {ex.lines.map((line, i) => {
        const mark: Mark = checked ? (i === ex.bugLine ? 'right' : i === picked ? 'wrong' : 'idle') : i === picked ? 'picked' : memory.eliminatedLines.includes(i) ? 'out' : 'idle';
        return (
          <Animated.View key={i} entering={land(i)}>
            <Choice text={line || ' '} mono={isCode(ex)} mark={mark} disabled={checked} onPress={() => onChange({ kind: 'findBug', line: i })}>
              <Txt size={13} weight="bold" color={color.textMuted}>
                {i + 1}
              </Txt>
            </Choice>
          </Animated.View>
        );
      })}
      {checked && ex.fix && (
        <Txt size={15} weight="bold" color={color.correctInk}>
          Fixed: {ex.fix}
        </Txt>
      )}
    </View>
  );
}

function OrderLines({ ex, response, onChange, checked }: ViewProps<OrderLinesExercise>) {
  const order = response?.kind === 'orderLines' ? response.order : [];
  const shuffled = useMemo(() => seededShuffle(ex.lines.map((_, i) => i), ex.id), [ex]);
  const set = (next: number[]) => onChange(next.length ? { kind: 'orderLines', order: next } : null);
  const left = shuffled.filter((i) => !order.includes(i));
  return (
    <View style={styles.stack}>
      <View style={[styles.tray, styles.over]}>
        {order.length === 0 && <Txt color={color.textMuted}>Tap the lines below in order</Txt>}
        {order.map((i, pos) => (
          <Animated.View key={i} layout={move}>
            <Leaper id={String(i)} flat>
              <Choice text={ex.lines[i]} mono={isCode(ex)} sound="hopOut" disabled={checked} mark={checked ? (ex.lines[i].trim() === ex.lines[pos]?.trim() ? 'right' : 'wrong') : 'picked'} onPress={() => set(order.filter((x) => x !== i))}>
                <Txt size={14} weight="heavy" color={color.brand}>
                  {pos + 1}
                </Txt>
              </Choice>
            </Leaper>
          </Animated.View>
        ))}
      </View>
      <View style={styles.options}>
        {left.map((i) => (
          <Animated.View key={i} layout={move}>
            <Leaper id={String(i)} home flat>
              <Choice text={ex.lines[i]} mono={isCode(ex)} sound="leap" disabled={checked} onPress={() => set([...order, i])} />
            </Leaper>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const PAIR_INK = [color.brand, color.purple, color.amber, color.green, color.red, color.indigo, color.brandDeep, color.inkSoft];

function MatchPairs({ ex, response, onChange, checked }: ViewProps<MatchPairsExercise>) {
  const matches = response?.kind === 'matchPairs' ? response.matches : {};
  const pending = response?.kind === 'matchPairs' ? response.pendingLeft : undefined;
  const lefts = useMemo(() => seededShuffle(ex.pairs, `${ex.id}-l`), [ex]);
  const rights = useMemo(() => seededShuffle(ex.pairs, `${ex.id}-r`), [ex]);
  const numberOf = (leftId: string) => ex.pairs.findIndex((p) => p.id === leftId);
  const set = (m: Record<string, string>, pendingLeft?: string) => onChange({ kind: 'matchPairs', matches: m, ...(pendingLeft && { pendingLeft }) });
  const without = (leftId: string) => Object.fromEntries(Object.entries(matches).filter(([l]) => l !== leftId));
  const markOf = (leftId: string): Mark => (checked ? (pairMatchIsRight(ex, leftId, matches[leftId]) ? 'right' : 'wrong') : 'picked');
  const badge = (leftId: string) => (
    <View style={[styles.badge, { backgroundColor: PAIR_INK[numberOf(leftId) % PAIR_INK.length] }]}>
      <Txt size={12} weight="heavy" color={color.white}>
        {numberOf(leftId) + 1}
      </Txt>
    </View>
  );
  return (
    <View style={styles.columns}>
      <View style={styles.column}>
        {lefts.map((p) => {
          const joined = p.id in matches;
          return (
            <Choice key={p.id} text={p.left} disabled={checked} mark={joined ? markOf(p.id) : pending === p.id ? 'picked' : 'idle'} onPress={() => (joined ? set(without(p.id)) : set(matches, pending === p.id ? undefined : p.id))}>
              {joined && badge(p.id)}
            </Choice>
          );
        })}
      </View>
      <View style={styles.column}>
        {rights.map((p) => {
          const owner = Object.keys(matches).find((l) => matches[l] === p.id);
          return (
            <Choice
              key={p.id}
              text={p.right}
              mark={owner ? markOf(owner) : 'idle'}
              sound={owner ? 'select' : 'match'}
              disabled={checked || (!owner && !pending)}
              onPress={() => {
                if (owner) set(without(owner), pending);
                else if (pending) set({ ...matches, [pending]: p.id });
              }}
            >
              {owner && badge(owner)}
            </Choice>
          );
        })}
      </View>
    </View>
  );
}

function TapBuild({ ex, response, onChange, checked }: ViewProps<TapBuildExercise>) {
  const bank = useMemo(() => tapBuildBank(ex), [ex]);
  const picked = response?.kind === 'tapBuild' ? response.picked : [];
  const set = (next: number[]) => onChange(next.length ? { kind: 'tapBuild', picked: next } : null);
  const right = checked && gradeExercise(ex, response);
  const code = isCode(ex);
  return (
    <View style={styles.stack}>
      <View style={[styles.sentence, styles.over]}>
        {picked.map((i) => (
          <Animated.View key={i} layout={move}>
            <Leaper id={String(i)}>
              <Choice compact mono={code} text={bank[i]} sound="hopOut" disabled={checked} mark={checked ? (right ? 'right' : 'wrong') : 'picked'} onPress={() => set(picked.filter((x) => x !== i))} />
            </Leaper>
          </Animated.View>
        ))}
      </View>
      <View style={styles.bank}>
        {bank.map((word, i) =>
          picked.includes(i) ? (
            <Ghost key={i} text={word} mono={code} />
          ) : (
            <Leaper key={i} id={String(i)} home>
              <Choice compact mono={code} text={word} disabled={checked} onPress={() => set([...picked, i])} />
            </Leaper>
          ),
        )}
      </View>
      {checked && !right && <Answer text={ex.tiles.join(' ')} />}
    </View>
  );
}

function Answer({ text }: { text: string }) {
  return (
    <View>
      <Txt size={14} weight="heavy" color={color.correctInk}>
        Right answer
      </Txt>
      <Txt size={17} weight="bold">
        {text}
      </Txt>
    </View>
  );
}

function TypeAnswer({ ex, response, onChange, checked }: ViewProps<TypeAnswerExercise>) {
  const text = response?.kind === 'typeAnswer' ? response.text : '';
  const right = checked && gradeExercise(ex, response);
  return (
    <View style={styles.stack}>
      <TextInput
        style={[styles.input, checked && { borderColor: right ? color.correct : color.wrong, backgroundColor: right ? color.correctBg : color.wrongBg }]}
        value={text}
        editable={!checked}
        onChangeText={(t) => onChange(t ? { kind: 'typeAnswer', text: t } : null)}
        placeholder={ex.placeholder ?? 'Type your answer'}
        accessibilityLabel="Your answer"
        placeholderTextColor={color.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />
      {checked && !right && ex.answers[0] && <Answer text={ex.answers[0]} />}
    </View>
  );
}

function SortGroups({ ex, response, onChange, checked }: ViewProps<SortGroupsExercise>) {
  const placed = response?.kind === 'sortGroups' ? response.placed : {};
  const items = useMemo(() => seededShuffle(ex.items, ex.id), [ex]);
  const waiting = items.filter((it) => !placed[it.id]);
  const [chosen, setChosen] = useState<string | null>(null);
  const sendOff = useSendOff();
  // The next item is picked up by itself, so sorting is one tap each.
  const holding = waiting.find((it) => it.id === chosen) ?? waiting[0];
  const put = (groupId: string) => {
    if (!holding) return;
    setChosen(null);
    onChange({ kind: 'sortGroups', placed: { ...placed, [holding.id]: groupId } });
  };
  return (
    <View style={styles.stack}>
      {waiting.length > 0 && (
        <View style={styles.bank}>
          {waiting.map((it) => (
            <Leaper key={it.id} id={it.id} home>
              <Choice compact text={it.text} sound="select" mark={it === holding ? 'picked' : 'idle'} onPress={() => setChosen(it.id)} />
            </Leaper>
          ))}
        </View>
      )}
      <View style={styles.columns}>
        {ex.groups.map((g) => (
          <View key={g.id} style={styles.column}>
            <View
              onStartShouldSetResponderCapture={() => {
                if (holding) sendOff(holding.id);
                return false;
              }}
            >
              <Choice text={g.label} sound="leap" disabled={checked || !holding} onPress={() => put(g.id)} />
            </View>
            {items
              .filter((it) => placed[it.id] === g.id)
              .map((it) => (
                <Leaper key={it.id} id={it.id}>
                  <Choice
                    compact
                    text={it.text}
                    sound="hopOut"
                    disabled={checked}
                    mark={checked ? (it.groupId === g.id ? 'right' : 'wrong') : 'picked'}
                    onPress={() => onChange({ kind: 'sortGroups', placed: Object.fromEntries(Object.entries(placed).filter(([id]) => id !== it.id)) })}
                  />
                </Leaper>
              ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const TITLE: Record<Exercise['kind'], string> = {
  mcq: 'Choose the right answer',
  fillBlank: 'Fill in the blanks',
  findBug: 'Find the mistake',
  orderLines: 'Put these in order',
  matchPairs: 'Match the pairs',
  tapBuild: 'Build the answer',
  typeAnswer: 'Type the answer',
  sortGroups: 'Sort them out',
  writeCode: 'Write and run',
};

/** Longer than this and the question reads better on its own than in a bubble. */
const BUBBLE_MAX = 150;

/** Towards the answers. */
const DOWN = { x: 0.5, y: 0.85 };

/** Tey puts the question in his own bubble. */
export function TeyAsks({ act, text, cue, zap }: { act: Act; text: string; /** Changes put a bolt through him. */ zap?: number; /** Changes make him look up. */ cue?: string | number }) {
  // Left alone too long, he takes it personally.
  const [bored, setBored] = useState<string>();
  const now = `${act}${text}${cue}`;
  useEffect(() => {
    const t = setTimeout(() => setBored(now), 40_000);
    return () => clearTimeout(t);
  }, [now]);
  return (
    <View style={styles.ask}>
      <Tey act={bored === now ? 'sulk' : act} size={86} says={text} look={DOWN} cue={cue} zap={zap} />
      <View style={styles.asked}>
        <View style={styles.askTail} />
        <InlineText text={text} size={19} weight="heavy" />
      </View>
    </View>
  );
}

export function ExerciseView({ zap, ...props }: ViewProps<Exercise> & { /** The bar just struck. */ zap?: number }) {
  const { ex, response, checked } = props;
  const spoken = ex.kind !== 'writeCode' && ex.prompt.length <= BUBBLE_MAX;
  const act: Act = !checked ? (response ? 'chill' : 'hmm') : gradeExercise(ex, response) ? 'nice' : 'oops';
  return (
    <LeapGround>
    <View style={styles.page}>
      <View style={styles.head}>
        <Txt size={13} weight="heavy" caps color={color.correctInk}>
          {TITLE[ex.kind]}
        </Txt>
        {spoken ? (
          <TeyAsks act={act} text={ex.prompt} cue={JSON.stringify(response ?? null)} zap={zap} />
        ) : (
          <InlineText text={ex.prompt} size={21} weight="heavy" />
        )}
      </View>
      <View style={styles.push} />
      {ex.kind === 'mcq' && <Mcq {...props} ex={ex} />}
      {ex.kind === 'fillBlank' && <FillBlank {...props} ex={ex} />}
      {ex.kind === 'findBug' && <FindBug {...props} ex={ex} />}
      {ex.kind === 'orderLines' && <OrderLines {...props} ex={ex} />}
      {ex.kind === 'matchPairs' && <MatchPairs {...props} ex={ex} />}
      {ex.kind === 'tapBuild' && <TapBuild {...props} ex={ex} />}
      {ex.kind === 'typeAnswer' && <TypeAnswer {...props} ex={ex} />}
      {ex.kind === 'sortGroups' && <SortGroups {...props} ex={ex} />}
      {ex.kind === 'writeCode' && <CodeExercise ex={ex} response={props.response?.kind === 'writeCode' ? props.response : null} onChange={props.onChange} checked={props.checked} />}
    </View>
    </LeapGround>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, gap: 14 },
  // Answers sit low, where the thumb already is.
  push: { flexGrow: 1 },
  head: { gap: 8 },
  ask: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  asked: { flex: 1, borderRadius: 22, backgroundColor: color.white, paddingHorizontal: 16, paddingVertical: 14 },
  askTail: { position: 'absolute', left: -6, top: '50%', width: 16, height: 16, borderRadius: 3, backgroundColor: color.white, transform: [{ rotate: '45deg' }] },
  stack: { gap: 24 },
  // Words fly from the bank up into here: they pass over what's below.
  over: { zIndex: 1 },
  landed: { marginHorizontal: 4 },
  options: { gap: 10 },
  incoming: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  unsent: { opacity: 0 },
  dots: { position: 'absolute', left: 16, bottom: 12 },
  message: { alignSelf: 'flex-start', flexShrink: 1, maxWidth: '92%', gap: 2, borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: color.white, paddingHorizontal: 16, paddingVertical: 12 },
  template: { gap: 6 },
  templateCode: { borderRadius: 16, backgroundColor: color.ink, padding: 16 },
  templateLine: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 8, minHeight: 26 },
  blank: { width: 84, height: 42, marginHorizontal: 4, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: color.textMuted },
  bank: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  ghost: { minHeight: 46, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 3, borderRadius: 14, backgroundColor: color.border },
  unseen: { opacity: 0 },
  tray: { backgroundColor: color.white, gap: 10, minHeight: 72, justifyContent: 'center', borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: color.borderStrong, padding: 12 },
  sentence: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, minHeight: 64, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: color.border, paddingBottom: 10 },
  columns: { flexDirection: 'row', gap: 12 },
  column: { flex: 1, gap: 10 },
  badge: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  input: { minHeight: 62, borderWidth: 2, borderColor: color.border, borderRadius: 18, backgroundColor: color.white, paddingHorizontal: 16, fontFamily: font.bold, fontSize: 19, color: color.ink },
});
