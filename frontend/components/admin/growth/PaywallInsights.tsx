'use client';

/**
 * Teyro HQ — the paywall, seen up close (founder, 2026-12-13: "I should be
 * able to see what people are interacting with on the paywall").
 *
 * Per paywall session: the step funnel (saw it → scrolled to the plans →
 * tapped Start → card form → card sent → trial), which plan people pick, how
 * far they scroll, how long they stay, how they leave, card and Mobile Money
 * problems, and every session replayed event by event.
 *
 * Data: GET /admin/insights/paywall (+ /sessions), from paywall_events.
 * Used on HQ → Onboarding (moment ONBOARDING) and HQ → Pro (all moments).
 */

import Link from 'next/link';
import { useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import { Pagination, TabGroup, useAdminData } from '@/components/admin/AdminUI';
import { Bars, Funnel, Panel, SeriesChart, Tile, ago, compact, hq as h, rangeQuery, type GrowthRange } from '@/components/admin/hq/HQ';
import g from '@/components/admin/hq/growth.module.css';
import { exitReasonLabel, momentLabel, planLabel } from '@/lib/admin/growthLabels';

interface PaywallData {
  funnel: { key: string; label: string; count: number; pct: number }[];
  totals: {
    saw: number;
    won: number;
    winPct: number;
    switched: number;
    closed: number;
    readTerms: number;
    hidApp: number;
    mobileMoney: number;
    tappedDisabled: number;
    medianSeconds: number | null;
    p75Seconds: number | null;
  };
  plans: { plan: string; pickedTo: number; tapped: number; won: number }[];
  depth: { depth: number; sessions: number }[];
  left: { how: string; count: number }[];
  surveys: { reason: string; count: number }[];
  /** What stopped them at the card form (asked since 2026-12-23). */
  stops?: { reason: string; count: number }[];
  errors: { type: string; code: string; count: number }[];
  mobileMoney: { step: string; count: number }[];
  series: { day: string; views: number; won: number }[];
}

interface SessionEvent {
  type: string;
  plan: string | null;
  code: string | null;
  meta: Record<string, unknown> | null;
  at: string;
}

interface Sessions {
  page: number;
  pageSize: number;
  total: number;
  rows: {
    sessionId: string;
    userId: string | null;
    name: string | null;
    moment: string;
    startedAt: string;
    lastAt: string;
    won: boolean;
    events: SessionEvent[];
  }[];
}

const OUTCOMES = ['all', 'won', 'lost'] as const;
const OUTCOME_LABEL: Record<string, string> = { all: 'Everyone', won: 'Started the trial', lost: "Didn't start" };

const LEFT_LABEL: Record<string, string> = {
  left_screen: 'Moved on in the app',
  page_closed: 'Closed the tab or app',
  unknown: 'Unknown',
};

const STOP_LABEL: Record<string, string> = {
  CARD_SURPRISE: "Didn't expect to need a card",
  CHARGE_WORRY: "Worried they'd be charged",
  NO_CARD: 'No card',
  TOO_EXPENSIVE: 'Too expensive',
  FORM_PROBLEM: "The form didn't work",
};

const MOMO_LABEL: Record<string, string> = {
  submitted: 'Sent their number',
  waiting_approval: 'Waiting to approve on the phone',
  bad_number: 'Typed a wrong number',
  error: 'Mobile Money failed',
  timeout: "Didn't approve in time",
};

/** Postgres hands back UTC without the Z: read it as UTC. */
const utc = (s: string) => new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : `${s}Z`);

const secs = (ms: unknown) => {
  const n = Number(ms);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n < 60_000 ? `${Math.round(n / 1000)}s` : `${Math.floor(n / 60_000)}m ${Math.round((n % 60_000) / 1000)}s`;
};

/** One event, in plain words, for a session replay. */
function describe(e: SessionEvent): string {
  const m = e.meta ?? {};
  const plan = e.plan ? planLabel(e.plan) : null;
  switch (e.type) {
    case 'VIEW':
      return m.trialEligible === false ? 'Saw the paywall (no trial: already used)' : 'Saw the paywall';
    case 'SCROLL_DEPTH':
      return `Scrolled ${m.depth}% of the way down`;
    case 'VALUE_CONTINUE':
      return `Continued to the plans${secs(m.ms) ? ` after ${secs(m.ms)}` : ''}`;
    case 'SHEET_READY':
      return `Card form ready${secs(m.ms) ? ` after ${secs(m.ms)}` : ' at once'}${Array.isArray(m.wallets) && m.wallets.length ? ` (${m.wallets.join(', ')})` : ''}`;
    case 'CARD_STARTED':
      return 'Started typing a card';
    case 'RECOVERY_REASON':
      return `Said what stopped them: ${STOP_LABEL[String(m.reason)] ?? String(m.reason ?? '')}`;
    case 'PLANS_SEEN':
      return 'The plans came into view';
    case 'TIMELINE_SEEN':
      return 'Read how the free trial works';
    case 'PLAN_SELECT':
      return `Switched to ${plan ?? 'a plan'}`;
    case 'CTA_TAP':
      return m.enabled === false ? `Tapped Start (${plan}) while card payments were off` : `Tapped Start my free trial (${plan})`;
    case 'SHEET_OPEN':
      return `Card form opened (${plan})`;
    case 'SHEET_CLOSE':
      return `Closed the card form${secs(m.ms) ? ` after ${secs(m.ms)}` : ''}${m.ready === false ? ', before it loaded' : ''}`;
    case 'CARD_ERROR':
      return `Card problem: ${String(m.message ?? e.code ?? 'unknown')}`;
    case 'PAYMENT_SUBMIT':
      return `Sent their card (${plan})`;
    case 'PAYMENT_FAILED':
      return `Card declined${e.code ? ` (${e.code})` : ''}`;
    case 'PAYMENT_SUCCEEDED':
      return `Started ${plan ?? 'Pro'}`;
    case 'TERMS_OPEN':
      return 'Opened the Terms';
    case 'PRIVACY_OPEN':
      return 'Opened the Privacy policy';
    case 'APP_HIDDEN':
      return 'Left the app (switched away)';
    case 'APP_RETURN':
      return `Came back after ${secs(m.awayMs) ?? 'a moment'}`;
    case 'SCREEN_LEFT':
      return `Left the paywall: ${LEFT_LABEL[String(m.how)] ?? String(m.how ?? '')}`;
    case 'CLOSE':
      return 'Tapped the X';
    case 'SURVEY_SHOWN':
      return 'Was asked why they were leaving';
    case 'MOBILE_MONEY_OPEN':
      return 'Opened Mobile Money';
    case 'MOBILE_MONEY_STEP':
      return `Mobile Money: ${MOMO_LABEL[String(m.step)] ?? String(m.step ?? '')}${m.message ? ` (${String(m.message)})` : ''}`;
    case 'OFFER_SHOWN':
      return 'Was shown the one-time offer';
    case 'OFFER_ACCEPTED':
      return 'Took the offer';
    case 'OFFER_DISMISSED':
      return 'Said no to the offer';
    case 'RECOVERY_SHOWN':
      return 'Was asked what stopped them';
    case 'RECOVERY_ACCEPTED':
      return 'Tried again';
    case 'RECOVERY_DISMISSED':
      return 'Gave up on paying';
    default:
      return e.type.replace(/_/g, ' ').toLowerCase();
  }
}

function SessionRow({ row }: { row: Sessions['rows'][number] }) {
  const [open, setOpen] = useState(false);
  const start = utc(row.events[0]?.at ?? row.startedAt).getTime();
  const left = row.events.find((e) => e.type === 'SCREEN_LEFT');
  const depth = Math.max(0, ...row.events.filter((e) => e.type === 'SCROLL_DEPTH').map((e) => Number(e.meta?.depth) || 0));
  const plan = [...row.events].reverse().find((e) => e.plan)?.plan;
  return (
    <li>
      <button type="button" className={h.row} onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ width: '100%', textAlign: 'left' }}>
        <span className={h.rowMain}>
          <span className={h.rowTitle}>{row.name ?? 'Signed-out visitor'}</span>
          <span className={h.rowMeta}>
            {momentLabel(row.moment)} · {ago(row.lastAt)} · scrolled {depth}%{plan ? ` · ${planLabel(plan)}` : ''}
            {left?.meta?.ms ? ` · ${secs(left.meta.ms)} on screen` : ''} · {row.events.length} events
          </span>
        </span>
        <span className={h.rowSide} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className={`${g.pill} ${row.won ? g.good : g.warn}`}>{row.won ? 'Started' : 'Left'}</span>
          <Glyph name={open ? 'chevronUp' : 'chevronDown'} size={16} />
        </span>
      </button>
      {open && (
        <ol style={{ listStyle: 'none', margin: 0, padding: '4px 20px 16px 36px', display: 'grid', gap: 6 }}>
          {row.events.map((e, i) => (
            <li key={`${e.at}-${i}`} style={{ display: 'flex', gap: 12, fontSize: 13 }}>
              <span style={{ minWidth: 56, opacity: 0.6, fontVariantNumeric: 'tabular-nums' }}>
                +{secs(utc(e.at).getTime() - start) ?? '0s'}
              </span>
              <span>{describe(e)}</span>
            </li>
          ))}
          {row.userId && (
            <li style={{ fontSize: 13, paddingTop: 4 }}>
              <Link href={`/admin/pro/${row.userId}`}>Open their Pro timeline</Link>
            </li>
          )}
        </ol>
      )}
    </li>
  );
}

export function PaywallInsights({ range, moment }: { range: GrowthRange; moment: string | null }) {
  const [outcome, setOutcome] = useState<string>('all');
  const [page, setPage] = useState(1);
  const m = moment ? `&moment=${moment}` : '';
  const { data, error } = useAdminData<PaywallData>(`/api/admin/insights/paywall?${rangeQuery(range)}${m}`);
  const sessions = useAdminData<Sessions>(
    `/api/admin/insights/paywall/sessions?page=${page}${m}${outcome === 'all' ? '' : `&outcome=${outcome}`}`,
  );

  if (!data) {
    return (
      <Panel title="The paywall, up close">
        <p className={h.empty}>{error ? "The paywall numbers didn't load. They'll retry on their own." : 'Loading…'}</p>
      </Panel>
    );
  }

  const t = data.totals;
  const funnel = (data.funnel ?? []).map((s) => ({ key: s.key, label: s.label, count: s.count, pctOfSignups: s.pct }));
  const depthRows = (data.depth ?? []).map((d) => ({
    label: d.depth === 0 ? "Didn't scroll" : d.depth === 100 ? 'All the way down' : `${d.depth}% down`,
    value: d.sessions,
  }));

  return (
    <>
      <div className={h.tiles}>
        <Tile icon={<Glyph name="eye" size={19} />} tone="var(--color-brand)" label="Saw the paywall" value={compact(t.saw)} />
        <Tile
          icon={<Glyph name="crown" size={19} />}
          tone="var(--success-green)"
          label="Started the trial or paid"
          value={compact(t.won)}
          foot={<>{t.winPct}% of those who saw it</>}
        />
        <Tile
          icon={<Glyph name="clock" size={19} />}
          tone="var(--brand-purple)"
          label="Time on the paywall"
          value={t.medianSeconds === null ? '–' : `${t.medianSeconds}s`}
          foot={t.p75Seconds === null ? 'Typical stay (median)' : <>Median · a quarter stay {t.p75Seconds}s+</>}
        />
        <Tile
          icon={<Glyph name="close" size={19} />}
          tone="var(--warning)"
          label="Tapped the X"
          value={compact(t.closed)}
          foot={
            <>
              {t.hidApp} left the app · {t.readTerms} read the Terms
            </>
          }
        />
      </div>

      <SeriesChart
        title="Paywall views and trials started"
        tabs={[
          { key: 'views', label: 'Saw it', tone: 'var(--color-brand)', unit: (v) => `${compact(v)} saw it`, points: data.series.map((p) => ({ day: p.day, value: p.views })) },
          { key: 'won', label: 'Started', tone: 'var(--success-green)', unit: (v) => `${compact(v)} started`, points: data.series.map((p) => ({ day: p.day, value: p.won })) },
        ]}
      />

      <div className={h.grid2}>
        <Panel title="From seeing it to starting the trial" note="Paywall sessions · each step's share of those who saw it">
          <Funnel steps={funnel} />
          {t.tappedDisabled > 0 && (
            <p className={h.empty} style={{ paddingTop: 8 }}>
              {t.tappedDisabled} tapped Start while card payments were switched off.
            </p>
          )}
        </Panel>
        <Panel title="How far down they read" note="Deepest point each session reached">
          <Bars tone="var(--color-brand)" rows={depthRows} />
        </Panel>
      </div>

      <div className={h.grid2}>
        <Panel title="Plans" note={`Switched to it · tapped Start on it · started it. ${t.switched} sessions changed plan.`}>
          <Bars
            tone="var(--brand-purple)"
            unit={(v) => compact(v)}
            rows={(data.plans ?? []).flatMap((p) => [
              { label: `${planLabel(p.plan)}: switched to`, value: p.pickedTo },
              { label: `${planLabel(p.plan)}: tapped Start`, value: p.tapped },
              { label: `${planLabel(p.plan)}: started`, value: p.won },
            ])}
          />
        </Panel>
        <Panel title="How the rest left" note="Sessions that didn't start a trial">
          {data.left.length === 0 && data.surveys.length === 0 && !data.stops?.length ? (
            <p className={h.empty}>Nobody yet.</p>
          ) : (
            <Bars
              tone="var(--error-red)"
              rows={[
                ...data.left.map((r) => ({ label: LEFT_LABEL[r.how] ?? r.how, value: r.count })),
                ...(data.stops ?? []).map((r) => ({ label: `Stopped by: ${STOP_LABEL[r.reason] ?? r.reason}`, value: r.count })),
                ...data.surveys.map((r) => ({ label: `Said: ${exitReasonLabel(r.reason)}`, value: r.count })),
              ]}
            />
          )}
        </Panel>
      </div>

      <div className={h.grid2}>
        <Panel title="Card problems" note="Form errors before any charge, and declines">
          {data.errors.length === 0 ? (
            <p className={h.empty}>No card problems.</p>
          ) : (
            <Bars
              tone="var(--warning)"
              rows={data.errors.map((r) => ({ label: `${r.type === 'CARD_ERROR' ? 'Form' : 'Declined'}: ${r.code}`, value: r.count }))}
            />
          )}
        </Panel>
        <Panel title="Mobile Money" note={`${t.mobileMoney} opened it`}>
          {data.mobileMoney.length === 0 ? (
            <p className={h.empty}>Nobody went past opening it.</p>
          ) : (
            <Bars tone="var(--success-green)" rows={data.mobileMoney.map((r) => ({ label: MOMO_LABEL[r.step] ?? r.step, value: r.count }))} />
          )}
        </Panel>
      </div>

      <Panel
        title="Each paywall visit, step by step"
        note="Newest first, last 90 days. Open one to replay everything that person did."
        action={
          <div className={g.filters}>
            <TabGroup
              options={[...OUTCOMES]}
              value={outcome}
              onChange={(v) => {
                setOutcome(v);
                setPage(1);
              }}
              formatLabel={(v) => OUTCOME_LABEL[v] ?? v}
            />
          </div>
        }
        flush
      >
        {!sessions.data || !Array.isArray(sessions.data.rows) ? (
          <p className={h.empty}>{sessions.error ? "Couldn't load visits. Try again in a moment." : 'Loading…'}</p>
        ) : sessions.data.rows.length === 0 ? (
          <p className={h.empty}>No visits yet.</p>
        ) : (
          <>
            <ul className={h.list}>
              {sessions.data.rows.map((r) => (
                <SessionRow key={r.sessionId} row={r} />
              ))}
            </ul>
            <div style={{ padding: '12px 20px' }}>
              <Pagination page={sessions.data.page} pageSize={sessions.data.pageSize} total={sessions.data.total} onPageChange={setPage} />
            </div>
          </>
        )}
      </Panel>
    </>
  );
}
