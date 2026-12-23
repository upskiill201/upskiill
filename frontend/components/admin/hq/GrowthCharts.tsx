'use client';

/**
 * Teyro HQ charts for the paid-growth Overview (2026-12-14). Hand-drawn SVG,
 * tokens only, chunky like the rest of HQ:
 *
 *   TrendChart  several daily lines on one axis (signups, trials, ended,
 *               paid), tap a legend chip to hide one, hover for the day; also
 *               draws percentages, with a goal line and a "changed here" mark
 *   Donut       a whole split into parts (trial outcomes)
 *   StageBar    one stacked bar with a legend: where people stand now
 *   StepFunnel  a funnel whose bars shrink with the drop between steps
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { compact } from './HQ';
import g from './growth.module.css';

/* ── trend ────────────────────────────────────────────────────────────── */

export interface TrendSeries {
  key: string;
  label: string;
  tone: string;
  /** null: not enough people that day, so the line breaks there. */
  values: (number | null)[];
  /** Shown beside the name; defaults to the sum. Percentages must not be summed. */
  headline?: string;
  /** Drawn as a soft filled area under the line (the volume series). */
  area?: boolean;
}

const PAD = { top: 14, right: 12, bottom: 28, left: 34 };

function niceMax(v: number): number {
  if (v <= 4) return 4;
  const pow = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * pow >= v) return m * pow;
  return 10 * pow;
}

export function TrendChart({
  days,
  series,
  height = 240,
  percent = false,
  goal,
  marker,
}: {
  /** "YYYY-MM-DD", or full ISO times for an hourly chart. */
  days: string[];
  series: TrendSeries[];
  height?: number;
  percent?: boolean;
  goal?: { value: number; label: string };
  marker?: { day: string; label: string };
}) {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [hover, setHover] = useState<number | null>(null);
  // Drawn at its real width, so the words stay readable on a phone.
  const frame = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(720);
  useEffect(() => {
    const el = frame.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const shown = series.filter((s) => !hidden.has(s.key));
  const max = percent
    ? Math.min(100, niceMax(Math.max(10, (goal?.value ?? 0) * 1.1, ...shown.flatMap((s) => s.values.map((v) => v ?? 0)))))
    : niceMax(Math.max(1, ...shown.flatMap((s) => s.values.map((v) => v ?? 0))));
  const say = (v: number | null | undefined) => (v === null || v === undefined ? '–' : percent ? `${v}%` : compact(v));
  const hourly = (days[0]?.length ?? 0) > 10;
  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const step = days.length > 1 ? innerW / (days.length - 1) : innerW;
  const x = (i: number) => PAD.left + (days.length > 1 ? i * step : innerW / 2);
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));
  const every = Math.max(1, Math.ceil(days.length / Math.max(2, Math.floor(innerW / 80))));
  const last = days.length - 1;
  const fmt = (d: string, opts: Intl.DateTimeFormatOptions) =>
    hourly ? new Date(d).toLocaleTimeString(undefined, { hour: 'numeric' }) : new Date(`${d}T12:00:00Z`).toLocaleDateString(undefined, opts);
  const markAt = marker ? days.indexOf(marker.day) : -1;

  const paths = shown.map((s) => {
    let pen = 'M';
    const line = s.values
      .map((v, i) => {
        if (v === null) {
          pen = 'M';
          return '';
        }
        const pt = `${pen}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
        pen = 'L';
        return pt;
      })
      .join('');
    const area = `${line}L${x(s.values.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z`;
    return { s, line, area };
  });

  const tipLeft = hover !== null ? Math.min(Math.max(x(hover), 100), W - 100) : 0;

  return (
    <div className={g.trend}>
      <div className={g.legend} role="group" aria-label="Lines on the chart">
        {series.map((s) => {
          const off = hidden.has(s.key);
          const total = s.values.reduce<number>((a, b) => a + (b ?? 0), 0);
          return (
            <button
              key={s.key}
              type="button"
              className={`${g.chip} ${off ? g.chipOff : ''}`}
              style={{ '--tone': s.tone } as CSSProperties}
              aria-pressed={!off}
              onClick={() =>
                setHidden((h) => {
                  const next = new Set(h);
                  if (next.has(s.key)) next.delete(s.key);
                  else if (shown.length > 1) next.add(s.key);
                  return next;
                })
              }
            >
              <span className={g.chipDot} aria-hidden="true" />
              {s.label}
              <strong>{s.headline ?? compact(total)}</strong>
            </button>
          );
        })}
      </div>

      <div ref={frame} className={g.trendFrame} onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${height}`} className={g.trendSvg} height={height} role="img" aria-label={`${series.map((s) => s.label).join(', ')} per day`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} className={g.grid} />
              <text x={PAD.left - 8} y={y(t) + 4} className={g.axisY}>
                {say(t)}
              </text>
            </g>
          ))}
          {days.map((d, i) =>
            // Every nth day, dropping one that would run into the last label.
            i === last || (i % every === 0 && last - i >= every * 0.75) ? (
              <text key={d} x={x(i)} y={height - 8} className={g.axisX} textAnchor={i === last && last > 0 ? 'end' : i === 0 ? 'start' : 'middle'}>
                {fmt(d, { month: 'short', day: 'numeric' })}
              </text>
            ) : null,
          )}
          {goal && goal.value <= max && (
            <g>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(goal.value)} y2={y(goal.value)} className={g.goalLine} />
              <text x={W - PAD.right} y={y(goal.value) - 6} className={g.goalText}>
                {goal.label}
              </text>
            </g>
          )}
          {marker && markAt >= 0 && (
            <g>
              <line x1={x(markAt)} x2={x(markAt)} y1={PAD.top} y2={PAD.top + innerH} className={g.markLine} />
              <text x={x(markAt) + (markAt > days.length / 2 ? -6 : 6)} y={PAD.top + 8} className={g.markText} textAnchor={markAt > days.length / 2 ? 'end' : 'start'}>
                {marker.label}
              </text>
            </g>
          )}
          {paths.map(({ s, area }) =>
            s.area ? <path key={`a-${s.key}`} d={area} className={g.area} style={{ fill: s.tone }} /> : null,
          )}
          {paths.map(({ s, line }) => (
            <path key={`l-${s.key}`} d={line} className={g.line} style={{ stroke: s.tone }} />
          ))}
          {shown.map((s) =>
            s.values.map((v, i) =>
              // A dot marks a day with someone; on a rate line, only a day cut off from its neighbours.
              v !== null && !s.area && (percent ? (s.values[i - 1] ?? null) === null && (s.values[i + 1] ?? null) === null : v > 0) ? (
                <circle key={`${s.key}-${i}`} cx={x(i)} cy={y(v)} r={4.5} className={g.dot} style={{ stroke: s.tone }} />
              ) : null,
            ),
          )}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} className={g.cross} />}
          {hover !== null &&
            shown.map((s) => {
              const v = s.values[hover] ?? null;
              return v === null ? null : <circle key={`h-${s.key}`} cx={x(hover)} cy={y(v)} r={6} className={g.hoverDot} style={{ fill: s.tone }} />;
            })}
          {days.map((d, i) => (
            <rect
              key={`hit-${d}`}
              x={x(i) - step / 2}
              y={0}
              width={Math.max(step, 4)}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
            />
          ))}
        </svg>
        {hover !== null && days[hover] && (
          <div className={g.tip} style={{ left: tipLeft }} role="status">
            <span className={g.tipDay}>{fmt(days[hover], { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            {shown.map((s) => (
              <span key={s.key} className={g.tipRow} style={{ '--tone': s.tone } as CSSProperties}>
                <span className={g.chipDot} aria-hidden="true" />
                {s.label}
                <strong>{say(s.values[hover])}</strong>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── donut ────────────────────────────────────────────────────────────── */

export function Donut({
  parts,
  centre,
  centreLabel,
}: {
  parts: { label: string; value: number; tone: string }[];
  centre: string;
  centreLabel: string;
}) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const R = 52;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className={g.donutWrap}>
      <svg viewBox="0 0 140 140" className={g.donut} role="img" aria-label={parts.map((p) => `${p.label}: ${p.value}`).join(', ')}>
        <circle cx="70" cy="70" r={R} className={g.donutTrack} />
        {total > 0 &&
          parts.map((p) => {
            const len = (p.value / total) * C;
            const el = (
              <circle
                key={p.label}
                cx="70"
                cy="70"
                r={R}
                className={g.donutPart}
                style={{ stroke: p.tone }}
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 70 70)"
              />
            );
            offset += len;
            return el;
          })}
        <text x="70" y="68" className={g.donutValue}>
          {centre}
        </text>
        <text x="70" y="88" className={g.donutLabel}>
          {centreLabel}
        </text>
      </svg>
      <ul className={g.keyList}>
        {parts.map((p) => (
          <li key={p.label} style={{ '--tone': p.tone } as CSSProperties}>
            <span className={g.chipDot} aria-hidden="true" />
            <span className={g.keyLabel}>{p.label}</span>
            <strong>{compact(p.value)}</strong>
            <span className={g.keyPct}>{total > 0 ? `${Math.round((p.value / total) * 100)}%` : '–'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── stage bar ────────────────────────────────────────────────────────── */

export function StageBar({ parts }: { parts: { label: string; value: number; tone: string; hint?: string }[] }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  return (
    <div className={g.stage}>
      <div className={g.stageBar} role="img" aria-label={parts.map((p) => `${p.label}: ${p.value}`).join(', ')}>
        {total === 0 ? (
          <span className={g.stageEmpty} />
        ) : (
          parts
            .filter((p) => p.value > 0)
            .map((p) => (
              <span
                key={p.label}
                className={g.stageSeg}
                style={{ '--tone': p.tone, flexGrow: p.value } as CSSProperties}
                title={`${p.label}: ${p.value}`}
              />
            ))
        )}
      </div>
      <ul className={g.keyList}>
        {parts.map((p) => (
          <li key={p.label} style={{ '--tone': p.tone } as CSSProperties}>
            <span className={g.chipDot} aria-hidden="true" />
            <span className={g.keyLabel}>
              {p.label}
              {p.hint && <em>{p.hint}</em>}
            </span>
            <strong>{compact(p.value)}</strong>
            <span className={g.keyPct}>{total > 0 ? `${Math.round((p.value / total) * 100)}%` : '–'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── funnel ───────────────────────────────────────────────────────────── */

export function StepFunnel({ steps, tone }: { steps: { key: string; label: string; count: number }[]; tone: string }) {
  const top = Math.max(1, steps[0]?.count ?? 0);
  // The worst step-to-step drop is where the money leaks: flag it.
  let worst = -1;
  let worstDrop = 0;
  steps.forEach((s, i) => {
    if (i === 0) return;
    const prev = steps[i - 1].count;
    const drop = prev > 0 ? (prev - s.count) / prev : 0;
    if (prev >= 3 && drop > worstDrop) {
      worstDrop = drop;
      worst = i;
    }
  });
  return (
    <ol className={g.funnel} style={{ '--tone': tone } as CSSProperties}>
      {steps.map((s, i) => {
        const prev = i > 0 ? steps[i - 1].count : null;
        const kept = prev ? Math.round((s.count / prev) * 100) : null;
        const width = Math.max((s.count / top) * 100, s.count > 0 ? 4 : 0);
        return (
          <li key={s.key} className={`${g.fRow} ${i === worst ? g.fWorst : ''}`}>
            <span className={g.fLabel}>{s.label}</span>
            <span className={g.fTrack}>
              <span className={g.fFill} style={{ width: `${width}%` }} />
              <span className={g.fCount}>{compact(s.count)}</span>
            </span>
            <span className={g.fKept}>
              {kept === null ? '' : `${kept}% kept`}
              {i === worst && <em>biggest drop</em>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
