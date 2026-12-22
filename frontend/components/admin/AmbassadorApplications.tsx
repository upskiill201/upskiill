'use client';

/**
 * Teyro HQ → Ambassadors: applications from teyro.app/ambassadors/apply. Read
 * them, message the person yourself on WhatsApp or by email, then mark them.
 * Nothing is sent from here.
 */

import { useState } from 'react';
import { mutate } from 'swr';
import { Glyph } from '@/components/art/Glyph';
import { COUNTRIES, PLATFORMS } from '@/lib/ambassadors';
import { Banner, Button, Card, Empty, ErrorState, Loading, Pagination, Pill, TabGroup, adminMutate, relativeTime, useAdminData } from './AdminUI';
import css from './AmbassadorApplications.module.css';

type Status = 'NEW' | 'SELECTED' | 'DECLINED';
interface Application {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  platform: string;
  handle: string | null;
  plan: string;
  status: Status;
  createdAt: string;
}
interface Page {
  items: Application[];
  counts: Record<Status, number>;
  total: number;
  page: number;
  pageCount: number;
}

const LABEL: Record<Status, string> = { NEW: 'New', SELECTED: 'Selected', DECLINED: 'Declined' };
const TONE = { NEW: 'brand', SELECTED: 'good', DECLINED: 'neutral' } as const;
const country = (code: string) => COUNTRIES.find((c) => c.code === code)?.name ?? code;
const platform = (id: string) => PLATFORMS.find(([p]) => p === id)?.[1] ?? id;

export function AmbassadorApplications() {
  const [status, setStatus] = useState<Status>('NEW');
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const { data, error, mutate: reload } = useAdminData<Page>(`/api/ambassador/admin/applications?status=${status}&page=${page}`);

  const mark = async (id: string, next: Status) => {
    setBusy(id);
    setProblem(null);
    try {
      await adminMutate(`/api/ambassador/admin/applications/${id}`, { method: 'PATCH', body: { status: next } });
      await Promise.all([reload(), mutate('/api/admin/insights/badges')]);
    } catch (e) {
      setProblem(e instanceof Error ? e.message : 'That did not save.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <Card title="Applications" icon={<Glyph name="userPlus" size={18} />}>
      <TabGroup
        options={['NEW', 'SELECTED', 'DECLINED']}
        value={status}
        onChange={(v) => {
          setStatus(v as Status);
          setPage(1);
        }}
        formatLabel={(v) => `${LABEL[v as Status]}${data ? ` (${data.counts[v as Status]})` : ''}`}
      />
      {problem && <Banner tone="warn">{problem}</Banner>}
      {error && !data ? (
        <ErrorState error={error} />
      ) : !data ? (
        <Loading />
      ) : data.items.length === 0 ? (
        <Empty>{status === 'NEW' ? 'No new applications. They come from teyro.app/ambassadors.' : `Nobody is ${LABEL[status].toLowerCase()} yet.`}</Empty>
      ) : (
        <ul className={css.list}>
          {data.items.map((a) => (
            <li key={a.id} className={css.item}>
              <div className={css.head}>
                <strong>{a.name}</strong>
                <Pill tone={TONE[a.status]}>{LABEL[a.status]}</Pill>
                <span>
                  {country(a.country)} · {relativeTime(a.createdAt)}
                </span>
              </div>
              <p className={css.plan}>{a.plan}</p>
              <dl className={css.facts}>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={`https://wa.me/${a.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
                      {a.whatsapp}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${a.email}`}>{a.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>{platform(a.platform)}</dt>
                  {/* Plain text on purpose: a stranger typed it, so it is never a link to click. */}
                  <dd>{a.handle ?? '—'}</dd>
                </div>
              </dl>
              <div className={css.actions}>
                {a.status !== 'SELECTED' && (
                  <Button size="sm" disabled={busy === a.id} onClick={() => void mark(a.id, 'SELECTED')}>
                    Select
                  </Button>
                )}
                {a.status !== 'DECLINED' && (
                  <Button size="sm" variant="secondary" disabled={busy === a.id} onClick={() => void mark(a.id, 'DECLINED')}>
                    Decline
                  </Button>
                )}
                {a.status !== 'NEW' && (
                  <Button size="sm" variant="secondary" disabled={busy === a.id} onClick={() => void mark(a.id, 'NEW')}>
                    Back to new
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {data && <Pagination page={page} pageSize={50} total={data.total} onPageChange={setPage} />}
    </Card>
  );
}
