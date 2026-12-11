'use client';

/**
 * Teyro HQ — Website (2026-12-10). What people do on the public site and how
 * many of them make it into onboarding and the app:
 *
 *   visited the site → tapped into onboarding → opened onboarding →
 *   signed up → started the trial or Pro → entered the app
 *
 * Plus where visits come from, which pages people read, which page they
 * entered on, and which pages' buttons bring people into onboarding.
 * Data: GET /admin/insights/website (components/analytics/SiteTracker).
 */

import { useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import { useAdminData } from '@/components/admin/AdminUI';
import { Funnel, Hero, LoadError, Panel, RangeSwitch, Skeleton, Tile, compact, hq as h, type Range } from '@/components/admin/hq/HQ';
import g from '@/components/admin/hq/growth.module.css';
import { COLS, fmtDay, pct, type CampaignData } from './CampaignInsights';

interface WebsiteData extends CampaignData {
  entryPages: { page: string; visitors: number; tapped: number; onboarding: number; signedUp: number; trial: number }[];
  pages: { page: string; views: number; visitors: number }[];
  ctaPages: { page: string; taps: number; people: number; onboarding: number }[];
}

const CHANNEL_LABEL: Record<string, string> = {
  direct: 'Direct / typed in',
  search: 'Search (Google, Bing…)',
  ai: 'AI assistants (ChatGPT…)',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
  x: 'X / Twitter',
  linkedin: 'LinkedIn',
  whatsapp: 'WhatsApp',
  email: 'Email',
  friend: 'A friend’s invite',
  other: 'Other sites',
};
const SITE_COLS = COLS.map((c) =>
  c.key === 'landed' ? { ...c, label: 'Visited' } : c.key === 'tapped' ? { ...c, label: 'Tapped in' } : c,
);

/** "/blog/how-to-save" → a readable row label. */
const pageLabel = (p: string) => (p === '/' ? 'Homepage' : p);

function Empty({ children }: { children: React.ReactNode }) {
  return <p className={h.empty}>{children}</p>;
}

export function WebsiteInsights() {
  const [range, setRange] = useState<Range>(30);
  const tz = new Date().getTimezoneOffset();
  const { data, error, mutate } = useAdminData<WebsiteData>(`/api/admin/insights/website?range=${range}&tz=${tz}`);

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data) return <Skeleton />;

  const t = data.totals;
  const label = new Map(data.stages.map((s) => [s.key, s.label]));
  const today = data.days[0];

  return (
    <div className={h.page}>
      <Hero
        pose="pointing"
        title="Website"
        sub={`${compact(t.landed)} ${t.landed === 1 ? 'person' : 'people'} visited teyro.app in the last ${range} days and ${compact(t.onboarding)} opened onboarding. Today so far: ${compact(today?.landed ?? 0)} visited, ${compact(today?.onboarding ?? 0)} into onboarding.`}
        right={<RangeSwitch value={range} onChange={setRange} />}
      />

      <div className={h.tiles}>
        <Tile icon={<Glyph name="globe" size={19} />} tone="var(--color-brand)" label="Visited the website" value={compact(t.landed)} />
        <Tile
          icon={<Glyph name="target" size={19} />}
          tone="var(--brand-purple)"
          label="Opened onboarding"
          value={compact(t.onboarding)}
          foot={<>{pct(t.onboarding, t.landed)}% of visitors</>}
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
        <Panel title="How far visitors get" note="Each visitor counted once, on the day of their first visit, followed through everything since">
          <Funnel steps={data.funnel.map((f) => ({ key: f.key, label: label.get(f.key) ?? f.key, count: f.count, pctOfSignups: f.pctOfLanded }))} />
        </Panel>

        <Panel title="Where visits come from" note="From the page that sent them (or the link's tag) on their first visit">
          {data.bySource.length === 0 ? (
            <Empty>No visits recorded yet. They show up here as soon as people open the site.</Empty>
          ) : (
            <div className={g.scroll}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th>From</th>
                    <th className={g.num}>Visited</th>
                    <th className={g.num}>Onboarding</th>
                    <th className={g.num}>Signed up</th>
                    <th className={g.num}>Trial / Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {data.bySource.map((s) => (
                    <tr key={s.source}>
                      <td>{CHANNEL_LABEL[s.source] ?? s.source}</td>
                      <td className={g.num}>{compact(s.landed)}</td>
                      <td className={g.num}>
                        {compact(s.onboarding)} <span className={g.muted}>({pct(s.onboarding, s.landed)}%)</span>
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

      <div className={h.grid2}>
        <Panel title="Page they came in on" note="The first page each visitor saw, and how far they went from there">
          {data.entryPages.length === 0 ? (
            <Empty>No visits yet.</Empty>
          ) : (
            <div className={g.scroll}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th>Page</th>
                    <th className={g.num}>Visitors</th>
                    <th className={g.num}>Onboarding</th>
                    <th className={g.num}>Signed up</th>
                    <th className={g.num}>Trial / Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {data.entryPages.map((p) => (
                    <tr key={p.page}>
                      <td>{pageLabel(p.page)}</td>
                      <td className={g.num}>{compact(p.visitors)}</td>
                      <td className={g.num}>
                        {compact(p.onboarding)} <span className={g.muted}>({pct(p.onboarding, p.visitors)}%)</span>
                      </td>
                      <td className={g.num}>{compact(p.signedUp)}</td>
                      <td className={g.num}>{compact(p.trial)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="Buttons that bring people in" note="The page whose Get started button (or any link into onboarding) they tapped">
          {data.ctaPages.length === 0 ? (
            <Empty>Nobody has tapped into onboarding in this window yet.</Empty>
          ) : (
            <div className={g.scroll}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th>Page</th>
                    <th className={g.num}>People</th>
                    <th className={g.num}>Opened onboarding</th>
                  </tr>
                </thead>
                <tbody>
                  {data.ctaPages.map((p) => (
                    <tr key={p.page}>
                      <td>{pageLabel(p.page)}</td>
                      <td className={g.num}>{compact(p.people)}</td>
                      <td className={g.num}>
                        {compact(p.onboarding)} <span className={g.muted}>({pct(p.onboarding, p.people)}%)</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>

      <Panel title="Most-read pages" note="People who opened each page (a refresh in the same visit counts once)">
        {data.pages.length === 0 ? (
          <Empty>No visits yet.</Empty>
        ) : (
          <div className={g.scroll}>
            <table className={g.table}>
              <thead>
                <tr>
                  <th>Page</th>
                  <th className={g.num}>Visitors</th>
                  <th className={g.num}>Views</th>
                </tr>
              </thead>
              <tbody>
                {data.pages.map((p) => (
                  <tr key={p.page}>
                    <td>{pageLabel(p.page)}</td>
                    <td className={g.num}>{compact(p.visitors)}</td>
                    <td className={g.num}>{compact(p.views)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel title="Day by day" note="Newest first, in your timezone. Each visitor counts on the day of their first visit.">
        <div className={g.scroll}>
          <table className={g.table}>
            <thead>
              <tr>
                <th>Day</th>
                {SITE_COLS.map((c) => (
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
                  {SITE_COLS.map((c) => (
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
    </div>
  );
}
