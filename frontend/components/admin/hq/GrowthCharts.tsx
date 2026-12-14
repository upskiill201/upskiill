'use client';

/**
 * Teyro HQ charts for the paid-growth Overview (2026-12-14). Hand-drawn SVG,
 * tokens only, chunky like the rest of HQ:
 *
 *   TrendChart  several daily lines on one axis (signups, trials, ended,
 *               paid), tap a legend chip to hide one, hover for the day
 *   Donut       a whole split into parts (trial outcomes)
 *   StageBar    one stacked bar with a legend: where people stand now
 *   StepFunnel  a funnel whose bars shrink with the drop between steps
 */

import { useState, type CSSProperties } from 'react';
import { compact } from './HQ';
import g from './growth.module.css';

/* ── trend ────────────────────────────────────────────────────────────── */

export interface TrendSeries {
  key: string;
  label: string;
  tone: string;
  values: number[];
  /** Drawn as a soft filled area under the line (the volume series). */
  area?: boolean;
}

const W = 720;
const PAD = { top: 14, right: 12, bottom: 28, left: 34 };

function niceMax(v: number): number {
  if (v <= 4) return 4;
  const pow = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * pow >= v) return m * pow;
  return 10 * pow;
}

export function TrendChart({ days, series, height = 240 }: { days: string[]; series: TrendSeries[]; height?: number }) {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [hover, setHover] = useState<number | null>(null);
  const shown = series.filter((s) => !hidden.has(s.key));
  const max = niceMax(Math.max(1, ...shown.flatMap((s) => s.values)));
  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const step = days.length > 1 ? innerW / (days.length - 1) : innerW;
  const x = (i: number) => PAD.left + (days.length > 1 ? i * step : innerW / 2);
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));
  const every = days.length > 60 ? 14 : days.length > 20 ? 5 : days.length > 10 ? 2 : 1;
  const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(`${d}T12:00:00Z`).toLocaleDateString(undefined, opts);

  const paths = shown.map((s) => {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    const line = `M${pts.join('L')}`;
    const area = `${line}L${x(s.values.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z`;
    return { s, line, area };
  });

  const tipLeft = hover !== null ? Math.min(Math.max((x(hover) / W) * 100, 12), 88) : 0;

  return (
    <div className={g.trend}>
      <div className={g.legend} role="group" aria-label="Lines on the chart">
        {series.map((s) => {
          const off = hidden.has(s.key);
          const total = s.values.reduce((a, b) => a + b, 0);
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
              <strong>{compact(total)}</strong>
            </button>
          );
        })}
      </div>

      <div className={g.trendFrame} onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${height}`} className={g.trendSvg} role="img" aria-label={`${series.map((s) => s.label).join(', ')} per day`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} className={g.grid} />
              <text x={PAD.left - 8} y={y(t) + 4} className={g.axisY}>
                {compact(t)}
              </text>
            </g>
          ))}
          {days.map((d, i) =>
            i % every === 0 || i === days.length - 1 ? (
              <text key={d} x={x(i)} y={height - 8} className={g.axisX}>
                {fmt(d, { month: 'short', day: 'numeric' })}
              </text>
            ) : null,
          )}
          {paths.map(({ s, area }) =>
            s.area ? <path key={`a-${s.key}`} d={area} className={g.area} style={{ fill: s.tone }} /> : null,
          )}
          {paths.map(({ s, line }) => (
            <path key={`l-${s.key}`} d={line} className={g.line} style={{ stroke: s.tone }} />
          ))}
          {shown.map((s) =>
            s.values.map((v, i) =>
              v > 0 && !s.area ? (
                <circle key={`${s.key}-${i}`} cx={x(i)} cy={y(v)} r={4.5} className={g.dot} style={{ stroke: s.tone }} />
              ) : null,
            ),
          )}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} className={g.cross} />}
          {hover !== null &&
            shown.map((s) => (
              <circle key={`h-${s.key}`} cx={x(hover)} cy={y(s.values[hover] ?? 0)} r={6} className={g.hoverDot} style={{ fill: s.tone }} />
            ))}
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
          <div className={g.tip} style={{ left: `${tipLeft}%` }} role="status">
            <span className={g.tipDay}>{fmt(days[hover], { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            {shown.map((s) => (
              <span key={s.key} className={g.tipRow} style={{ '--tone': s.tone } as CSSProperties}>
                <span className={g.chipDot} aria-hidden="true" />
                {s.label}
                <strong>{compact(s.values[hover] ?? 0)}</strong>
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
