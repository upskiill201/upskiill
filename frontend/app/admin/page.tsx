'use client';

/**
 * Teyro HQ — Overview, rebuilt around getting paid (founder, 2026-12-14:
 * "for the next couple of months I'm focused on getting paid users").
 *
 * One source of numbers: GET /admin/insights/growth (admin-revenue.service),
 * where a learner is a real signup (no admins, creators or HQ_INTERNAL_EMAILS
 * test accounts), so signups, trials and paid always agree with each other.
 * The paywall panel reads /admin/insights/paywall.
 *
 * Rebuilt around conversion on 2026-12-23 ("I need to see how this new update
 * is doing"). Top to bottom: what is leaking money right now (only when
 * something is), the four money numbers, conversion from opening onboarding
 * to the trial (components/admin/growth/Conversion.tsx, its own endpoint: it
 * counts visitors, where the rest of this page counts accounts), why people
 * don't start, the money of the period, countries, payment problems, the
 * people on trial, and the newest signups.
 */

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { Glyph, type GlyphName } from '@/components/art/Glyph';
import { useAdminData } from '@/components/admin/AdminUI';
import {
  Bars,
  Face,
  Hero,
  LoadError,
  MoreLink,
  Panel,
  RangeSwitch,
  Skeleton,
  Tile,
  ago,
  compact,
  greeting,
  hq as h,
  money,
  periodOf,
  rangeQuery,
  type GrowthRange,
  type Stat,
} from '@/components/admin/hq/HQ';
import { Donut, StageBar, TrendChart } from '@/components/admin/hq/GrowthCharts';
import { Conversion } from '@/components/admin/growth/Conversion';
import g from '@/components/admin/hq/growth.module.css';
import { exitReasonLabel, stopLabel } from '@/lib/admin/growthLabels';

interface Person {
  id: string;
  fullName: string;
  avatarUrl: string | null;
}

type Stage = 'PAYING' | 'TRIAL' | 'TRIAL_ENDED' | 'IN_APP_FREE' | 'AT_PAYWALL' | 'ONBOARDING';

interface CountryRow {
  country: string;
  tier: 'T1' | 'T2' | 'T3';
  onboardingStarted: number;
  onboardingCompleted: number;
  signups: number;
  sawPaywall: number;
  trials: number;
  paid: number;
  revenueMinor: number;
  onboardingCompletePct: number;
  paywallToTrialPct: number;
  trialToPaidPct: number;
}

const TIER_LABEL: Record<CountryRow['tier'], string> = { T1: 'Tier 1', T2: 'Tier 2', T3: 'Tier 3' };

/** "Nigeria" for NG; the code itself where the browser has no name. */
function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}

interface Growth {
  range: GrowthRange;
  trialGateFrom: string;
  now: {
    paying: number;
    byPlan: { MONTHLY: number; YEARLY: number };
    trialing: number;
    endingSoon: number;
    pastDue: number;
    cancelling: number;
    trialCancelling: number;
    mrrMinor: number;
  };
  period: {
    signups: Stat;
    sawPaywall: Stat;
    trials: Stat;
    trialsEnded: Stat;
    converted: Stat;
    newPaying: Stat;
    revenueMinor: Stat;
    signupToTrialPct: number;
    trialToPaidPct: number;
  };
  /** By country (founder, 2026-12-21). Older servers don't send it. */
  byCountry?: CountryRow[];
  stages: { stage: Stage; count: number }[];
  series: { day: string; signups: number; trials: number; ended: number; paid: number }[];
  trials: (Person & { plan: string; provider: string; trialEnd: string | null; startedAt: string | null; cancelling: boolean })[];
  endedTrials: (Person & { plan: string; endedAt: string; outcome: 'PAID' | 'PAYMENT_FAILING' | 'DID_NOT_PAY' })[];
  signups: (Person & { createdAt: string; stage: Stage; gated: boolean })[];
  leaks: {
    lostCheckouts: (Person & { at: string; plan: string | null })[];
    freeRiders: number;
    freeRiderSample: (Person & { createdAt: string; lessons: number })[];
  };
  email: {
    ok: boolean;
    sent7d: number;
    failed7d: number;
    lastSentAt: string | null;
    lastFailedAt: string | null;
    errors: { message: string; count: number }[];
  };
  /** Older backends don't send it yet. */
  payments?: Payments;
}

type IssueKind = 'LOST_TRIAL' | 'BANK_CHECK_UNFINISHED' | 'DECLINED' | 'CHECKOUT_ERROR' | 'RENEWAL_FAILED' | 'FORM_DID_NOT_LOAD';

interface Payments {
  ok: boolean;
  webhook: { configured: boolean; ok: boolean; lastAt: string | null; received7d: number };
  counts: Partial<Record<IssueKind, number>>;
  issues: { kind: IssueKind; at: string; user: { id: string | null; fullName: string; avatarUrl: string | null }; plan: string | null; trial: boolean | null; detail: string | null }[];
}

/** What each payment problem means, and what to do about it, in plain words. */
const ISSUE: Record<IssueKind, { label: string; tone: string; help: string }> = {
  LOST_TRIAL: {
    label: 'Told yes, got nothing',
    tone: 'var(--error-red)',
    help: 'The paywall said the trial started but no subscription exists. Check them in Stripe.',
  },
  BANK_CHECK_UNFINISHED: {
    label: 'Bank check unfinished',
    tone: 'var(--warning)',
    help: 'Card sent to Stripe, but the bank confirmation was never completed. Ask them to try again.',
  },
  DECLINED: {
    label: 'Card declined',
    tone: 'var(--warning)',
    help: 'Their bank refused the card. Another card or Apple Pay / Google Pay usually works.',
  },
  CHECKOUT_ERROR: {
    label: 'Checkout error',
    tone: 'var(--error-red)',
    help: 'Something failed on our side or at Stripe. Look at the code shown.',
  },
  RENEWAL_FAILED: {
    label: 'Renewal failed',
    tone: 'var(--error-red)',
    help: 'Their card was declined when the trial ended or the plan renewed.',
  },
  FORM_DID_NOT_LOAD: {
    label: 'Card form didn’t load',
    tone: 'var(--error-red)',
    help: 'Stripe’s card form failed to load for them (connection or a blocker).',
  },
};

interface Paywall {
  totals: { saw: number; won: number; winPct: number; closed: number; mobileMoney: number };
  surveys: { reason: string; count: number }[];
  /** Taps on the paywall's "What stopped you?". */
  stops?: { reason: string; count: number }[];
  errors: { type: string; code: string; count: number }[];
}

const STAGE: Record<Stage, { label: string; tone: string; hint?: string }> = {
  PAYING: { label: 'Paying', tone: 'var(--success-green)' },
  TRIAL: { label: 'On free trial', tone: 'var(--brand-purple)' },
  TRIAL_ENDED: { label: 'Trial ended, not paying', tone: 'var(--text-muted)' },
  IN_APP_FREE: { label: 'In the app, no trial', tone: 'var(--warning)', hint: 'older accounts, or slipped past the gate' },
  AT_PAYWALL: { label: 'Stopped at the paywall', tone: 'var(--error-red)' },
  ONBOARDING: { label: 'Left before the paywall', tone: 'var(--color-brand)' },
};

const plural = (n: number, one: string, many = `${one}s`) => `${compact(n)} ${n === 1 ? one : many}`;

function daysLeft(iso: string | null): number | null {
  if (!iso) return null;
  return Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000));
}

function Alert({ tone, icon, title, children, href, go }: { tone: string; icon: GlyphName; title: string; children: React.ReactNode; href?: string; go?: string }) {
  const body = (
    <>
      <span className={g.alertIcon} aria-hidden="true">
        <Glyph name={icon} size={20} strokeWidth={2.6} />
      </span>
      <span className={g.alertText}>
        <strong>{title}</strong>
        <span>{children}</span>
      </span>
      {href && go && (
        <span className={g.alertGo}>
          {go} <Glyph name="arrow" size={13} strokeWidth={3} />
        </span>
      )}
    </>
  );
  const style = { '--tone': tone } as CSSProperties;
  return href ? (
    <Link href={href} className={g.alert} style={style}>
      {body}
    </Link>
  ) : (
    <div className={g.alert} style={style} role="alert">
      {body}
    </div>
  );
}

export default function AdminOverviewPage() {
  const [range, setRange] = useState<GrowthRange>(30);
  const { data, error, mutate } = useAdminData<Growth>(`/api/admin/insights/growth?${rangeQuery(range)}`);
  const { data: pw } = useAdminData<Paywall>(`/api/admin/insights/paywall?${rangeQuery(range)}`);

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data || !data.now) return <Skeleton />;

  const { now, period, leaks, email } = data;
  const payments = data.payments;
  const paymentIssues = payments?.issues ?? [];
  const openIssues = paymentIssues.filter((i) => i.kind !== 'LOST_TRIAL' && i.kind !== 'RENEWAL_FAILED').length;
  const isToday = range === 'today';
  const periodText = periodOf(range);
  const inPeriod = isToday ? 'today' : `in the ${periodText}`;
  const lost = leaks.lostCheckouts.length;
  const trialOutcomes = {
    paid: data.endedTrials.filter((t) => t.outcome === 'PAID').length,
    failing: data.endedTrials.filter((t) => t.outcome === 'PAYMENT_FAILING').length,
    left: data.endedTrials.filter((t) => t.outcome === 'DID_NOT_PAY').length,
  };
  const stopAtPaywall = data.stages.find((s) => s.stage === 'AT_PAYWALL')?.count ?? 0;

  return (
    <div className={h.page}>
      <Hero
        pose={!email.ok || lost > 0 ? 'pointing' : 'cheering'}
        title={`${greeting()}! Here’s how Teyro is converting.`}
        sub={`${plural(now.paying, 'paying subscriber')}, ${plural(now.trialing, 'person', 'people')} on a free trial, and ${plural(
          period.signups.value,
          'new signup',
        )} ${inPeriod}.`}
        right={<RangeSwitch value={range} onChange={setRange} today />}
      />

      {/* What is leaking money right now. Silent when nothing is. */}
      {(!email.ok || lost > 0 || leaks.freeRiders > 0 || now.pastDue > 0 || now.endingSoon > 0 || (payments && !payments.webhook.ok) || openIssues > 0) && (
        <div className={g.alerts}>
          {payments && !payments.webhook.ok && (
            <Alert tone="var(--error-red)" icon="card" title="Stripe isn’t reaching Teyro" href="#payment-problems" go="Payment problems">
              {!payments.webhook.configured
                ? 'The Stripe webhook secret isn’t set on the server, so Stripe’s updates are refused.'
                : payments.webhook.lastAt
                  ? `The last Stripe update arrived ${ago(payments.webhook.lastAt)}, though people submitted cards since.`
                  : 'No Stripe update has ever arrived, though people submitted cards.'}{' '}
              Without it, trials that finish their bank check late, renewals and failed payments aren’t recorded. Add the live
              webhook in Stripe → Developers → Webhooks.
            </Alert>
          )}
          {openIssues > 0 && (
            <Alert tone="var(--warning)" icon="card" title={`${plural(openIssues, 'person', 'people')} couldn’t finish paying in the last 14 days`} href="#payment-problems" go="See who">
              {paymentIssues
                .filter((i) => i.kind !== 'LOST_TRIAL' && i.kind !== 'RENEWAL_FAILED')
                .slice(0, 3)
                .map((i) => `${i.user.fullName} (${ISSUE[i.kind].label.toLowerCase()})`)
                .join(', ')}
              . Each one is someone who wanted Pro: worth a message.
            </Alert>
          )}
          {!email.ok && (
            <Alert tone="var(--error-red)" icon="mail" title="Email is broken: no email is reaching learners" href="/admin/trial-campaign" go="Trial emails">
              {email.lastSentAt ? `the last email went out ${ago(email.lastSentAt)}; ` : 'no email has gone out; '}
              {compact(email.failed7d)} failed this week
              {email.errors[0] && (
                <>
                  {' '}
                  with <code>{email.errors[0].message.replace(/\.$/, '')}</code>
                </>
              )}
              . Trial, reminder and receipt emails all stop until the sending domain works again.
            </Alert>
          )}
          {lost > 0 && (
            <Alert tone="var(--error-red)" icon="card" title={`${plural(lost, 'person', 'people')} saw “your trial started” but got no trial`} href={`/admin/pro/${leaks.lostCheckouts[0].id}`} go="See the first">
              {leaks.lostCheckouts
                .slice(0, 3)
                .map((p) => `${p.fullName} (${ago(p.at)})`)
                .join(', ')}
              . The paywall said yes before the bank check finished. If Stripe shows a saved card for them, the server starts
              the trial within 15 minutes; with no saved card, ask them to try again.
            </Alert>
          )}
          {leaks.freeRiders > 0 && (
            <Alert tone="var(--warning)" icon="unlock" title={`${plural(leaks.freeRiders, 'new account')} got into the app without the trial`} href={`/admin/users/${leaks.freeRiderSample[0]?.id ?? ''}`} go="See one">
              Signed up after the trial gate went live, never started a trial, and still learn on later days. They skip
              onboarding (so its paywall) entirely:{' '}
              {leaks.freeRiderSample
                .slice(0, 3)
                .map((p) => `${p.fullName}, ${plural(p.lessons, 'lesson')}`)
                .join(' · ')}
              .
            </Alert>
          )}
          {now.pastDue > 0 && (
            <Alert tone="var(--error-red)" icon="card" title={`${plural(now.pastDue, 'payment')} failing`} href="/admin/pro" go="Pro">
              Subscribers whose renewal card was declined. They keep Pro for the grace window, then lose it.
            </Alert>
          )}
          {now.endingSoon > 0 && (
            <Alert tone="var(--brand-purple)" icon="hourglass" title={`${plural(now.endingSoon, 'trial')} ${now.endingSoon === 1 ? 'ends' : 'end'} in the next 2 days`} href="/admin/pro" go="Pro">
              The moment they’re charged or lost. {now.trialCancelling > 0 ? `${compact(now.trialCancelling)} already said they won’t continue.` : ''}
            </Alert>
          )}
        </div>
      )}

      {/* The four money numbers, right now. */}
      <div className={g.money}>
        <Link href="/admin/pro" className={g.moneyCard} style={{ '--tone': 'var(--success-green)' } as CSSProperties}>
          <span className={g.moneyLabel}>Paying subscribers</span>
          <span className={g.moneyValue}>{compact(now.paying)}</span>
          <span className={g.moneyHint}>
            <strong>{now.byPlan.YEARLY}</strong> yearly · <strong>{now.byPlan.MONTHLY}</strong> monthly
            {now.cancelling > 0 ? ` · ${now.cancelling} cancelling` : ''}
          </span>
        </Link>
        <Link href="/admin/pro" className={g.moneyCard} style={{ '--tone': 'var(--brand-purple)' } as CSSProperties}>
          <span className={g.moneyLabel}>On free trial</span>
          <span className={g.moneyValue}>{compact(now.trialing)}</span>
          <span className={g.moneyHint}>
            <strong>{now.endingSoon}</strong> end in 2 days
          </span>
        </Link>
        <Link href="/admin/pro" className={g.moneyCard} style={{ '--tone': 'var(--warning)' } as CSSProperties}>
          <span className={g.moneyLabel}>Monthly revenue</span>
          <span className={g.moneyValue}>{money(now.mrrMinor)}</span>
          <span className={g.moneyHint}>
            <strong>{money(now.mrrMinor * 12)}</strong> a year at this rate
          </span>
        </Link>
        <div className={g.moneyCard} style={{ '--tone': 'var(--color-brand)' } as CSSProperties}>
          <span className={g.moneyLabel}>Trial → paid</span>
          <span className={g.moneyValue}>{period.trialsEnded.value > 0 ? `${period.trialToPaidPct}%` : '–'}</span>
          <span className={g.moneyHint}>
            {period.trialsEnded.value > 0
              ? `${period.converted.value} of ${plural(period.trialsEnded.value, 'trial')} that ended`
              : `no trials ended ${inPeriod}`}
          </span>
        </div>
      </div>

      {/* Conversion: the reason to open this page. */}
      <Conversion range={range} action={<MoreLink href="/admin/onboarding">Screen by screen</MoreLink>} />

      <div className={h.grid2}>
        {pw && pw.surveys && (
          <Panel
            title="Why they don’t start the trial"
            note="What people told the paywall when they left, and the card problems it saw."
            action={<MoreLink href="/admin/pro">Paywall detail</MoreLink>}
          >
            {pw.surveys.length === 0 && pw.errors.length === 0 && !pw.stops?.length ? (
              <p className={h.empty}>No answers or card problems {isToday ? 'today' : 'in this period'}.</p>
            ) : (
              <>
                {(pw.stops?.length ?? 0) + pw.surveys.length > 0 && (
                  <Bars
                    tone="var(--error-red)"
                    rows={[
                      ...(pw.stops ?? []).map((r) => ({ label: stopLabel(r.reason), value: r.count })),
                      ...pw.surveys.map((r) => ({ label: exitReasonLabel(r.reason), value: r.count })),
                    ].sort((x, y) => y.value - x.value)}
                  />
                )}
                <div className={g.facts}>
                  {pw.errors.map((e) => (
                    <span key={`${e.type}-${e.code}`} className={g.fact}>
                      Card {e.type === 'CARD_ERROR' ? 'error' : 'declined'}: <strong>{e.code.replace(/_/g, ' ')}</strong> ×{e.count}
                    </span>
                  ))}
                  <span className={g.fact}>
                    Mobile Money opened <strong>{pw.totals.mobileMoney}</strong>
                  </span>
                </div>
              </>
            )}
          </Panel>
        )}
        <Panel title="Where new accounts are now" note={stopAtPaywall > 0 ? `Accounts made ${inPeriod}. ${compact(stopAtPaywall)} reached the paywall and stopped there.` : `Accounts made ${inPeriod}.`}>
          <StageBar parts={data.stages.map((s) => ({ label: STAGE[s.stage].label, hint: STAGE[s.stage].hint, tone: STAGE[s.stage].tone, value: s.count }))} />
        </Panel>
      </div>

      {/* The money of the period: every account, however it signed up. */}
      <h2 className={g.sectionTitle}>Money, {periodText}</h2>
      <div className={h.tiles}>
        <Tile icon={<Glyph name="userPlus" size={19} />} tone="var(--color-brand)" label="New accounts" value={compact(period.signups.value)} stat={period.signups} href="/admin/users" />
        <Tile
          icon={<Glyph name="hourglass" size={19} />}
          tone="var(--brand-purple)"
          label="Trials started"
          value={compact(period.trials.value)}
          stat={period.trials}
          href="/admin/pro"
        />
        <Tile icon={<Glyph name="crown" size={19} />} tone="var(--success-green)" label="New paying" value={compact(period.newPaying.value)} stat={period.newPaying} href="/admin/pro" />
        <Tile icon={<Glyph name="coinDollar" size={19} />} tone="var(--warning)" label="Revenue" value={money(period.revenueMinor.value)} stat={period.revenueMinor} href="/admin/pro" />
      </div>

      {!isToday && (
        <Panel title="Trials and payments, day by day" note="Tap a name to hide its line. Hover a day for its numbers.">
          <TrendChart
            days={data.series.map((p) => p.day)}
            series={[
              { key: 'trials', label: 'Trials started', tone: 'var(--brand-purple)', values: data.series.map((p) => p.trials) },
              { key: 'ended', label: 'Trials ended', tone: 'var(--warning)', values: data.series.map((p) => p.ended) },
              { key: 'paid', label: 'New paying', tone: 'var(--success-green)', values: data.series.map((p) => p.paid) },
            ]}
          />
        </Panel>
      )}

      {data.byCountry && (
        <Panel
          title="By country"
          note={`Onboarding by where visitors were ${inPeriod}; signups to paid by the country each account was made from. Tier is the price that country sees.`}
          flush
        >
          {data.byCountry.length === 0 ? (
            <p className={h.empty}>No countries recorded yet. They start with visits after this update.</p>
          ) : (
            <div className={g.scroll}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th>Country</th>
                    <th>Price</th>
                    <th className={g.num}>Onboarding</th>
                    <th className={g.num}>Finished</th>
                    <th className={g.num}>Signups</th>
                    <th className={g.num}>Saw paywall</th>
                    <th className={g.num}>Trials</th>
                    <th className={g.num}>Paid</th>
                    <th className={g.num}>Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {data.byCountry.map((r) => (
                    <tr key={r.country}>
                      <td>{countryName(r.country)}</td>
                      <td className={g.muted}>{TIER_LABEL[r.tier]}</td>
                      <td className={g.num}>{compact(r.onboardingStarted)}</td>
                      <td className={g.num}>
                        {compact(r.onboardingCompleted)}
                        {r.onboardingStarted > 0 && <span className={g.muted}> · {r.onboardingCompletePct}%</span>}
                      </td>
                      <td className={g.num}>{compact(r.signups)}</td>
                      <td className={g.num}>{compact(r.sawPaywall)}</td>
                      <td className={g.num}>
                        {compact(r.trials)}
                        {r.sawPaywall > 0 && <span className={g.muted}> · {r.paywallToTrialPct}%</span>}
                      </td>
                      <td className={g.num}>
                        {compact(r.paid)}
                        {r.trials > 0 && <span className={g.muted}> · {r.trialToPaidPct}%</span>}
                      </td>
                      <td className={g.num}>{money(r.revenueMinor)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      )}

      {payments && (
        <div id="payment-problems">
          <Panel
            title="Payment problems, last 14 days"
            flush
            action={
              <span className={h.rowMeta} style={{ paddingRight: 20 }}>
                Stripe updates: {payments.webhook.lastAt ? `last ${ago(payments.webhook.lastAt)}` : 'none yet'} · {payments.webhook.received7d} this week
              </span>
            }
          >
            {paymentIssues.length === 0 ? (
              <p className={h.empty}>No payment problems. Every card submitted in the last 14 days went through.</p>
            ) : (
              <ul className={h.list}>
                {paymentIssues.map((i, idx) => (
                  <li key={`${i.kind}-${i.user.id ?? idx}-${i.at}`}>
                    <Link href={i.user.id ? `/admin/pro/${i.user.id}` : '/admin/pro'} className={h.row}>
                      <Face person={i.user} />
                      <span className={h.rowMain}>
                        <span className={h.rowTitle}>{i.user.fullName}</span>
                        <span className={h.rowMeta}>
                          {ago(i.at)}
                          {i.plan ? ` · ${i.plan === 'YEARLY' ? 'Yearly' : 'Monthly'}` : ''}
                          {i.trial ? ' · free trial' : ''}
                          {i.detail ? ` · ${i.detail}` : ''} · {ISSUE[i.kind].help}
                        </span>
                      </span>
                      <span className={h.rowSide}>
                        <span className={h.tag} style={{ '--tone': ISSUE[i.kind].tone } as CSSProperties}>
                          {ISSUE[i.kind].label}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      )}

      <div className={h.grid2}>
        <Panel title="On a free trial now" flush action={<span style={{ paddingRight: 20 }}><MoreLink href="/admin/pro">Teyro Pro</MoreLink></span>}>
          {data.trials.length === 0 ? (
            <p className={h.empty}>Nobody is on a trial right now.</p>
          ) : (
            <ul className={h.list}>
              {data.trials.map((t) => {
                const left = daysLeft(t.trialEnd);
                return (
                  <li key={t.id}>
                    <Link href={`/admin/pro/${t.id}`} className={h.row}>
                      <Face person={t} />
                      <span className={h.rowMain}>
                        <span className={h.rowTitle}>{t.fullName}</span>
                        <span className={h.rowMeta}>
                          {t.plan === 'YEARLY' ? 'Yearly' : 'Monthly'} · {t.provider === 'MESOMB' ? 'Mobile Money' : 'Card'} · started {ago(t.startedAt)}
                        </span>
                      </span>
                      <span className={h.rowSide}>
                        {t.cancelling ? (
                          <span className={h.tag} style={{ '--tone': 'var(--error-red)' } as CSSProperties}>
                            Won’t continue
                          </span>
                        ) : (
                          <span className={`${g.days} ${left !== null && left <= 2 ? g.daysSoon : ''}`}>{left === null ? '–' : `${left}d left`}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Trials that ended" note={data.endedTrials.length > 0 ? 'The latest 12.' : undefined}>
          {data.endedTrials.length === 0 ? (
            <p className={h.empty}>No trial has ended yet.</p>
          ) : (
            <>
              <Donut
                centre={`${Math.round((trialOutcomes.paid / Math.max(1, data.endedTrials.length)) * 100)}%`}
                centreLabel="paid"
                parts={[
                  { label: 'Paid', value: trialOutcomes.paid, tone: 'var(--success-green)' },
                  { label: 'Card failing', value: trialOutcomes.failing, tone: 'var(--error-red)' },
                  { label: 'Didn’t pay', value: trialOutcomes.left, tone: 'var(--text-muted)' },
                ]}
              />
              <ul className={h.list}>
                {data.endedTrials.slice(0, 5).map((t) => (
                  <li key={`${t.id}-${t.endedAt}`}>
                    <Link href={`/admin/pro/${t.id}`} className={h.row}>
                      <Face person={t} />
                      <span className={h.rowMain}>
                        <span className={h.rowTitle}>{t.fullName}</span>
                        <span className={h.rowMeta}>
                          {t.plan === 'YEARLY' ? 'Yearly' : 'Monthly'} · ended {ago(t.endedAt)}
                        </span>
                      </span>
                      <span className={h.rowSide}>
                        <span
                          className={h.tag}
                          style={{ '--tone': t.outcome === 'PAID' ? 'var(--success-green)' : t.outcome === 'PAYMENT_FAILING' ? 'var(--error-red)' : 'var(--text-muted)' } as CSSProperties}
                        >
                          {t.outcome === 'PAID' ? 'Paid' : t.outcome === 'PAYMENT_FAILING' ? 'Card failing' : 'Didn’t pay'}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>
      </div>

      <Panel title="Newest signups" flush action={<span style={{ paddingRight: 20 }}><MoreLink href="/admin/users">All users</MoreLink></span>}>
        {data.signups.length === 0 ? (
          <p className={h.empty}>No signups yet.</p>
        ) : (
          <ul className={h.list}>
            {data.signups.map((u) => {
              const st = STAGE[u.stage];
              const leak = u.stage === 'IN_APP_FREE' && u.gated;
              return (
                <li key={u.id}>
                  <Link href={`/admin/users/${u.id}`} className={h.row}>
                    <Face person={u} />
                    <span className={h.rowMain}>
                      <span className={h.rowTitle}>{u.fullName}</span>
                      <span className={h.rowMeta}>Joined {ago(u.createdAt)}</span>
                    </span>
                    <span className={h.rowSide}>
                      <span className={h.tag} style={{ '--tone': leak ? 'var(--error-red)' : st.tone } as CSSProperties}>
                        {leak ? 'In app, skipped trial' : st.label}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}
