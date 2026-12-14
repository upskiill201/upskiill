import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { trialCampaignAudience } from '../../common/trial-campaign.util';
import { emailConfig } from '../../email/email.config';
import { EmailJobRepository } from '../../email/jobs/email-job.repository';
import {
  TRIAL_CAMPAIGN_EVENT,
  TRIAL_CAMPAIGN_TEMPLATE,
  type TrialCampaignJobPayload,
} from '../../email/jobs/trial-campaign.processor';
import { TRIAL_CAMPAIGN_STEPS, type TrialCampaignStep } from '../../email/templates/pro/trial-campaign.template';
import { PrismaService } from '../../prisma/prisma.service';
import { resolveLocalNow } from '../state/local-time.util';
import { trialGateApplies } from '../../user-onboarding/trial-gate';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** How far back sign-ups are picked up automatically (older ones are the backfill's). */
const SIGNUP_WINDOW = 7 * DAY;

/**
 * When each email goes, from the start of a learner's campaign: [day, local
 * hour]. Step 1 is an hour after sign-up whatever the time; day 1 is the
 * evening (the streak email, when today hasn't counted yet); the rest late
 * morning, their time.
 */
const SCHEDULE: Record<TrialCampaignStep, { day: number; hour: number | null }> = {
  1: { day: 0, hour: null },
  2: { day: 1, hour: 19 },
  3: { day: 2, hour: 11 },
  4: { day: 3, hour: 11 },
  5: { day: 5, hour: 11 },
  6: { day: 7, hour: 11 },
};

/** The 6 send times for a campaign starting at `start`, at their local hours. */
export function trialCampaignTimes(at: Date, offsetMinutes: number): Record<TrialCampaignStep, Date> {
  const out = {} as Record<TrialCampaignStep, Date>;
  const start = intoTheDay(at, offsetMinutes);
  const localMs = start.getTime() - offsetMinutes * 60_000;
  const localMidnight = Math.floor(localMs / DAY) * DAY;
  for (const step of TRIAL_CAMPAIGN_STEPS) {
    const { day, hour } = SCHEDULE[step];
    out[step] =
      hour === null
        ? new Date(start.getTime() + HOUR)
        : new Date(localMidnight + day * DAY + hour * HOUR + offsetMinutes * 60_000);
  }
  return out;
}

/** A start in their night moves to 9am their time (so email 1 never lands at 3am). */
function intoTheDay(at: Date, offsetMinutes: number): Date {
  const local = at.getTime() - offsetMinutes * 60_000;
  const midnight = Math.floor(local / DAY) * DAY;
  const hour = (local - midnight) / HOUR;
  if (hour >= 8 && hour < 21) return at;
  const nine = midnight + (hour >= 21 ? DAY : 0) + 9 * HOUR;
  return new Date(nine + offsetMinutes * 60_000);
}

export interface BackfillSummary {
  dryRun: boolean;
  eligible: number;
  byGroup: { stuck: number; free: number };
  skipped: Record<string, number>;
  /** Days the first emails are spread over (the daily cap). */
  days: number;
  perDay: number;
  queued: number;
  sample: { email: string; group: 'stuck' | 'free'; createdAt: string }[];
}

/**
 * Tey's free-trial campaign (founder, 2026-12-10): six emails over seven days
 * to every learner who signed up and never started the trial.
 *
 *  - New sign-ups: picked up every 10 minutes; their whole campaign is queued
 *    at once (each email re-checks at send time, so starting the trial
 *    silences the rest without cancelling anything).
 *  - The learners already here: a one-off backfill started from Teyro HQ,
 *    spread over days by a daily cap so Resend and inbox reputation hold.
 *
 * One dedupe key per learner per step, so the cron, the backfill and a retry
 * can never send anyone the same email twice.
 */
@Injectable()
export class TrialCampaignJourney {
  private readonly logger = new Logger(TrialCampaignJourney.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jobs: EmailJobRepository,
  ) {}

  @Cron('0 */10 * * * *', { name: 'trial-campaign-signups' })
  async scheduledSignups(): Promise<void> {
    if (!emailConfig.schedulerEnabled || !emailConfig.trialCampaignEnabled) return;
    try {
      const n = await this.startRecentSignups();
      if (n > 0) this.logger.log(`trial campaign: started for ${n} new sign-up(s)`);
    } catch (err) {
      this.logger.warn(`trial campaign sign-up scan failed: ${(err as Error).message}`);
    }
  }

  /** Learners who signed up in the last 7 days and have no campaign yet. */
  async startRecentSignups(now = new Date()): Promise<number> {
    const users = await this.candidates({ createdAt: { gte: new Date(now.getTime() - SIGNUP_WINDOW) } });
    let started = 0;
    for (const u of users) {
      if (!(await trialCampaignAudience(this.prisma, u.id)).eligible) continue;
      // Signed up before this ran (launch day, or a missed tick): start from
      // now, never from the past, so nobody gets a pile of emails at once.
      const start = new Date(Math.max(u.createdAt.getTime(), now.getTime() - HOUR));
      await this.queue(u, start, 'signup');
      started++;
    }
    return started;
  }

  /**
   * The learners already here (signed up more than 7 days ago). Dry run
   * first: who and how many, nothing queued. The real run queues everyone's
   * campaign, first emails spread over the day(s) at `perDay` a day.
   */
  async backfill(opts: { dryRun: boolean; perDay?: number; now?: Date }): Promise<BackfillSummary> {
    const now = opts.now ?? new Date();
    const perDay = Math.max(1, Math.floor(opts.perDay ?? emailConfig.trialCampaignBackfillPerDay));
    const users = await this.candidates({ createdAt: { lt: new Date(now.getTime() - SIGNUP_WINDOW) } });

    const picked: typeof users = [];
    const skipped: Record<string, number> = {};
    for (const u of users) {
      const a = await trialCampaignAudience(this.prisma, u.id);
      if (a.eligible) picked.push(u);
      else skipped[a.reason] = (skipped[a.reason] ?? 0) + 1;
    }
    const groups = await this.groupsOf(picked.map((u) => u.id));
    const byGroup = { stuck: 0, free: 0 };
    for (const u of picked) byGroup[groups.get(u.id) ?? 'free']++;

    let queued = 0;
    if (!opts.dryRun) {
      // Waves: perDay learners a day, spaced through the day.
      const gap = DAY / perDay;
      for (let i = 0; i < picked.length; i++) {
        const start = new Date(now.getTime() + Math.floor(i / perDay) * DAY + (i % perDay) * gap - HOUR);
        await this.queue(picked[i], start, 'backfill');
        queued++;
      }
    }

    return {
      dryRun: opts.dryRun,
      eligible: picked.length,
      byGroup,
      skipped,
      days: Math.ceil(picked.length / perDay),
      perDay,
      queued,
      sample: picked.slice(0, 10).map((u) => ({
        email: maskEmail(u.email),
        group: groups.get(u.id) ?? 'free',
        createdAt: u.createdAt.toISOString(),
      })),
    };
  }

  /**
   * Starts the campaign again, from email 1, for learners whose emails
   * failed to send (2026-12-14: the teyro.app sending domain lost its DNS
   * records, so Resend refused every email from Dec 5 and the campaign's
   * first emails all failed). A failed send leaves an email_logs row whose
   * idempotency key blocks any retry, so this clears that learner's failed
   * logs and campaign jobs, then queues a fresh campaign from now, first
   * emails spread by the daily cap. Bounced/complained addresses are never
   * restarted (the audience check skips them). Dry run first.
   */
  async restartFailed(opts: { dryRun: boolean; perDay?: number; now?: Date }) {
    const now = opts.now ?? new Date();
    const perDay = Math.max(1, Math.floor(opts.perDay ?? emailConfig.trialCampaignBackfillPerDay));
    const failedRows = await this.prisma.emailLog.findMany({
      where: { templateKey: TRIAL_CAMPAIGN_TEMPLATE, status: 'FAILED', userId: { not: null } },
      select: { userId: true },
      distinct: ['userId'],
    });
    const ids = failedRows.map((r) => r.userId!).filter(Boolean);
    const users = ids.length
      ? await this.prisma.user.findMany({
          where: { id: { in: ids } },
          select: { id: true, email: true, createdAt: true, timezone: true, timezoneOffsetMinutes: true },
          orderBy: { createdAt: 'desc' },
        })
      : [];
    const picked: typeof users = [];
    const skipped: Record<string, number> = {};
    for (const u of users) {
      const a = await trialCampaignAudience(this.prisma, u.id);
      if (a.eligible) picked.push(u);
      else skipped[a.reason] = (skipped[a.reason] ?? 0) + 1;
    }

    let queued = 0;
    if (!opts.dryRun) {
      const gap = DAY / perDay;
      for (let i = 0; i < picked.length; i++) {
        const u = picked[i];
        await this.prisma.emailLog.deleteMany({
          where: { userId: u.id, templateKey: TRIAL_CAMPAIGN_TEMPLATE, status: 'FAILED' },
        });
        await this.prisma.emailJob.deleteMany({
          where: { userId: u.id, templateKey: TRIAL_CAMPAIGN_TEMPLATE, status: { in: ['PENDING', 'FAILED', 'SKIPPED'] } },
        });
        // Anything already SENT keeps its job row (and so its dedupe key):
        // only steps that never reached the inbox go out again.
        const start = new Date(now.getTime() + Math.floor(i / perDay) * DAY + (i % perDay) * gap - HOUR);
        await this.queue(u, start, 'signup');
        queued++;
      }
    }
    return {
      dryRun: opts.dryRun,
      failedLearners: users.length,
      eligible: picked.length,
      skipped,
      perDay,
      days: Math.ceil(picked.length / perDay),
      queued,
    };
  }

  /** Learners (not creators/admins) with no campaign queued yet. */
  private async candidates(where: { createdAt: { gte?: Date; lt?: Date } }) {
    const users = await this.prisma.user.findMany({
      where: { ...where, role: 'STUDENT', hasCreatorAccess: false, accountStatus: 'ACTIVE' },
      select: { id: true, email: true, createdAt: true, timezone: true, timezoneOffsetMinutes: true },
      orderBy: { createdAt: 'asc' },
      take: 5000,
    });
    if (users.length === 0) return users;
    const started = await this.prisma.emailJob.findMany({
      where: { userId: { in: users.map((u) => u.id) }, templateKey: TRIAL_CAMPAIGN_TEMPLATE },
      select: { userId: true },
      distinct: ['userId'],
    });
    const has = new Set(started.map((s) => s.userId));
    return users.filter((u) => !has.has(u.id));
  }

  private async groupsOf(userIds: string[]): Promise<Map<string, 'stuck' | 'free'>> {
    const rows = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, createdAt: true, onboardingSession: { select: { onboardingComplete: true } } },
    });
    return new Map(
      rows.map((r) => [
        r.id,
        trialGateApplies(r.createdAt) && !r.onboardingSession?.onboardingComplete ? ('stuck' as const) : ('free' as const),
      ]),
    );
  }

  private async queue(
    u: { id: string; timezone: string | null; timezoneOffsetMinutes: number | null },
    start: Date,
    via: TrialCampaignJobPayload['via'],
  ) {
    const times = trialCampaignTimes(start, resolveLocalNow(u).offsetMinutes);
    for (const step of TRIAL_CAMPAIGN_STEPS) {
      await this.jobs.enqueue({
        userId: u.id,
        eventType: TRIAL_CAMPAIGN_EVENT,
        templateKey: TRIAL_CAMPAIGN_TEMPLATE,
        dueAt: times[step],
        dedupeKey: `${TRIAL_CAMPAIGN_TEMPLATE}:${u.id}:${step}`,
        payload: { step, via } satisfies TrialCampaignJobPayload,
      });
    }
  }
}

/** "ad***@gmail.com": enough for HQ to recognise, not a mailing list. */
function maskEmail(email: string): string {
  const [name, domain] = email.split('@');
  return `${name.slice(0, 2)}***@${domain ?? ''}`;
}
