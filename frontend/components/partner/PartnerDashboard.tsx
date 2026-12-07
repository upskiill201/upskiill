'use client';

/**
 * A creator partner's dashboard: what their link has brought in. Counts only,
 * never who the learners are. Data: GET /partners/:code/stats?key=… (60 s cache).
 */

import { useState } from 'react';
import useSWR from 'swr';
import { TeyMark } from '@/components/brand/TeyMark';
import { Glyph } from '@/components/art/Glyph';
import { Art, type ArtName } from '@/components/art/Art';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { useHydrated } from '@/components/studio/useHydrated';
import css from './PartnerDashboard.module.css';

interface Stats {
  partner: { code: string; name: string; since: string };
  trackedLink: string;
  bounty: { monthlyCents: number; yearlyCents: number };
  totals: {
    visits: number;
    signups: number;
    trials: number;
    paid: number;
    paidMonthly: number;
    paidYearly: number;
    earnedCents: number;
  };
  signupsByPlatform: { platform: string; signups: number }[];
  days: { day: string; visits: number; signups: number; trials: number; paid: number }[];
  updatedAt: string;
}

class HttpError extends Error {
  constructor(public status: number) {
    super(`HTTP ${status}`);
  }
}

const fetcher = async (url: string): Promise<Stats> => {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new HttpError(res.status);
  return res.json();
};

const usd = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);

const PLATFORM: Record<string, { label: string; logo: React.ReactNode }> = {
  instagram: { label: 'Instagram', logo: <FaInstagram /> },
  tiktok: { label: 'TikTok', logo: <FaTiktok /> },
  youtube: { label: 'YouTube', logo: <FaYoutube /> },
  other: { label: 'Other / direct', logo: <Glyph name="link" size={16} /> },
};

const dayLabel = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

export default function PartnerDashboard({ code, partnerKey }: { code: string; partnerKey: string }) {
  // Wait for hydration: the server can't know the viewer's timezone, and SWR's
  // cache can already hold data on a client navigation (hydration mismatch).
  const hydrated = useHydrated();
  const tz = hydrated ? new Date().getTimezoneOffset() : 0;
  const url = partnerKey && hydrated
    ? `${process.env.NEXT_PUBLIC_API_URL}/partners/${encodeURIComponent(code)}/stats?key=${encodeURIComponent(partnerKey)}&tz=${tz}`
    : null;
  const { data, error, isLoading, mutate, isValidating } = useSWR<Stats>(url, fetcher, {
    refreshInterval: 120_000,
    shouldRetryOnError: (e: HttpError) => e.status >= 500,
  });

  if (!partnerKey || (error as HttpError | undefined)?.status === 404) {
    return (
      <Shell>
        <section className={css.notice}>
          <Art name="linkBroken" size={88} />
          <h1>This link doesn&apos;t open a dashboard</h1>
          <p>Use the full link Teyro sent you, including everything after the question mark.</p>
        </section>
      </Shell>
    );
  }

  if (error) {
    return (
      <Shell>
        <section className={css.notice}>
          <Art name="lifebuoy" size={88} />
          <h1>We couldn&apos;t load your numbers</h1>
          <p>That&apos;s on us, not your link.</p>
          <button type="button" className={css.retry} onClick={() => mutate()} disabled={isValidating}>
            Try again
          </button>
        </section>
      </Shell>
    );
  }

  if (isLoading || !data) {
    return (
      <Shell>
        <div className={css.skeleton} style={{ height: 150 }} />
        <div className={css.skeleton} style={{ height: 96 }} />
        <div className={css.skeleton} style={{ height: 320 }} />
      </Shell>
    );
  }

  const t = data.totals;
  const active = data.days.filter((d) => d.visits || d.signups || d.trials || d.paid);

  return (
    <Shell name={data.partner.name}>
      <section className={css.hero}>
        <div className={css.heroText}>
          <p className={css.kicker}>Earned so far</p>
          <p className={css.big}>{usd(t.earnedCents)}</p>
          <p className={css.sub}>
            {t.paidMonthly} monthly × {usd(data.bounty.monthlyCents)} + {t.paidYearly} annual × {usd(data.bounty.yearlyCents)}.
            Counted once a learner&apos;s payment has cleared.
          </p>
        </div>
        <Art name="coins" size={120} className={css.heroArt} />
      </section>

      <section className={css.linkRow}>
        <div>
          <p className={css.linkLabel}>Your link</p>
          <p className={css.linkHint}>Put it in your bio and captions. Every sign-up through it is yours.</p>
        </div>
        <CopyLink link={data.trackedLink} />
      </section>

      <ol className={css.funnel} aria-label="What your link brought in">
        <Step art="door" label="Link visits" value={t.visits} hint="Opened your link" />
        <Step art="friends" label="Sign-ups" value={t.signups} hint="New accounts" />
        <Step art="gift" label="Free trials" value={t.trials} hint="Started a trial" />
        <Step art="wallet" label="Paying" value={t.paid} hint={`${t.paidMonthly} monthly · ${t.paidYearly} annual`} strong />
      </ol>

      {t.visits === 0 && t.signups === 0 ? (
        <section className={css.notice}>
          <Art name="rocket" size={88} />
          <h2>Nothing yet, and that&apos;s normal on day one</h2>
          <p>Share your link and the first visits show up here within a couple of minutes.</p>
        </section>
      ) : (
        <>
          {data.signupsByPlatform.length > 0 && (
            <section className={css.panel}>
              <h2>Sign-ups by platform</h2>
              <ul className={css.platforms}>
                {data.signupsByPlatform.map((p) => (
                  <li key={p.platform}>
                    <span className={css.platform}>
                      <span className={css.logo}>{(PLATFORM[p.platform] ?? PLATFORM.other).logo}</span>
                      {(PLATFORM[p.platform] ?? PLATFORM.other).label}
                    </span>
                    <span className={css.bar} style={{ ['--w' as string]: `${(p.signups / t.signups) * 100}%` }} />
                    <b>{p.signups}</b>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={css.panel}>
            <h2>Day by day</h2>
            {active.length === 0 ? (
              <p className={css.muted}>No activity in the last 30 days.</p>
            ) : (
              <div className={css.tableWrap}>
                <table className={css.table}>
                  <thead>
                    <tr>
                      <th scope="col">Day</th>
                      <th scope="col">Visits</th>
                      <th scope="col">Sign-ups</th>
                      <th scope="col">Trials</th>
                      <th scope="col">Paying</th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.map((d) => (
                      <tr key={d.day}>
                        <th scope="row">{dayLabel(d.day)}</th>
                        <td>{d.visits}</td>
                        <td>{d.signups}</td>
                        <td>{d.trials}</td>
                        <td>{d.paid}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      <p className={css.foot}>
        Updated {new Date(data.updatedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}. A sign-up counts when
        it comes within 30 days of tapping your link. Paid monthly to your bank or mobile money.
      </p>
    </Shell>
  );
}

function Shell({ name, children }: { name?: string; children: React.ReactNode }) {
  return (
    <main className={css.page}>
      <header className={css.top}>
        <TeyMark size={36} />
        <div>
          <p className={css.brand}>Teyro partner</p>
          {name && <p className={css.who}>Hey {name}, here&apos;s what your videos brought in</p>}
        </div>
      </header>
      {children}
    </main>
  );
}

function Step({ art, label, value, hint, strong }: { art: ArtName; label: string; value: number; hint: string; strong?: boolean }) {
  return (
    <li className={strong ? css.strong : undefined}>
      <Art name={art} size={44} />
      <span className={css.stepLabel}>{label}</span>
      <span className={css.stepValue}>{value.toLocaleString()}</span>
      <span className={css.stepHint}>{hint}</span>
    </li>
  );
}

function CopyLink({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);
  const shown = link.replace(/^https?:\/\//, '');
  return (
    <button
      type="button"
      className={css.copy}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(link);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked: the link is on screen to copy by hand */
        }
      }}
    >
      <Glyph name={copied ? 'check' : 'copy'} size={18} />
      <span>{copied ? 'Copied!' : shown}</span>
    </button>
  );
}
