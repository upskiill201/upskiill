'use client';

/**
 * Teyro HQ — Trial campaign (2026-12-10). Tey's 6 emails over 7 days to
 * learners who signed up and never started the free trial: how each email
 * does (sent, opened, clicked, trials started within 48h), and the one-off
 * backfill for the learners already here.
 *
 * The backfill is two steps on purpose: "Check who it reaches" counts and
 * queues nothing; only then does "Send to N learners" appear, and it asks
 * once more. Data: GET/POST /admin/trial-campaign (tey/notify).
 */

import { useState } from 'react';
import { Glyph } from '@/components/art/Glyph';
import { adminMutate, Button, Modal, useAdminData } from '@/components/admin/AdminUI';
import { Hero, LoadError, Panel, Skeleton, Tile, compact, hq as h } from '@/components/admin/hq/HQ';
import g from '@/components/admin/hq/growth.module.css';

interface StepRow {
  step: number;
  waiting: number;
  sent: number;
  opened: number;
  clicked: number;
  failed: number;
  skipped: number;
  trials: number;
}
interface Overview {
  people: { reached: number; trials: number; paid: number; unsubscribed: number };
  steps: StepRow[];
  /** Why sends failed, and whether every email is failing right now (2026-12-14). */
  failures?: { message: string; count: number; lastAt: string | null }[];
  mail?: { lastSentAt: string | null; lastFailedAt: string | null; broken: boolean };
}
interface Restart {
  dryRun: boolean;
  failedLearners: number;
  eligible: number;
  skipped: Record<string, number>;
  perDay: number;
  days: number;
  queued: number;
}
interface Backfill {
  dryRun: boolean;
  eligible: number;
  byGroup: { stuck: number; free: number };
  skipped: Record<string, number>;
  days: number;
  perDay: number;
  queued: number;
  sample: { email: string; group: 'stuck' | 'free'; createdAt: string }[];
}

/** What each email is, in a line (the copy lives in the backend template). */
const STEP_LABEL: Record<number, string> = {
  1: '1 hour · One step left',
  2: 'Day 1 evening · Your streak',
  3: 'Day 2 · Where the course takes you',
  4: 'Day 3 · How the free trial works',
  5: 'Day 5 · A week on Teyro',
  6: 'Day 7 · Last one + 30% gift',
};
const SKIP_LABEL: Record<string, string> = {
  ALREADY_PRO: 'already Pro',
  TRIAL_USED: 'trial already used',
  NOT_A_LEARNER: 'creators / admins',
  BOUNCED: 'email bounced',
  ACCOUNT_INACTIVE: 'inactive account',
  PRO_OFF: 'Pro switched off',
  USER_NOT_FOUND: 'deleted',
};

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function TrialCampaignInsights() {
  const { data, error, mutate } = useAdminData<Overview>('/api/admin/trial-campaign');
  const [preview, setPreview] = useState<Backfill | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState<Backfill | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [restart, setRestart] = useState<Restart | null>(null);

  if (error && !data) return <LoadError onRetry={() => void mutate()} />;
  if (!data) return <Skeleton />;

  const p = data.people;
  const sent = data.steps.reduce((n, s) => n + s.sent, 0);
  const waiting = data.steps.reduce((n, s) => n + s.waiting, 0);

  const check = async () => {
    setBusy(true);
    setProblem(null);
    try {
      setPreview(await adminMutate<Backfill>('/api/admin/trial-campaign/backfill/preview', { body: {} }));
    } catch (e) {
      setProblem((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const restartRun = async (dryRun: boolean) => {
    setBusy(true);
    setProblem(null);
    try {
      const r = await adminMutate<Restart>(`/api/admin/trial-campaign/restart-failed${dryRun ? '/preview' : ''}`, {
        body: dryRun ? {} : { confirm: true },
      });
      setRestart(r);
      if (!dryRun) void mutate();
    } catch (e) {
      setProblem((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const failedTotal = (data.failures ?? []).reduce((n, f) => n + f.count, 0);

  const send = async () => {
    setBusy(true);
    setProblem(null);
    try {
      const r = await adminMutate<Backfill>('/api/admin/trial-campaign/backfill', { body: { confirm: true } });
      setResult(r);
      setPreview(null);
      setConfirming(false);
      void mutate();
    } catch (e) {
      setProblem((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={h.page}>
      <Hero
        pose="pointing"
        title="Trial campaign"
        sub={`Tey's 6 emails over 7 days to learners who signed up and haven't started the free trial. ${compact(p.reached)} reached so far, ${compact(p.trials)} started the trial after.`}
      />

      {failedTotal > 0 && (
        <div className={g.alerts}>
          <div className={g.alert} role="alert">
            <span className={g.alertIcon} aria-hidden="true">
              <Glyph name="alert" size={20} strokeWidth={2.6} />
            </span>
            <span className={g.alertText}>
              <strong>
                {compact(failedTotal)} trial emails failed to send
                {data.mail?.broken ? ', and every email Teyro sends is failing right now' : ''}
              </strong>
              <span>
                {(data.failures ?? []).map((f) => (
                  <span key={f.message}>
                    <code>{f.message}</code> ×{f.count}{' '}
                  </span>
                ))}
                {data.mail?.broken
                  ? ' Fix the sending domain first (Resend → Domains → teyro.app must say Verified), then restart the failed emails below.'
                  : ' Sending works again, so the failed emails can be restarted below.'}
              </span>
            </span>
          </div>
          <Panel
            title="Restart the failed emails"
            note="Starts the campaign again, from email 1, for learners whose emails failed and who still haven't started a trial. Emails that did reach them never go twice. Spread at the daily cap."
          >
            <div className={g.facts}>
              <Button variant="secondary" onClick={() => void restartRun(true)} disabled={busy}>
                Check who it reaches
              </Button>
              {restart?.dryRun && restart.eligible > 0 && (
                <Button onClick={() => void restartRun(false)} disabled={busy || !!data.mail?.broken}>
                  Restart for {compact(restart.eligible)} learners
                </Button>
              )}
            </div>
            {restart && (
              <p className={h.panelNote}>
                {restart.dryRun
                  ? `${compact(restart.failedLearners)} learners had failed emails; ${compact(restart.eligible)} can still get them (over ${restart.days} day${restart.days === 1 ? '' : 's'} at ${restart.perDay} a day).`
                  : `Restarted for ${compact(restart.queued)} learners.`}
                {Object.keys(restart.skipped).length > 0 &&
                  ` Left out: ${Object.entries(restart.skipped)
                    .map(([k, v]) => `${v} ${SKIP_LABEL[k] ?? k}`)
                    .join(', ')}.`}
                {restart.dryRun && data.mail?.broken ? ' The restart button waits until email sending works again.' : ''}
              </p>
            )}
          </Panel>
        </div>
      )}

      <div className={h.tiles}>
        <Tile icon={<Glyph name="mail" size={19} />} tone="var(--color-brand)" label="Learners reached" value={compact(p.reached)} foot={<>{compact(waiting)} emails waiting to go</>} />
        <Tile
          icon={<Glyph name="target" size={19} />}
          tone="var(--success-green)"
          label="Started the free trial"
          value={compact(p.trials)}
          foot={<>{pct(p.trials, p.reached)}% of learners reached</>}
        />
        <Tile icon={<Glyph name="coinDollar" size={19} />} tone="var(--warning)" label="Paid" value={compact(p.paid)} foot={<>after the trial or straight away</>} />
        <Tile
          icon={<Glyph name="bellOff" size={19} />}
          tone="var(--error-red)"
          label="Unsubscribed"
          value={compact(p.unsubscribed)}
          foot={<>{pct(p.unsubscribed, p.reached)}% of learners reached</>}
        />
      </div>

      <Panel title="Email by email" note="Opens and clicks come from Resend. A trial counts for an email when it started within 48 hours after it.">
        {sent === 0 && waiting === 0 ? (
          <p className={h.empty}>Nothing sent yet. New sign-ups start automatically; run the backfill below for the learners already here.</p>
        ) : (
          <div className={g.scroll}>
            <table className={g.table}>
              <thead>
                <tr>
                  <th>Email</th>
                  <th className={g.num}>Waiting</th>
                  <th className={g.num}>Sent</th>
                  <th className={g.num}>Opened</th>
                  <th className={g.num}>Clicked</th>
                  <th className={g.num}>Trials after</th>
                  <th className={g.num}>Not sent</th>
                </tr>
              </thead>
              <tbody>
                {data.steps.map((s) => (
                  <tr key={s.step}>
                    <td>{STEP_LABEL[s.step]}</td>
                    <td className={g.num}>{compact(s.waiting)}</td>
                    <td className={g.num}>{compact(s.sent)}</td>
                    <td className={g.num}>
                      {compact(s.opened)} <span className={g.muted}>({pct(s.opened, s.sent)}%)</span>
                    </td>
                    <td className={g.num}>
                      {compact(s.clicked)} <span className={g.muted}>({pct(s.clicked, s.sent)}%)</span>
                    </td>
                    <td className={g.num}>{compact(s.trials)}</td>
                    <td className={g.num}>
                      <span className={g.muted}>{compact(s.skipped + s.failed)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel
        title="Learners already here"
        note="Everyone who signed up more than 7 days ago with no Pro and an unused trial. Creators are never included. Each learner gets the campaign once."
        action={
          <Button variant="secondary" size="sm" onClick={() => void check()} disabled={busy}>
            {busy && !confirming ? 'Checking…' : 'Check who it reaches'}
          </Button>
        }
      >
        {problem && <p className={h.empty} role="alert">{problem}</p>}
        {result && (
          <p className={h.empty}>
            Started for {compact(result.queued)} learners. First emails go out over {result.days} {result.days === 1 ? 'day' : 'days'}, {result.perDay} a day.
          </p>
        )}
        {!preview && !result && <p className={h.empty}>Check first: it only counts, nothing is sent.</p>}
        {preview && (
          <div>
            <div className={h.tiles}>
              <Tile icon={<Glyph name="users" size={19} />} tone="var(--color-brand)" label="Would get the campaign" value={compact(preview.eligible)} />
              <Tile icon={<Glyph name="lock" size={19} />} tone="var(--warning)" label="Stuck at the paywall" value={compact(preview.byGroup.stuck)} foot={<>button goes back to their paywall</>} />
              <Tile icon={<Glyph name="cap" size={19} />} tone="var(--success-green)" label="In the app, free plan" value={compact(preview.byGroup.free)} foot={<>button goes to Pro</>} />
            </div>
            {Object.keys(preview.skipped).length > 0 && (
              <p className={g.muted}>
                Left out:{' '}
                {Object.entries(preview.skipped)
                  .map(([k, v]) => `${v} ${SKIP_LABEL[k] ?? k}`)
                  .join(', ')}
                .
              </p>
            )}
            {preview.sample.length > 0 && (
              <div className={g.scroll}>
                <table className={g.table}>
                  <thead>
                    <tr>
                      <th>A few of them</th>
                      <th>Group</th>
                      <th>Signed up</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.sample.map((s) => (
                      <tr key={`${s.email}-${s.createdAt}`}>
                        <td>{s.email}</td>
                        <td>{s.group === 'stuck' ? 'Stuck at the paywall' : 'In the app'}</td>
                        <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {preview.eligible > 0 && (
              <div style={{ marginTop: 16 }}>
                <Button onClick={() => setConfirming(true)} disabled={busy}>
                  Send to {compact(preview.eligible)} learners
                </Button>
              </div>
            )}
          </div>
        )}
      </Panel>

      {confirming && preview && (
        <Modal title="Start the campaign for the learners already here?" onClose={() => setConfirming(false)}>
          <p>
            {compact(preview.eligible)} learners get Tey&apos;s 6 emails over the next 7 days. First emails are spread over{' '}
            {preview.days} {preview.days === 1 ? 'day' : 'days'}, {preview.perDay} a day. Anyone who starts the trial stops getting them. This can&apos;t be
            undone once emails go out.
          </p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={busy}>
              Cancel
            </Button>
            <Button onClick={() => void send()} disabled={busy}>
              {busy ? 'Starting…' : `Send to ${compact(preview.eligible)} learners`}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
