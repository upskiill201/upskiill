'use client';

/**
 * The Teyro Originals Learn formats (docs/ORIGINALS_PLAYBOOK.md §4), one
 * screen each:
 *
 *   reading   a proper article page that scrolls
 *   story     a scene with the cast, ending in a decision
 *   chat      Tey teaches in a chat; tap a reply to move it along
 *   steps     a worked example, revealed one step at a time
 *   compare   before / after, with what changed
 *   explore   a real artefact with tappable phrases
 *   myth      quick-fire: myth or fact?
 *   promptLab build a prompt from parts, send it to a practice AI
 *   statement a live income statement and balance sheet, played move by move
 *   tryIt     runnable Python (components/code), done once it runs cleanly
 *
 * None of these cost hearts. The interactive ones call `onDone` once the
 * learner has finished them (the player holds Continue until then); `done`
 * re-opens a finished card fully revealed when the learner swipes back.
 */

import DOMPurify from 'dompurify';
import { motion, useReducedMotion } from 'framer-motion';
import { Emblem, type EmblemName } from '@/components/art/Emblem';
import { Glyph } from '@/components/art/Glyph';
import { useEffect, useMemo, useRef, useState } from 'react';
import { applyStatementChanges, CAST_NAMES, promptLabReply, type RichLearnCard, type StatementLine, type StorySpeaker } from '@/lib/lesson/blocks';
import { inlineMarkdown } from '@/lib/lesson/inlineMarkdown';
import { playHaptic } from '@/lib/haptics';
import { playSound } from '@/lib/audio/lessonSounds';
import { CodeBlock } from '../code/CodeBlock';
import { TryItCard } from '@/components/code/TryItCard';
import { TeySays } from '../TeySays';
import styles from '../Lesson.module.css';

const sanitize = (raw: string) => DOMPurify.sanitize(raw, { USE_PROFILES: { html: true } });

/** Kinds that must be finished before Continue lights up. */
export const GATED_RICH_KINDS = new Set<RichLearnCard['kind']>(['story', 'chat', 'steps', 'explore', 'myth', 'promptLab', 'statement', 'tryIt']);

/** A story without a decision has nothing to finish. */
export function richCardNeedsAction(card: RichLearnCard): boolean {
  if (card.kind === 'story') return Boolean(card.choice);
  return GATED_RICH_KINDS.has(card.kind);
}

function tap(n = 0) {
  playSound('select', n);
  playHaptic('selection', false);
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[24px] border-2 border-[var(--border)] bg-white p-5 md:p-7 ${className}`}
      style={{ boxShadow: '0 4px 0 var(--border)' }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <h2 className="text-[20px] md:text-[22px] font-extrabold text-ink leading-tight">{children}</h2>;
}

/** A chunky choice button, the same feel as exercise tiles. */
function ChoiceButton({
  onClick,
  disabled,
  tone = 'idle',
  children,
}: {
  onClick?: () => void;
  disabled?: boolean;
  tone?: 'idle' | 'picked' | 'good' | 'bad';
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const border =
    tone === 'good'
      ? 'var(--lesson-correct)'
      : tone === 'bad'
        ? 'var(--lesson-wrong)'
        : tone === 'picked'
          ? 'var(--color-brand)'
          : 'var(--border)';
  const bg =
    tone === 'good'
      ? 'var(--lesson-correct-bg)'
      : tone === 'bad'
        ? 'var(--lesson-wrong-bg)'
        : tone === 'picked'
          ? 'var(--lesson-select-bg)'
          : 'var(--bg-card)';
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled || reduce ? undefined : { y: 2 }}
      className="w-full min-h-[52px] rounded-[16px] border-2 px-4 py-3 text-left text-[16px] font-bold text-ink leading-snug cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
      style={{ borderColor: border, backgroundColor: bg, boxShadow: `0 3px 0 ${border}` }}
    >
      {children}
    </motion.button>
  );
}

// ─── Reading ──────────────────────────────────────────────────────────────

function Reading({ card }: { card: Extract<RichLearnCard, { kind: 'reading' }> }) {
  return (
    <Panel>
      <CardTitle>{card.title}</CardTitle>
      <article
        className={`${styles.prose} ${card.title ? 'mt-3' : ''} text-[17px] md:text-[18px] leading-[1.7] text-ink`}
        dangerouslySetInnerHTML={{ __html: sanitize(inlineMarkdown(card.html)) }}
      />
    </Panel>
  );
}

// ─── Story ────────────────────────────────────────────────────────────────

function speakerName(s: StorySpeaker): string | null {
  if (s === 'narrator') return null;
  if (s === 'tey') return 'Tey';
  return CAST_NAMES[s];
}

function Story({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'story' }>;
  done: boolean;
  onDone: () => void;
}) {
  const [pick, setPick] = useState<number | null>(done && card.choice ? Math.max(0, card.choice.options.findIndex((o) => o.best)) : null);
  const chosen = pick !== null && card.choice ? card.choice.options[pick] : null;

  return (
    <div className="flex flex-col gap-4">
      <Panel className="flex flex-col gap-3.5">
        <p className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[var(--brand-purple)]">
          <Emblem name="sparkle" size={18} />
          {card.title ?? 'Story'}
        </p>
        {card.beats.map((b, i) => {
          const name = speakerName(b.speaker);
          return name ? (
            <p key={i} className="text-[17px] leading-[1.6] text-ink">
              <span className="font-extrabold" style={{ color: b.speaker === 'tey' ? 'var(--color-brand)' : 'var(--brand-purple)' }}>
                {name}:
              </span>{' '}
              <span className="font-semibold">{b.text}</span>
            </p>
          ) : (
            <p key={i} className="text-[17px] leading-[1.6] font-medium italic text-[var(--text-secondary)]">
              {b.text}
            </p>
          );
        })}
      </Panel>

      {card.choice && (
        <>
          <p className="text-[18px] font-extrabold text-ink leading-snug">{card.choice.prompt}</p>
          <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Your decision">
            {card.choice.options.map((o, i) => (
              <ChoiceButton
                key={i}
                disabled={pick !== null}
                tone={pick === null ? 'idle' : i === pick ? (o.best ? 'good' : 'picked') : o.best ? 'good' : 'idle'}
                onClick={() => {
                  tap(i);
                  setPick(i);
                  playSound(o.best ? 'correct' : 'cardNext');
                  onDone();
                }}
              >
                {o.text}
              </ChoiceButton>
            ))}
          </div>
          {chosen && (
            <TeySays pose={chosen.best ? 'cheering' : 'thinking'} lineKey={`story-${card.id}-${pick}`}>
              {chosen.outcome}
            </TeySays>
          )}
        </>
      )}
    </div>
  );
}

// ─── Chat with Tey ────────────────────────────────────────────────────────

function Chat({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'chat' }>;
  done: boolean;
  onDone: () => void;
}) {
  // How many Tey turns are on screen, and what the learner said after each.
  const [shown, setShown] = useState(done ? card.turns.length : 1);
  const [said, setSaid] = useState<string[]>(() => (done ? card.turns.map((t) => t.replies?.[0] ?? '') : []));
  const last = card.turns[shown - 1];
  const finished = shown >= card.turns.length && (!last?.replies?.length || said.length >= shown);

  useEffect(() => {
    if (finished && !done) onDone();
  }, [finished, done, onDone]);

  const reply = (text: string, i: number) => {
    tap(i);
    setSaid((s) => [...s, text]);
    if (shown < card.turns.length) {
      playSound('cardNext');
      setShown((n) => n + 1);
    }
  };

  return (
    <Panel className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[var(--color-brand)]">
        <Emblem name="bubble" size={18} />
        Chat with Tey
      </p>
      {card.turns.slice(0, shown).map((t, i) => (
        <div key={i} className="flex flex-col gap-2">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="self-start max-w-[88%] rounded-[18px] rounded-bl-[6px] px-4 py-3 text-[16.5px] font-semibold leading-snug text-white whitespace-pre-line"
            style={{ backgroundColor: 'var(--color-brand)' }}
          >
            {t.tey}
          </motion.div>
          {said[i] && (
            <div
              className="self-end max-w-[80%] rounded-[18px] rounded-br-[6px] border-2 px-4 py-2.5 text-[16px] font-bold text-ink"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-section)' }}
            >
              {said[i]}
            </div>
          )}
        </div>
      ))}
      {!finished && (
        <div className="mt-1 flex flex-wrap justify-end gap-2" aria-label="Your reply">
          {(last?.replies?.length ? last.replies : ['Go on']).map((r, i) => (
            <button
              key={r}
              type="button"
              onClick={() => reply(r, i)}
              className="rounded-full border-2 px-4 py-2 text-[15px] font-extrabold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
              style={{ borderColor: 'var(--color-brand)', color: 'var(--color-brand)', boxShadow: '0 3px 0 var(--color-brand)' }}
            >
              {r}
            </button>
          ))}
        </div>
      )}
    </Panel>
  );
}

// ─── Step-by-step walkthrough ─────────────────────────────────────────────

function Steps({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'steps' }>;
  done: boolean;
  onDone: () => void;
}) {
  const [shown, setShown] = useState(done ? card.steps.length : 1);
  const all = shown >= card.steps.length;

  useEffect(() => {
    if (all && !done) onDone();
  }, [all, done, onDone]);

  return (
    <div className="flex flex-col gap-3">
      <CardTitle>{card.title}</CardTitle>
      <ol className="flex flex-col gap-3">
        {card.steps.slice(0, shown).map((s, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Panel className="flex gap-4">
              <span
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-[16px] font-extrabold text-white"
                style={{ backgroundColor: 'var(--color-brand)' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex flex-col gap-2">
                <p className="text-[17px] font-extrabold text-ink leading-snug">{s.title}</p>
                <p className="text-[16px] font-semibold leading-[1.55] text-[var(--text-secondary)] whitespace-pre-line">{s.body}</p>
                {s.code && <CodeBlock code={s.code} language={s.language ?? 'plaintext'} compact />}
              </div>
            </Panel>
          </motion.li>
        ))}
      </ol>
      {!all && (
        <ChoiceButton
          onClick={() => {
            tap(shown);
            playSound('cardNext');
            setShown((n) => n + 1);
          }}
        >
          <span className="flex items-center justify-center gap-2 text-[var(--color-brand)]">
            <Glyph name="arrowDown" className="w-5 h-5 stroke-[2.6]" />
            Next step ({shown + 1} of {card.steps.length})
          </span>
        </ChoiceButton>
      )}
    </div>
  );
}

// ─── Before / After ───────────────────────────────────────────────────────

function Compare({ card }: { card: Extract<RichLearnCard, { kind: 'compare' }> }) {
  const sides = [
    { side: card.before, label: card.before.label ?? 'Before', tone: 'var(--lesson-wrong)', bg: 'var(--lesson-wrong-bg)', glyph: 'wrong' as EmblemName },
    { side: card.after, label: card.after.label ?? 'After', tone: 'var(--lesson-correct)', bg: 'var(--lesson-correct-bg)', glyph: 'right' as EmblemName },
  ];
  return (
    <div className="flex flex-col gap-3">
      <CardTitle>{card.title}</CardTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {sides.map(({ side, label, tone, bg, glyph }) => (
          <div key={label} className="min-w-0 rounded-[20px] border-2 p-4" style={{ borderColor: tone, backgroundColor: bg }}>
            <p className="flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-[0.08em]" style={{ color: tone }}>
              <Emblem name={glyph} size={18} />
              {label}
            </p>
            <p className="mt-2 text-[16px] font-semibold leading-[1.55] text-ink whitespace-pre-line [overflow-wrap:anywhere]">{side.text}</p>
          </div>
        ))}
      </div>
      <Panel>
        <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-[var(--text-secondary)]">What changed</p>
        <ul className="mt-2.5 flex flex-col gap-2">
          {card.notes.map((n, i) => (
            <li key={i} className="flex gap-2.5 text-[16px] font-semibold leading-snug text-ink">
              <Glyph name="chevron" className="w-5 h-5 shrink-0 mt-px text-[var(--color-brand)]" />
              {n}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

// ─── Tap to explore ───────────────────────────────────────────────────────

function Explore({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'explore' }>;
  done: boolean;
  onDone: () => void;
}) {
  const [seen, setSeen] = useState<Set<number>>(() => new Set(done ? card.hotspots.map((_, i) => i) : []));
  const [open, setOpen] = useState<number | null>(null);

  // Split the text around each hotspot's first appearance, in reading order.
  const parts = useMemo(() => {
    const marks = card.hotspots
      .map((h, i) => ({ i, at: card.text.indexOf(h.phrase), len: h.phrase.length }))
      .filter((m) => m.at >= 0)
      .sort((a, b) => a.at - b.at);
    const out: ({ text: string } | { hotspot: number; text: string })[] = [];
    let pos = 0;
    for (const m of marks) {
      if (m.at < pos) continue; // overlapping phrases: first one wins
      out.push({ text: card.text.slice(pos, m.at) });
      out.push({ hotspot: m.i, text: card.text.slice(m.at, m.at + m.len) });
      pos = m.at + m.len;
    }
    out.push({ text: card.text.slice(pos) });
    return out;
  }, [card.text, card.hotspots]);

  const all = seen.size >= card.hotspots.length;
  useEffect(() => {
    if (all && !done) onDone();
  }, [all, done, onDone]);

  const openHotspot = (i: number) => {
    tap(i);
    setOpen(i);
    setSeen((s) => new Set(s).add(i));
  };

  return (
    <div className="flex flex-col gap-3">
      <CardTitle>{card.title}</CardTitle>
      <p className="text-[14px] font-bold text-[var(--text-secondary)]">
        Tap each highlighted part ({seen.size} of {card.hotspots.length})
      </p>
      <Panel>
        <p className="text-[16.5px] leading-[2] font-semibold text-ink whitespace-pre-line">
          {parts.map((p, k) =>
            'hotspot' in p ? (
              // A span, not a <button>: browsers force buttons to inline-block,
              // which breaks a long phrase out of the sentence it belongs to.
              <span
                key={k}
                role="button"
                tabIndex={0}
                onClick={() => openHotspot(p.hotspot)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHotspot(p.hotspot);
                  }
                }}
                className="rounded-[6px] px-1 underline decoration-2 underline-offset-4 cursor-pointer font-extrabold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
                style={{
                  // Keep the highlight on every line when the phrase wraps.
                  boxDecorationBreak: 'clone',
                  WebkitBoxDecorationBreak: 'clone',
                  backgroundColor: seen.has(p.hotspot) ? 'var(--lesson-select-bg)' : 'color-mix(in srgb, var(--warning) 22%, var(--bg-card))',
                  color: open === p.hotspot ? 'var(--lesson-picked-ink)' : 'inherit',
                }}
                aria-expanded={open === p.hotspot}
              >
                {p.text}
              </span>
            ) : (
              <span key={k}>{p.text}</span>
            ),
          )}
        </p>
      </Panel>
      {open !== null && (
        <TeySays pose="pointing" lineKey={`explore-${card.id}-${open}`}>
          {card.hotspots[open].note}
        </TeySays>
      )}
    </div>
  );
}

// ─── Myth or Fact ─────────────────────────────────────────────────────────

function Myth({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'myth' }>;
  done: boolean;
  onDone: () => void;
}) {
  const [answers, setAnswers] = useState<(boolean | null)[]>(() =>
    card.statements.map((s) => (done ? s.isFact : null)),
  );
  const all = answers.every((a) => a !== null);
  useEffect(() => {
    if (all && !done) onDone();
  }, [all, done, onDone]);

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-[20px] md:text-[22px] font-extrabold text-ink">Myth or fact?</h2>
      {card.statements.map((s, i) => {
        const a = answers[i];
        const right = a !== null && a === s.isFact;
        return (
          <Panel key={i} className="flex flex-col gap-3">
            <p className="text-[17px] font-extrabold text-ink leading-snug">{s.text}</p>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'Myth', value: false, glyph: 'thumbDown' as EmblemName },
                { label: 'Fact', value: true, glyph: 'thumbUp' as EmblemName },
              ].map(({ label, value, glyph }) => (
                <ChoiceButton
                  key={label}
                  disabled={a !== null}
                  tone={a === null ? 'idle' : value === s.isFact ? 'good' : a === value ? 'bad' : 'idle'}
                  onClick={() => {
                    tap(i);
                    playSound(value === s.isFact ? 'correct' : 'cardBack');
                    setAnswers((prev) => prev.map((p, j) => (j === i ? value : p)));
                  }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Emblem name={glyph} size={22} />
                    {label}
                  </span>
                </ChoiceButton>
              ))}
            </div>
            {a !== null && (
              <p className="text-[15.5px] font-semibold leading-[1.55] text-[var(--text-secondary)]">
                <span className="font-extrabold" style={{ color: right ? 'var(--lesson-correct-ink)' : 'var(--lesson-wrong-ink)' }}>
                  {right ? 'Right! ' : 'Not quite. '}
                  {s.isFact ? "It's a fact." : "It's a myth."}
                </span>{' '}
                {s.explain}
              </p>
            )}
          </Panel>
        );
      })}
    </div>
  );
}

// ─── Prompt Lab ───────────────────────────────────────────────────────────

function PromptLab({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'promptLab' }>;
  done: boolean;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<Set<number>>(() => new Set(done ? card.replies[card.goal]?.uses ?? [] : []));
  // The reply on screen. Cleared when the prompt changes, so it never answers a different prompt.
  const [reply, setReply] = useState<number | null>(done ? card.goal : null);
  const [sends, setSends] = useState(0);
  const reached = reply === card.goal;
  const replyRef = useRef<HTMLDivElement>(null);

  // On a phone the reply lands below the fold: bring it into view after each send.
  useEffect(() => {
    if (sends > 0) replyRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, [sends, reduce]);

  useEffect(() => {
    if (reached && !done) onDone();
  }, [reached, done, onDone]);

  const toggle = (i: number) => {
    tap(i);
    setReply(null);
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const send = () => {
    const r = promptLabReply(card.replies, picked);
    playSound(r === card.goal ? 'correct' : 'cardNext');
    playHaptic('selection', false);
    setSends((n) => n + 1);
    setReply(r);
  };

  const shown = reply === null ? null : card.replies[reply];

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[var(--color-brand)]">
        <Emblem name="flask" size={18} />
        Prompt Lab
      </p>
      <CardTitle>{card.title}</CardTitle>
      <p className="text-[16px] font-bold leading-snug text-ink">
        <span className="text-[var(--text-secondary)]">Your job: </span>
        {card.task}
      </p>

      <Panel className="flex flex-col gap-2">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[var(--text-secondary)]">Your prompt</p>
        <p className="text-[16.5px] leading-[1.6] font-semibold text-ink">
          {card.base}
          {card.parts.map((p, i) =>
            picked.has(i) ? (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-[6px] px-1"
                style={{ backgroundColor: 'var(--lesson-select-bg)', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}
              >
                {' '}
                {p.text}
              </motion.span>
            ) : null,
          )}
        </p>
      </Panel>

      <p className="text-[14px] font-bold text-[var(--text-secondary)]">Tap to add or remove a part, then send.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Prompt parts">
        {card.parts.map((p, i) => {
          const on = picked.has(i);
          return (
            <button
              key={i}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(i)}
              className="flex items-center gap-1.5 rounded-full border-2 px-3.5 py-2 text-[15px] font-extrabold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
              style={{
                borderColor: on ? 'var(--color-brand)' : 'var(--border)',
                backgroundColor: on ? 'var(--lesson-select-bg)' : 'var(--bg-card)',
                color: on ? 'var(--lesson-picked-ink)' : 'var(--text-primary)',
                boxShadow: `0 3px 0 ${on ? 'var(--color-brand)' : 'var(--border)'}`,
              }}
            >
              {on ? <Glyph name="check" className="w-4 h-4 stroke-[3]" /> : <Glyph name="plus" className="w-4 h-4 stroke-[3]" />}
              {p.label}
            </button>
          );
        })}
      </div>

      <motion.button
        type="button"
        onClick={send}
        disabled={reply !== null}
        whileTap={reduce || reply !== null ? undefined : { y: 2 }}
        className="flex min-h-[52px] items-center justify-center gap-2 rounded-[16px] px-4 py-3 text-[16px] font-extrabold uppercase tracking-[0.04em] text-white cursor-pointer disabled:cursor-default disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
        style={{ backgroundColor: 'var(--color-brand)', boxShadow: '0 4px 0 color-mix(in srgb, var(--color-brand) 70%, black)' }}
      >
        <Glyph name="send" className="w-5 h-5" />
        {sends === 0 ? 'Send' : 'Send again'}
      </motion.button>

      {shown && (
        <>
          <motion.div
            ref={replyRef}
            key={`${reply}-${sends}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2 rounded-[18px] rounded-tl-[6px] border-2 px-4 py-3"
            style={{ borderColor: reached ? 'var(--lesson-correct)' : 'var(--border)', backgroundColor: 'var(--bg-section)' }}
          >
            <p className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              <Emblem name="bot" size={18} />
              Practice AI
            </p>
            <p className="text-[16px] leading-[1.6] font-semibold text-ink whitespace-pre-line">{shown.text}</p>
          </motion.div>
          <TeySays pose={reached ? 'cheering' : 'thinking'} lineKey={`lab-${card.id}-${reply}-${sends}`}>
            {shown.note}
          </TeySays>
        </>
      )}
      {sends === 0 && (
        <p className="text-[13px] font-semibold text-[var(--text-secondary)]">
          The practice AI stands in for a real chat tool, so you can try prompts safely here first.
        </p>
      )}
    </div>
  );
}

// ─── Money statement ──────────────────────────────────────────────────────

/** "$0.30", "$45", "$1,250", "-$200". Cents only when there are cents. */
function money(n: number): string {
  const cents = Math.abs(n % 1) >= 0.005;
  const s = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 });
  return `${n < 0 ? '-' : ''}$${s}`;
}

const SECTION_NAMES: Record<StatementLine['section'], string> = {
  income: 'Income',
  expenses: 'Expenses',
  assets: 'Assets',
  liabilities: 'Liabilities',
};

/** Money in (income, assets) is good news when it grows; money out (expenses, liabilities) is bad news. */
const GROWTH_IS_GOOD: Record<StatementLine['section'], boolean> = { income: true, expenses: false, assets: true, liabilities: false };

function StatementSection({
  section,
  lines,
  changed,
}: {
  section: StatementLine['section'];
  lines: StatementLine[];
  changed: Map<string, number>;
}) {
  const reduce = useReducedMotion();
  const mine = lines.filter((l) => l.section === section);
  const total = mine.reduce((t, l) => t + l.amount, 0);
  return (
    <div className="flex flex-col gap-1.5">
      <p className="flex items-baseline justify-between text-[12px] font-extrabold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
        <span>{SECTION_NAMES[section]}</span>
        {mine.length > 0 && <span className="tabular-nums">{money(total)}</span>}
      </p>
      {mine.length === 0 ? (
        <p className="rounded-[10px] border-2 border-dashed border-[var(--border)] px-3 py-2 text-[14px] font-bold text-[var(--text-secondary)]">
          Nothing yet
        </p>
      ) : (
        mine.map((l) => {
          const delta = changed.get(`${l.section}|${l.label}`);
          const good = delta !== undefined && delta > 0 === GROWTH_IS_GOOD[section];
          return (
            <motion.div
              key={`${l.label}-${l.amount}`}
              data-changed={delta !== undefined}
              initial={reduce || delta === undefined ? false : { scale: 0.96, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-between gap-2 rounded-[10px] border-2 px-3 py-2"
              style={{
                borderColor: delta === undefined ? 'var(--border)' : good ? 'var(--lesson-correct)' : 'var(--lesson-wrong)',
                backgroundColor: delta === undefined ? 'var(--bg-card)' : good ? 'var(--lesson-correct-bg)' : 'var(--lesson-wrong-bg)',
              }}
            >
              <span className="text-[15px] font-bold text-ink leading-snug">
                {l.label}
                {l.passive && (
                  <span className="ml-1.5 rounded-full px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-white" style={{ backgroundColor: 'var(--lesson-correct)' }}>
                    works for you
                  </span>
                )}
              </span>
              <span className="flex items-center gap-1.5 text-[15px] font-extrabold tabular-nums text-ink">
                {delta !== undefined && (
                  <span className="text-[12px]" style={{ color: good ? 'var(--lesson-correct)' : 'var(--lesson-wrong)' }}>
                    {delta > 0 ? '+' : ''}
                    {money(delta)}
                  </span>
                )}
                {money(l.amount)}
              </span>
            </motion.div>
          );
        })
      )}
    </div>
  );
}

function MoneyStatement({
  card,
  done,
  onDone,
}: {
  card: Extract<RichLearnCard, { kind: 'statement' }>;
  done: boolean;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  // The options picked so far, one per played move. A finished card re-opens on the best options.
  const [picks, setPicks] = useState<number[]>(() =>
    done ? card.moves.map((m) => Math.max(0, m.options.findIndex((o) => o.best))) : [],
  );
  const noteRef = useRef<HTMLDivElement>(null);

  const lines = useMemo(
    () => picks.reduce((acc, p, i) => applyStatementChanges(acc, card.moves[i]?.options[p]?.changes ?? []), card.start),
    [picks, card],
  );
  const lastPicked = picks.length > 0 ? card.moves[picks.length - 1]?.options[picks[picks.length - 1]] : undefined;
  // Lines the last move touched, with how much they changed, so they light up.
  const changed = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of lastPicked?.changes ?? []) m.set(`${c.section}|${c.label}`, (m.get(`${c.section}|${c.label}`) ?? 0) + c.amount);
    return m;
  }, [lastPicked]);

  // Moves are played one at a time: the next appears once the last note has been read.
  const [showing, setShowing] = useState(done ? card.moves.length : 1);
  const move = picks.length < showing ? card.moves[picks.length] : undefined;
  const finished = picks.length >= card.moves.length;

  useEffect(() => {
    if (finished && !done) onDone();
  }, [finished, done, onDone]);

  // After a pick, bring the lines that changed into view (or the note when nothing moved); when the
  // next move appears, bring its options into view. On a phone both land below the fold otherwise.
  const panelRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (picks.length === 0 || done) return;
    const behavior = reduce ? 'auto' : 'smooth';
    const lit = panelRef.current?.querySelector('[data-changed="true"]');
    if (lit) lit.scrollIntoView({ behavior, block: 'center' });
    else noteRef.current?.scrollIntoView({ behavior, block: 'nearest' });
  }, [picks.length, done, reduce]);
  useEffect(() => {
    if (showing > 1 && !done) moveRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'end' });
  }, [showing, done, reduce]);

  const sum = (s: StatementLine['section'], passiveOnly = false) =>
    lines.filter((l) => l.section === s && (!passiveOnly || l.passive)).reduce((t, l) => t + l.amount, 0);
  const cashFlow = sum('income') - sum('expenses');
  const working = sum('income', true);

  const pick = (i: number) => {
    const o = move?.options[i];
    if (!o) return;
    tap(i);
    playSound(o.best || move!.options.length === 1 ? 'correct' : 'cardNext');
    setPicks((p) => [...p, i]);
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[var(--color-brand)]">
        <Emblem name="sheet" size={18} />
        Money statement
      </p>
      <CardTitle>{card.title}</CardTitle>
      <p className="text-[15px] font-bold text-[var(--text-secondary)]">
        {card.owner} · {card.period}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Cash flow', value: cashFlow, good: cashFlow > 0 },
          { label: 'Money working for you', value: working, good: working > 0 },
        ].map((m) => (
          <div
            key={m.label}
            className="flex flex-col gap-0.5 rounded-[16px] border-2 px-3 py-2.5"
            style={{ borderColor: m.good ? 'var(--lesson-correct)' : 'var(--border)', backgroundColor: m.good ? 'var(--lesson-correct-bg)' : 'var(--bg-section)' }}
          >
            <span className="text-[11.5px] font-extrabold uppercase tracking-[0.06em] text-[var(--text-secondary)]">{m.label}</span>
            <motion.span
              key={m.value}
              initial={reduce ? false : { y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-[22px] font-black tabular-nums text-ink"
            >
              {money(m.value)}
            </motion.span>
          </div>
        ))}
      </div>

      <div ref={panelRef}>
        <Panel className="flex flex-col gap-3 !p-4">
          <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-ink">Income statement</p>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            <StatementSection section="income" lines={lines} changed={changed} />
            <StatementSection section="expenses" lines={lines} changed={changed} />
          </div>
          <div className="h-0.5 bg-[var(--border)]" />
          <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-ink">Balance sheet</p>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            <StatementSection section="assets" lines={lines} changed={changed} />
            <StatementSection section="liabilities" lines={lines} changed={changed} />
          </div>
        </Panel>
      </div>

      {lastPicked && (
        <div ref={noteRef} className="flex flex-col gap-2">
          {/* The answered move stays on screen, so the note always has its question. */}
          <p className="text-[15px] font-bold leading-snug text-[var(--text-secondary)]">{card.moves[picks.length - 1]?.prompt}</p>
          <p
            className="self-start rounded-[12px] border-2 px-3 py-1.5 text-[15px] font-extrabold text-ink"
            style={{
              borderColor: lastPicked.best ? 'var(--lesson-correct)' : 'var(--color-brand)',
              backgroundColor: lastPicked.best ? 'var(--lesson-correct-bg)' : 'var(--lesson-select-bg)',
            }}
          >
            {lastPicked.text}
          </p>
          <TeySays pose={lastPicked.best ? 'cheering' : 'thinking'} lineKey={`statement-${card.id}-${picks.length}`}>
            {lastPicked.note}
          </TeySays>
        </div>
      )}

      {move ? (
        <div ref={moveRef} className="flex flex-col gap-2.5">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            Move {picks.length + 1} of {card.moves.length}
          </p>
          <p className="text-[18px] font-extrabold text-ink leading-snug">{move.prompt}</p>
          <div className="flex flex-col gap-2.5" role="group" aria-label="Your move">
            {move.options.map((o, i) => (
              <ChoiceButton key={i} onClick={() => pick(i)}>
                {o.text}
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : (
        !finished && (
          <motion.button
            type="button"
            onClick={() => {
              tap();
              setShowing(picks.length + 1);
            }}
            whileTap={reduce ? undefined : { y: 2 }}
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-[16px] px-4 py-3 text-[16px] font-extrabold uppercase tracking-[0.04em] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-brand)]/25"
            style={{ backgroundColor: 'var(--color-brand)', boxShadow: '0 4px 0 color-mix(in srgb, var(--color-brand) 70%, black)' }}
          >
            Next move
          </motion.button>
        )
      )}
    </div>
  );
}

export function RichLearnCardView({
  card,
  done,
  onDone,
}: {
  card: RichLearnCard;
  done: boolean;
  onDone: () => void;
}) {
  switch (card.kind) {
    case 'reading':
      return <Reading card={card} />;
    case 'story':
      return <Story card={card} done={done} onDone={onDone} />;
    case 'chat':
      return <Chat card={card} done={done} onDone={onDone} />;
    case 'steps':
      return <Steps card={card} done={done} onDone={onDone} />;
    case 'compare':
      return <Compare card={card} />;
    case 'explore':
      return <Explore card={card} done={done} onDone={onDone} />;
    case 'myth':
      return <Myth card={card} done={done} onDone={onDone} />;
    case 'promptLab':
      return <PromptLab card={card} done={done} onDone={onDone} />;
    case 'statement':
      return <MoneyStatement card={card} done={done} onDone={onDone} />;
    case 'tryIt':
      return <TryItCard card={card} done={done} onDone={onDone} />;
  }
}

export default RichLearnCardView;
