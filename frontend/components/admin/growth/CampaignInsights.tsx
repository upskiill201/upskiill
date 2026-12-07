'use client';

/**
 * Teyro HQ — Campaigns. The social funnel, day by day: a viewer taps the bio
 * link on Instagram / TikTok / YouTube, lands on the campaign page (/money),
 * taps its one button straight into onboarding, signs up, starts the trial
 * and enters the app.
 *
 * Each device counts on the day it first landed (viewer's timezone) and is
 * followed through everything after. Data: GET /admin/insights/campaigns/:slug.
 */

import { useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import { useAdminData } from '@/components/admin/AdminUI';
import { Funnel, Hero, LoadError, Panel, RangeSwitch, Skeleton, Tile, compact, hq as h, type Range } from '@/components/admin/hq/HQ';
import g from '@/components/admin/hq/growth.module.css';

type StageKey = 'landed' | 'tapped' | 'onboarding' | 'signedUp' | 'trial' | 'completed';
type Counts = Record<StageKey, number>;

interface CampaignData {
  campaign: string;
  range: Range;
  stages: { key: StageKey; label: string }[];
  totals: Counts;
  funnel: { key: StageKey; count: number; pctOfLanded: number }[];
  bySource: (Counts & { source: string })[];
  days: (Counts & { day: string })[];
}

const CAMPAIGNS = [{ slug: 'money', label: 'Money with Teyro', page: 'teyro.app/money' }];
const SOURCE_LABEL: Record<string, string> = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', other: 'Other / untagged' };
/** Table columns: one per funnel step. */
const COLS: { key: StageKey; label: string }[] = [
  { key: 'landed', label: 'Landed' },
  { key: 'tapped', label: 'Tapped' },
  { key: 'onboarding', label: 'Onboarding' },
  { key: 'signedUp', label: 'Signed up' },
  { key: 'trial', label: 'Trial / Pro' },
  { key: 'completed', label: 'In the app' },
];

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
const fmtDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });

export function CampaignInsights() {
  const [range, setRange] = useState<Range>(30);
  const campaign = CAMPAIGNS[0];
  const tz = new Date().getTimezoneOffset();
  const { data, error, mutate } = useAdminData<CampaignData>(`/api/admin/insights/campaigns/${campaign.slug}?range=${range}&tz=${tz}`);

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data) return <Skeleton />;

  const t = data.totals;
  const label = new Map(data.stages.map((s) => [s.key, s.label]));
  const today = data.days[0];

  return (
    <div className={h.page}>
      <Hero
        pose="pointing"
        title={campaign.label}
        sub={`${compact(t.landed)} ${t.landed === 1 ? 'person' : 'people'} landed on ${campaign.page} in the last ${range} days. Today so far: ${compact(today?.landed ?? 0)} landed, ${compact(today?.signedUp ?? 0)} signed up.`}
        right={<RangeSwitch value={range} onChange={setRange} />}
      />

      <div className={h.tiles}>
        <Tile icon={<Glyph name="megaphone" size={19} />} tone="var(--color-brand)" label="Landed on the page" value={compact(t.landed)} />
        <Tile
          icon={<Glyph name="target" size={19} />}
          tone="var(--brand-purple)"
          label="Tapped the button"
          value={compact(t.tapped)}
          foot={<>{pct(t.tapped, t.landed)}% of visitors</>}
        />
        <Tile
          icon={<Glyph name="userCheck" size={19} />}
          tone="var(--success-green)"
          label="Signed up"
          value={compact(t.signedUp)}
          foot={<>{pct(t.signedUp, t.landed)}% of visitors</>}
        />
        <Tile
          icon={<Glyph name="coinDollar" size={19} />}
          tone="var(--warning)"
          label="Started the trial or Pro"
          value={compact(t.trial)}
          foot={<>{pct(t.trial, t.landed)}% of visitors</>}
        />
      </div>

      <div className={h.grid2}>
        <Panel title="How far visitors get" note="Each visitor counted once, on the day they landed, followed through everything since">
          <Funnel steps={data.funnel.map((f) => ({ key: f.key, label: label.get(f.key) ?? f.key, count: f.count, pctOfSignups: f.pctOfLanded }))} />
        </Panel>

        <Panel title="By platform" note="From the bio link's tag (?s=ig, ?s=tt, ?s=yt), or the in-app browser when untagged">
          {data.bySource.length === 0 ? (
            <p className={h.empty}>No visitors yet. Put the bio links live and they show up here.</p>
          ) : (
            <div className={g.scroll}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th className={g.num}>Landed</th>
                    <th className={g.num}>Tapped</th>
                    <th className={g.num}>Signed up</th>
                    <th className={g.num}>Trial / Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {data.bySource.map((s) => (
                    <tr key={s.source}>
                      <td>{SOURCE_LABEL[s.source] ?? s.source}</td>
                      <td className={g.num}>{compact(s.landed)}</td>
                      <td className={g.num}>
                        {compact(s.tapped)} <span className={g.muted}>({pct(s.tapped, s.landed)}%)</span>
                      </td>
                      <td className={g.num}>
                        {compact(s.signedUp)} <span className={g.muted}>({pct(s.signedUp, s.landed)}%)</span>
                      </td>
                      <td className={g.num}>{compact(s.trial)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>

      <Panel
        title="Day by day"
        note="Newest first, in your timezone. Each visitor counts on the day they landed."
      >
        <div className={g.scroll}>
          <table className={g.table}>
            <thead>
              <tr>
                <th>Day</th>
                {COLS.map((c) => (
                  <th key={c.key} className={g.num}>
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.days.map((d) => (
                <tr key={d.day}>
                  <td>{fmtDay(d.day)}</td>
                  {COLS.map((c) => (
                    <td key={c.key} className={g.num}>
                      {d[c.key] > 0 ? compact(d[c.key]) : <span className={g.muted}>0</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <CreatorPartners />
    </div>
  );
}

/** Creator partners (backend/src/partner): each one's tracked link and private dashboard link to send them. */
function CreatorPartners() {
  const { data } = useAdminData<{ code: string; name: string; trackedLink: string; dashboardLink: string }[]>('/api/admin/partners');
  if (!data?.length) return null;
  return (
    <Panel title="Creator partners" note="Send each creator their dashboard link. Anyone holding it can see that creator's counts, nothing more.">
      <div className={g.scroll}>
        <table className={g.table}>
          <thead>
            <tr>
              <th>Creator</th>
              <th>Tracked link</th>
              <th>Dashboard link</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.code}>
                <td>{p.name}</td>
                <td>{p.trackedLink.replace(/^https:\/\//, '')}</td>
                <td>
                  <a href={p.dashboardLink} target="_blank" rel="noreferrer">
                    Open dashboard
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
