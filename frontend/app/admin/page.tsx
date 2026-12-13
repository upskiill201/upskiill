'use client';

/**
 * Teyro HQ — Overview. What matters to the business right now, on one screen:
 * Teyro Pro (paying subscribers, free trials, revenue, trial → paid), growth
 * and use, what needs the team, and the latest trials and signups.
 * Creator figures live on their own pages, not here (founder, 2026-12-13).
 */

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { Glyph, type GlyphName } from '@/components/art/Glyph';
import { useAdminData } from '@/components/admin/AdminUI';
import {
  Face,
  Hero,
  LoadError,
  MoreLink,
  Panel,
  RangeSwitch,
  SeriesChart,
  Skeleton,
  Tile,
  ago,
  compact,
  greeting,
  hq as h,
  money,
  type Range,
  type Stat,
} from '@/components/admin/hq/HQ';

interface Person {
  id: string;
  fullName: string;
  avatarUrl: string | null;
}

interface Overview {
  range: Range;
  totals: { learners: number };
  pro: {
    paying: number;
    trialing: number;
    pastDue: number;
    cancelling: number;
    endingSoon: number;
    byPlan: { MONTHLY: number; YEARLY: number };
    mrrMinor: number;
    trialToPaidPct: number;
    trialsEnded: number;
  };
  headline: { signups: Stat; trials: Stat; newPaying: Stat; revenueMinor: Stat; active: Stat; lessons: Stat };
  pulse: { dau: number; wau: number };
  series: { day: string; signups: number; trials: number; active: number }[];
  attention: { support: number; importsFailed: number; trialsEndingSoon: number; paymentsFailing: number };
  latestSubs: {
    id: string;
    userId: string;
    fullName: string;
    avatarUrl: string | null;
    plan: string;
    provider: string;
    status: string;
    hasPaid: boolean;
    trialEnd: string | null;
    createdAt: string;
  }[];
  latestUsers: (Person & { createdAt: string; hasStudentAccess: boolean; pro: 'TRIAL' | 'PAYING' | null })[];
}

const NEEDS: { key: keyof Overview['attention']; label: string; calm: string; href: string; glyph: GlyphName; tone: string }[] = [
  { key: 'trialsEndingSoon', label: 'trials end in the next 2 days', calm: 'No trials ending in 2 days', href: '/admin/pro', glyph: 'hourglass', tone: 'var(--brand-purple)' },
  { key: 'paymentsFailing', label: 'subscription payments failing', calm: 'No payments failing', href: '/admin/pro', glyph: 'card', tone: 'var(--error-red)' },
  { key: 'support', label: 'support messages waiting', calm: 'No support messages waiting', href: '/admin/support', glyph: 'lifebuoy', tone: 'var(--color-brand)' },
  { key: 'importsFailed', label: 'course imports failed', calm: 'No course imports failed', href: '/admin/courses/import', glyph: 'folderIn', tone: 'var(--warning)' },
];

const plural = (n: number, one: string, many = `${one}s`) => `${compact(n)} ${n === 1 ? one : many}`;

function subState(s: Overview['latestSubs'][number]): { label: string; tone: string } {
  if (s.status === 'TRIALING') return { label: 'On trial', tone: 'var(--brand-purple)' };
  if (s.status === 'PAST_DUE') return { label: 'Payment failing', tone: 'var(--error-red)' };
  if (s.status === 'ACTIVE' && s.hasPaid) return { label: 'Paying', tone: 'var(--success-green)' };
  if (s.status === 'CANCELED' || s.status === 'EXPIRED') return { label: s.hasPaid ? 'Ended' : 'Trial ended', tone: 'var(--text-muted)' };
  return { label: s.status.toLowerCase(), tone: 'var(--text-muted)' };
}

export default function AdminOverviewPage() {
  const [range, setRange] = useState<Range>(30);
  const { data, error, mutate } = useAdminData<Overview>(`/api/admin/insights/overview?range=${range}`);

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data || !data.pro) return <Skeleton />;

  const waiting = NEEDS.reduce((s, n) => s + data.attention[n.key], 0);
  const period = `last ${range} days`;
  const { pro } = data;

  return (
    <div className={h.page}>
      <Hero
        pose={waiting > 0 ? 'pointing' : 'cheering'}
        title={`${greeting()}! Here’s Teyro right now.`}
        sub={`${plural(pro.paying, 'paying subscriber')} and ${plural(pro.trialing, 'person', 'people')} on a free trial. ${
          waiting > 0 ? `${waiting} thing${waiting === 1 ? '' : 's'} need${waiting === 1 ? 's' : ''} the team.` : 'Nothing is waiting on the team.'
        }`}
        right={<RangeSwitch value={range} onChange={setRange} />}
      />

      {/* What needs the team */}
      <div className={h.attention}>
        {NEEDS.map((n) => {
          const count = data.attention[n.key];
          return (
            <Link key={n.key} href={n.href} className={`${h.need} ${count === 0 ? h.needCalm : ''}`} style={{ '--tone': n.tone } as CSSProperties}>
              <span className={h.needIcon} aria-hidden="true">
                <Glyph name={count === 0 ? 'checkCircle' : n.glyph} size={20} strokeWidth={2.5} />
              </span>
              <span className={h.needText}>
                <strong>{count}</strong>
                <span>{count === 0 ? n.calm : n.label}</span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Teyro Pro right now */}
      <div className={h.pulse}>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>Paying subscribers</span>
          <span className={h.pulseValue}>{compact(pro.paying)}</span>
          <span className={h.pulseHint}>
            {pro.byPlan.MONTHLY} monthly · {pro.byPlan.YEARLY} yearly
          </span>
        </div>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>On free trial</span>
          <span className={h.pulseValue}>{compact(pro.trialing)}</span>
          <span className={h.pulseHint}>{pro.endingSoon} end in 2 days</span>
        </div>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>Monthly run rate</span>
          <span className={h.pulseValue}>{money(pro.mrrMinor)}</span>
          <span className={h.pulseHint}>{money(pro.mrrMinor * 12)} a year</span>
        </div>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>Trial → paid</span>
          <span className={h.pulseValue}>{pro.trialsEnded > 0 ? `${pro.trialToPaidPct}%` : '–'}</span>
          <span className={h.pulseHint}>{pro.trialsEnded > 0 ? `of ${plural(pro.trialsEnded, 'trial')} ended, ${period}` : `no trials ended, ${period}`}</span>
        </div>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>Cancelling</span>
          <span className={h.pulseValue}>{compact(pro.cancelling)}</span>
          <span className={h.pulseHint}>won’t renew</span>
        </div>
        <div className={h.pulseCell}>
          <span className={h.pulseLabel}>Learners today</span>
          <span className={h.pulseValue}>{compact(data.pulse.dau)}</span>
          <span className={h.pulseHint}>{compact(data.pulse.wau)} this week</span>
        </div>
      </div>

      {/* The period */}
      <div className={h.tiles}>
        <Tile icon={<Glyph name="userPlus" size={19} />} tone="var(--color-brand)" label="New signups" value={compact(data.headline.signups.value)} stat={data.headline.signups} href="/admin/users" />
        <Tile icon={<Glyph name="hourglass" size={19} />} tone="var(--brand-purple)" label="Trials started" value={compact(data.headline.trials.value)} stat={data.headline.trials} href="/admin/pro" />
        <Tile icon={<Glyph name="crown" size={19} />} tone="var(--success-green)" label="New paying subscribers" value={compact(data.headline.newPaying.value)} stat={data.headline.newPaying} href="/admin/pro" />
        <Tile icon={<Glyph name="coinDollar" size={19} />} tone="var(--warning)" label="Pro revenue" value={money(data.headline.revenueMinor.value)} stat={data.headline.revenueMinor} href="/admin/pro" />
      </div>
      <div className={h.tiles}>
        <Tile icon={<Glyph name="activity" size={19} />} tone="var(--brand-purple)" label="Active learners" value={compact(data.headline.active.value)} stat={data.headline.active} href="/admin/learning" />
        <Tile icon={<Glyph name="cap" size={19} />} tone="var(--success-green)" label="Lessons finished" value={compact(data.headline.lessons.value)} stat={data.headline.lessons} href="/admin/learning" />
        <Tile icon={<Glyph name="users" size={19} />} tone="var(--color-brand)" label="Learners in total" value={compact(data.totals.learners)} href="/admin/users" />
        <Tile icon={<Glyph name="funnel" size={19} />} tone="var(--warning)" label="Signup → trial" value={data.headline.signups.value > 0 ? `${Math.round((data.headline.trials.value / data.headline.signups.value) * 100)}%` : '–'} href="/admin/onboarding" />
      </div>

      <SeriesChart
        title={`Every day, ${period}`}
        tabs={[
          { key: 'trials', label: 'Trials', tone: 'var(--brand-purple)', unit: (n) => `${compact(n)} trials`, points: data.series.map((p) => ({ day: p.day, value: p.trials })) },
          { key: 'signups', label: 'Signups', tone: 'var(--color-brand)', unit: (n) => `${compact(n)} signups`, points: data.series.map((p) => ({ day: p.day, value: p.signups })) },
          { key: 'active', label: 'Active', tone: 'var(--success-green)', summary: (ps) => `${compact(Math.max(0, ...ps.map((x) => x.value)))} on the busiest day`, unit: (n) => `${compact(n)} active`, points: data.series.map((p) => ({ day: p.day, value: p.active })) },
        ]}
      />

      <div className={h.grid2}>
        <Panel title="Latest trials and subscriptions" flush action={<span style={{ paddingRight: 20 }}><MoreLink href="/admin/pro">Teyro Pro</MoreLink></span>}>
          {data.latestSubs.length === 0 ? (
            <p className={h.empty}>No trials or subscriptions yet.</p>
          ) : (
            <ul className={h.list}>
              {data.latestSubs.map((s) => {
                const st = subState(s);
                return (
                  <li key={s.id}>
                    <Link href={`/admin/pro/${s.userId}`} className={h.row}>
                      <Face person={{ fullName: s.fullName, avatarUrl: s.avatarUrl }} />
                      <span className={h.rowMain}>
                        <span className={h.rowTitle}>{s.fullName}</span>
                        <span className={h.rowMeta}>
                          {s.plan === 'YEARLY' ? 'Yearly' : 'Monthly'} · {s.provider === 'MESOMB' ? 'Mobile Money' : 'Card'} · {ago(s.createdAt)}
                        </span>
                      </span>
                      <span className={h.rowSide}>
                        <span className={h.tag} style={{ '--tone': st.tone } as CSSProperties}>
                          {st.label}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Newest people" flush action={<span style={{ paddingRight: 20 }}><MoreLink href="/admin/users">All users</MoreLink></span>}>
          {data.latestUsers.length === 0 ? (
            <p className={h.empty}>No signups yet.</p>
          ) : (
            <ul className={h.list}>
              {data.latestUsers.map((u) => (
                <li key={u.id}>
                  <Link href={`/admin/users/${u.id}`} className={h.row}>
                    <Face person={u} />
                    <span className={h.rowMain}>
                      <span className={h.rowTitle}>{u.fullName}</span>
                      <span className={h.rowMeta}>Joined {ago(u.createdAt)}</span>
                    </span>
                    <span className={h.rowSide}>
                      {u.pro === 'PAYING' ? (
                        <span className={h.tag} style={{ '--tone': 'var(--success-green)' } as CSSProperties}>
                          Paying
                        </span>
                      ) : u.pro === 'TRIAL' ? (
                        <span className={h.tag} style={{ '--tone': 'var(--brand-purple)' } as CSSProperties}>
                          On trial
                        </span>
                      ) : u.hasStudentAccess ? (
                        <span className={h.tag}>Free</span>
                      ) : (
                        <span className={h.tag}>Onboarding</span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
