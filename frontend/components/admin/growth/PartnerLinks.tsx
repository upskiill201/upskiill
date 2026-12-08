'use client';

/**
 * Teyro HQ — Partners. Each creator partner's tracked link (for their bio and
 * captions) and private dashboard link (to send them). Data: GET /admin/partners
 * (backend/src/partner). The dashboard key is in the link: share it only with
 * that creator.
 */

import { useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import { useAdminData } from '@/components/admin/AdminUI';
import { Hero, LoadError, Panel, Skeleton, hq as h } from '@/components/admin/hq/HQ';
import g from '@/components/admin/hq/growth.module.css';
import css from './PartnerLinks.module.css';

interface PartnerLink {
  code: string;
  name: string;
  trackedLink: string;
  dashboardLink: string;
}

export function PartnerLinks() {
  const { data, error, mutate } = useAdminData<PartnerLink[]>('/api/admin/partners');

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data) return <Skeleton />;

  return (
    <div className={h.page}>
      <Hero
        pose="pointing"
        title="Creator partners"
        sub={`${data.length} ${data.length === 1 ? 'creator' : 'creators'} posting about Teyro for a bounty. Send each one their dashboard link; it shows their visits, sign-ups, trials, paying learners and earnings.`}
      />

      {data.length === 0 ? (
        <Panel title="No partners yet">
          <p className={h.empty}>Add a creator in backend/src/partner/partners.ts and they show up here.</p>
        </Panel>
      ) : (
        data.map((p) => (
          <Panel key={p.code} title={p.name} note={`Code: ${p.code}`}>
            <div className={g.scroll}>
              <dl className={css.rows}>
                <div className={css.row}>
                  <dt>Tracked link</dt>
                  <dd>
                    <code>{p.trackedLink}</code>
                    <span className={css.hint}>For their bio and captions. Add ?s=ig, ?s=tt or ?s=yt to split by platform.</span>
                  </dd>
                  <CopyButton value={p.trackedLink} />
                </div>
                <div className={css.row}>
                  <dt>Dashboard link</dt>
                  <dd>
                    <code>{p.dashboardLink}</code>
                    <span className={css.hint}>Private: anyone holding it sees this creator&apos;s counts. Send it to them only.</span>
                  </dd>
                  <div className={css.actions}>
                    <CopyButton value={p.dashboardLink} />
                    <a className={css.btn} href={p.dashboardLink} target="_blank" rel="noreferrer">
                      <Glyph name="external" size={16} /> Open
                    </a>
                  </div>
                </div>
              </dl>
            </div>
          </Panel>
        ))
      )}
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={css.btn}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard blocked: the link is on screen to select */
        }
      }}
    >
      <Glyph name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copied' : 'Copy'}
    </button>
  );
}
