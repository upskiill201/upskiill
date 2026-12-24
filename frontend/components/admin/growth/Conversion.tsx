'use client';

/**
 * Teyro HQ: conversion, start to finish (founder, 2026-12-23: "how many people
 * who start the onboarding vs how many reached the sign up and paywall", "I
 * need to see how this new update is doing").
 *
 * The Overview shows it whole; the Onboarding page opens with it and adds who
 * converts. One endpoint (GET /admin/insights/conversion), one row per person,
 * so every number here adds up with every other.
 */

import { useState, type CSSProperties, type ReactNode } from 'react';
import { Glyph, type GlyphName } from '@/components/art/Glyph';
import { TabGroup, useAdminData } from '@/components/admin/AdminUI';
import { Panel, compact, hq as h, periodOf, rangeQuery, type GrowthRange, type Stat } from '@/components/admin/hq/HQ';
import { TrendChart } from '@/components/admin/hq/GrowthCharts';
import g from '@/components/admin/hq/growth.module.css';
import { answerLabel } from '@/lib/admin/growthLabels';
import c from './conversion.module.css';

interface Rate {
  num: number;
  den: number;
  pct: number;
  low: number;
  high: number;
}
interface LiveRate extends Rate {
  deltaPts: number | null;
}
type Verdict = 'EARLY' | 'BETTER' | 'WORSE' | 'SAME';
type Dim = 'device' | 'country' | 'source' | 'course' | 'goal';

interface SegmentRow {
  key: string;
  opened: number;
  reachedSignup: number;
  signedUp: number;
  paywall: number;
  trial: number;
  onboardingPct: number;
  paywallPct: number;
  overallPct: number;
}

export interface ConversionData {
  hourly: boolean;
  totals: Record<'opened' | 'reachedSignup' | 'signedUp' | 'paywall' | 'trial', Stat>;
  rates: Record<'toSignup' | 'signup' | 'onboarding' | 'paywall' | 'overall', LiveRate>;
  funnel: { key: string; label: string; count: number; ofOpenedPct: number; keptPct: number | null; lost: number }[];
  biggestLoss: { from: string; to: string; key: string; lost: number; lostPct: number } | null;
  typical: { toSignup: number | null; toPaywall: number | null; paywallToTrial: number | null };
  segments: Record<Dim, SegmentRow[]>;
  series: { day: string; opened: number; reachedSignup: number; paywall: number; trial: number; onboardingPct: number | null; paywallPct: number | null }[];
  compare: {
    since: string;
    daysBefore: number;
    minPeople: number;
    peopleBefore: number;
    peopleAfter: number;
    lines: { key: string; label: string; help: string; before: Rate; after: Rate; verdict: Verdict }[];
    secondsToPaywall: { before: number | null; after: number | null };
  } | null;
  courseTitles: Record<string, string>;
  leftOut: { existing: number; team: number };
}

/** The founder's target for onboarding and for the paywall (2026-12-23). */
const GOAL = 50;
/** Both at 50% makes 25% from opening to the trial. */
const OVERALL_GOAL = (GOAL * GOAL) / 100;

const TONE = { onboarding: 'var(--color-brand)', paywall: 'var(--warning)', overall: 'var(--success-green)' };
const tone = (t: string) => ({ '--tone': t }) as CSSProperties;

export const useConversion = (range: GrowthRange) => useAdminData<ConversionData>(`/api/admin/insights/conversion?${range === 'today' ? rangeQuery(range) : `${rangeQuery(range)}&tz=${new Date().getTimezoneOffset()}`}`);

export function duration(seconds: number | null): string {
  if (seconds === null) return '–';
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  if (m < 60) return `${m}m ${seconds % 60}s`;
  if (m < 60 * 48) return `${Math.round(m / 60)}h`;
  return `${Math.round(m / 1440)} days`;
}

/* ── the three rates ──────────────────────────────────────────────────── */

function RateCard({ title, r, goal, colour, words, vs }: { title: string; r: LiveRate; goal: number; colour: string; words: ReactNode; vs: string }) {
  const up = (r.deltaPts ?? 0) > 0;
  // Under a point either way is noise, not news.
  const flat = Math.abs(r.deltaPts ?? 0) < 1;
  return (
    <div className={c.rate} style={tone(colour)}>
      <span className={c.rateTop}>
        <span className={c.dot} aria-hidden="true" />
        {title}
      </span>
      <span className={c.rateRow}>
        <span className={c.rateValue}>{r.den > 0 ? `${r.pct}%` : '–'}</span>
        {r.deltaPts !== null && (
          <span className={`${h.delta} ${flat ? h.flat : up ? h.up : h.down}`}>
            <Glyph name={flat ? 'minus' : up ? 'upRight' : 'downRight'} size={14} strokeWidth={3} />
            {up ? '+' : ''}
            {r.deltaPts} pts <span className={h.deltaLabel}>{vs}</span>
          </span>
        )}
      </span>
      <p className={c.rateWords}>{r.den > 0 ? words : 'Nobody got this far in this period.'}</p>
      <span className={c.meter} role="img" aria-label={`${r.pct}% against a goal of ${goal}%`}>
        {r.pct > 0 && <span className={c.meterFill} style={{ width: `${Math.min(100, r.pct)}%` }} />}
        <span className={c.goal} style={{ left: `calc(${goal}% - 1px)` }} />
      </span>
      <span className={c.rateFoot}>
        <span>Goal {goal}%</span>
        {r.den > 0 && r.den < 200 && (
          <span title="With this few people, luck moves the number. The true rate is very likely inside this range.">
            likely {Math.round(r.low)}–{Math.round(r.high)}%
          </span>
        )}
      </span>
    </div>
  );
}

/* ── the funnel ───────────────────────────────────────────────────────── */

function StepColumns({ data }: { data: ConversionData }) {
  const top = Math.max(1, data.funnel[0]?.count ?? 0);
  return (
    <ol className={c.funnel}>
      {data.funnel.map((s, i) => {
        const before = i > 0 ? data.funnel[i - 1].count : s.count;
        const worst = data.biggestLoss?.key === s.key;
        return (
          <li
            key={s.key}
            tabIndex={0}
            className={`${c.step} ${worst ? c.worst : ''}`}
            style={{ '--now': `${(s.count / top) * 100}%`, '--before': `${(before / top) * 100}%` } as CSSProperties}
          >
            <span className={c.stepCount}>
              {compact(s.count)}
              <span>{s.ofOpenedPct}%</span>
            </span>
            <span className={c.column} aria-hidden="true">
              <span className={c.gone} />
              {s.count > 0 && <span className={c.here} />}
            </span>
            <span className={c.stepText}>
              <span className={c.stepLabel}>{s.label}</span>
              {/* Trials that haven't paid aren't lost: most are still running. */}
              {s.lost > 0 && <span className={c.lost}>{s.key === 'paid' ? 'after the trial' : `${compact(s.lost)} left`}</span>}
            </span>
            {s.keptPct !== null && (
              <span className={c.tip}>
                <strong>{s.label}</strong>
                {before > 0 ? `${s.keptPct}% of the ${compact(before)} from the step before.` : 'Nobody reached the step before.'}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ── new against old ──────────────────────────────────────────────────── */

const VERDICT: Record<Verdict, { label: string; tone: string; icon: GlyphName }> = {
  BETTER: { label: 'Better', tone: 'var(--success-green)', icon: 'upRight' },
  WORSE: { label: 'Worse', tone: 'var(--error-red)', icon: 'downRight' },
  SAME: { label: 'No clear change', tone: 'var(--text-muted)', icon: 'minus' },
  EARLY: { label: 'Too early to say', tone: 'var(--text-muted)', icon: 'clock' },
};

function Bar({ label, r, colour }: { label: string; r: Rate; colour: string }) {
  return (
    <span className={c.bar} style={tone(colour)}>
      <span>{label}</span>
      <span className={c.barTrack}>
        <span className={c.barFill} style={{ width: `${Math.min(100, r.pct)}%` }} />
      </span>
      <span>{r.den > 0 ? <><strong>{r.pct}%</strong> {compact(r.num)} of {compact(r.den)}</> : 'nobody yet'}</span>
    </span>
  );
}

export function NewAgainstOld({ data }: { data: ConversionData }) {
  const cmp = data.compare;
  if (!cmp) {
    return (
      <Panel title="New onboarding against the old one">
        <p className={c.waiting}>
          <Glyph name="hourglass" size={26} />
          <span>Nobody has opened the new onboarding yet. The comparison starts by itself with the first person who does.</span>
        </p>
      </Panel>
    );
  }
  const since = new Date(cmp.since).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const { before, after } = cmp.secondsToPaywall;
  return (
    <Panel
      title="New onboarding against the old one"
      note={`New: ${compact(cmp.peopleAfter)} people since ${since}. Old: ${compact(cmp.peopleBefore)} people in the ${cmp.daysBefore} days before. It always covers the whole time since launch, whatever period is picked above.`}
    >
      <ul className={c.compare}>
        {cmp.lines.map((l) => {
          const v = VERDICT[l.verdict];
          return (
            <li key={l.key} className={c.pair}>
              <span className={c.pairName}>
                {l.label}
                <span>{l.help}</span>
              </span>
              <span className={c.bars}>
                <Bar label="New" r={l.after} colour="var(--color-brand)" />
                <Bar label="Old" r={l.before} colour="var(--text-muted)" />
              </span>
              <span className={c.verdict} style={tone(v.tone)}>
                <Glyph name={v.icon} size={14} strokeWidth={3} />
                {v.label}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={c.headline}>
        {after !== null && before !== null && (
          <>
            Typical time to reach the paywall: <strong>{duration(after)}</strong> now, <strong>{duration(before)}</strong> before.{' '}
          </>
        )}
        A verdict needs {cmp.minPeople} people on each side and a gap too big to be luck.
      </p>
    </Panel>
  );
}

/* ── who converts ─────────────────────────────────────────────────────── */

const DIM_LABEL: Record<Dim, string> = { device: 'Device', country: 'Country', source: 'Came from', course: 'Course', goal: 'Goal' };

function CellRate({ value, den, colour }: { value: number; den: number; colour: string }) {
  if (den === 0) return <span className={g.muted}>–</span>;
  return (
    <span className={c.cellRate} style={tone(colour)}>
      <span className={c.cellTrack}>
        <span className={c.cellFill} style={{ width: `${Math.min(100, value)}%` }} />
      </span>
      {value}%
    </span>
  );
}

export function WhoConverts({ data }: { data: ConversionData }) {
  const [dim, setDim] = useState<Dim>('device');
  const rows = data.segments[dim] ?? [];
  const name = (key: string) => {
    if (!key) return dim === 'course' || dim === 'goal' ? 'Left before answering' : 'Not known';
    if (dim === 'course') return data.courseTitles[key] ?? 'A course no longer live';
    if (dim === 'country') {
      try {
        return new Intl.DisplayNames(['en'], { type: 'region' }).of(key) ?? key;
      } catch {
        return key;
      }
    }
    return key.split(':').map((k) => answerLabel(k)).join(' · ');
  };
  return (
    <Panel
      title="Who converts"
      note="The same people, split up. Faded bars have under 10 people: don’t read much into them."
      action={<TabGroup options={Object.keys(DIM_LABEL)} value={dim} onChange={(v) => setDim(v as Dim)} formatLabel={(v) => DIM_LABEL[v as Dim] ?? v} />}
    >
      {rows.length === 0 ? (
        <p className={h.empty}>Nobody opened onboarding in this period.</p>
      ) : (
        <div className={g.scroll}>
          <table className={g.table}>
            <thead>
              <tr>
                <th>{DIM_LABEL[dim]}</th>
                <th className={g.num}>Opened</th>
                <th className={g.num}>Signed up</th>
                <th className={g.num}>Saw paywall</th>
                <th className={g.num}>Trials</th>
                <th>Onboarding</th>
                <th>Paywall</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key || 'none'} className={r.opened < 10 ? c.few : undefined}>
                  <td>{name(r.key)}</td>
                  <td className={g.num}>{compact(r.opened)}</td>
                  <td className={g.num}>{compact(r.signedUp)}</td>
                  <td className={g.num}>{compact(r.paywall)}</td>
                  <td className={g.num}>{compact(r.trial)}</td>
                  <td>
                    <CellRate value={r.onboardingPct} den={r.opened} colour={TONE.onboarding} />
                  </td>
                  <td>
                    <CellRate value={r.paywallPct} den={r.paywall} colour={TONE.paywall} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

/* ── over time ────────────────────────────────────────────────────────── */

function OverTime({ data }: { data: ConversionData }) {
  const s = data.series;
  const label = (d: string) =>
    data.hourly
      ? new Date(d).toLocaleTimeString(undefined, { hour: 'numeric' })
      : new Date(`${d}T12:00:00Z`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  // The launch, on the day it falls on in the viewer's own time.
  const at = data.compare ? new Date(data.compare.since) : null;
  const launch = at ? `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}` : null;
  const marker = !data.hourly && launch && s.some((p) => p.day === launch) ? { day: launch, label: 'New onboarding' } : undefined;
  return (
    <>
      {!data.hourly && (
        <Panel title="Is conversion going up?" note="Each point is the 7 days ending that day, so one quiet day doesn’t swing it. Gaps are weeks with under 5 people.">
          <TrendChart
            percent
            goal={{ value: GOAL, label: `Goal ${GOAL}%` }}
            marker={marker}
            days={s.map((p) => p.day)}
            series={[
              { key: 'onboarding', label: 'Onboarding: opened to paywall', tone: TONE.onboarding, headline: `${data.rates.onboarding.pct}%`, values: s.map((p) => p.onboardingPct) },
              { key: 'paywall', label: 'Paywall: saw it to trial', tone: TONE.paywall, headline: `${data.rates.paywall.pct}%`, values: s.map((p) => p.paywallPct) },
            ]}
          />
        </Panel>
      )}
      <Panel title={data.hourly ? 'People, hour by hour' : 'People, day by day'} note="Counted on the day they opened onboarding, however long they took after that.">
        <TrendChart
          marker={marker}
          days={s.map((p) => p.day)}
          series={[
            { key: 'opened', label: 'Opened onboarding', tone: 'var(--color-brand)', area: true, values: s.map((p) => p.opened) },
            { key: 'signup', label: 'Reached sign-up', tone: 'var(--brand-purple)', values: s.map((p) => p.reachedSignup) },
            { key: 'paywall', label: 'Saw the paywall', tone: 'var(--warning)', values: s.map((p) => p.paywall) },
            { key: 'trial', label: 'Started the trial', tone: 'var(--success-green)', values: s.map((p) => p.trial) },
          ]}
        />
        <details className={c.table}>
          <summary>See the numbers</summary>
          <div className={c.tableScroll}>
            <table className={g.table}>
              <thead>
                <tr>
                  <th>{data.hourly ? 'Hour' : 'Day'}</th>
                  <th className={g.num}>Opened</th>
                  <th className={g.num}>Reached sign-up</th>
                  <th className={g.num}>Saw paywall</th>
                  <th className={g.num}>Trials</th>
                </tr>
              </thead>
              <tbody>
                {[...s].reverse().map((p) => (
                  <tr key={p.day}>
                    <td>{label(p.day)}</td>
                    <td className={g.num}>{p.opened}</td>
                    <td className={g.num}>{p.reachedSignup}</td>
                    <td className={g.num}>{p.paywall}</td>
                    <td className={g.num}>{p.trial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Panel>
    </>
  );
}

/* ── the block ────────────────────────────────────────────────────────── */

export function Conversion({ range, action, detail = false }: { range: GrowthRange; action?: ReactNode; detail?: boolean }) {
  const { data, error, mutate } = useConversion(range);

  if (!data?.rates) {
    return error ? (
      <div className={h.error} role="alert">
        <span>The conversion numbers didn’t load.</span>
        <button type="button" className={h.retry} onClick={() => void mutate()}>
          Try again
        </button>
      </div>
    ) : (
      <div className={h.skel} style={{ height: 420 }} aria-busy="true" aria-label="Loading conversion" />
    );
  }

  const { rates: r, totals: t, biggestLoss: worst, typical } = data;
  const vs = range === 'today' ? 'vs yesterday' : `vs the ${range} days before`;
  const left = data.leftOut.existing + data.leftOut.team;
  return (
    <div className={c.stack}>
      <div className={c.rates}>
        <RateCard
          title="Onboarding"
          r={r.onboarding}
          goal={GOAL}
          colour={TONE.onboarding}
          vs={vs}
          words={
            <>
              <strong>{compact(r.onboarding.num)}</strong> of the <strong>{compact(r.onboarding.den)}</strong> who opened it reached the paywall.
            </>
          }
        />
        <RateCard
          title="Paywall"
          r={r.paywall}
          goal={GOAL}
          colour={TONE.paywall}
          vs={vs}
          words={
            <>
              <strong>{compact(r.paywall.num)}</strong> of the <strong>{compact(r.paywall.den)}</strong> who saw it started the trial.
            </>
          }
        />
        <RateCard
          title="Start to finish"
          r={r.overall}
          goal={OVERALL_GOAL}
          colour={TONE.overall}
          vs={vs}
          words={
            <>
              <strong>{compact(r.overall.num)}</strong> of the <strong>{compact(r.overall.den)}</strong> who opened onboarding started the trial.
            </>
          }
        />
      </div>

      <Panel title="Where people stop" note={`Everyone who opened onboarding ${range === 'today' ? 'today' : `in the ${periodOf(range)}`}, followed to now. “Paid” comes after the 7-day trial.`} action={action}>
        {t.opened.value === 0 ? (
          <p className={h.empty}>Nobody opened onboarding in this period.</p>
        ) : (
          <>
            <p className={c.headline}>
              <strong>{compact(t.opened.value)}</strong> opened onboarding, <strong>{compact(t.reachedSignup.value)}</strong> reached sign-up ({r.toSignup.pct}%) and{' '}
              <strong>{compact(t.paywall.value)}</strong> reached the paywall ({r.onboarding.pct}%).
              {worst && (
                <>
                  {' '}
                  Most are lost between “{worst.from}” and “{worst.to}”: <strong>{compact(worst.lost)} people, {worst.lostPct}%</strong> of those who got that far.
                </>
              )}
            </p>
            <StepColumns data={data} />
            <p className={h.note}>
              {typical.toPaywall !== null && `Typical time: ${duration(typical.toPaywall)} from opening to the paywall${typical.paywallToTrial !== null ? `, ${duration(typical.paywallToTrial)} from the paywall to the trial` : ''}.`}
              {left > 0 && ` Not counted: ${compact(data.leftOut.existing)} who already had an account and ${compact(data.leftOut.team)} from the team.`}
            </p>
          </>
        )}
      </Panel>

      <NewAgainstOld data={data} />
      {t.opened.value > 0 && <OverTime data={data} />}
      {detail && t.opened.value > 0 && <WhoConverts data={data} />}
    </div>
  );
}
