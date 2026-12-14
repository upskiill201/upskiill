import { BadRequestException, Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Prisma, Role } from '@prisma/client';
import { Roles } from '../../auth/decorator/roles.decorator';
import { RolesGuard } from '../../auth/guard/roles.guard';
import { TRIAL_CAMPAIGN_TEMPLATE } from '../../email/jobs/trial-campaign.processor';
import { PrismaService } from '../../prisma/prisma.service';
import { TrialCampaignJourney } from './trial-campaign.journey';

const n = (v: bigint | number | null | undefined) => Number(v ?? 0);

/**
 * Teyro HQ → Trial campaign. How each of Tey's 6 emails is doing (sent,
 * opened, clicked, trials started after it) and the one-off backfill for
 * the learners already here: a dry run that only counts, and the real run,
 * which needs `confirm: true` and is only ever started by the founder.
 */
@Controller('admin/trial-campaign')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.ADMIN)
export class TrialCampaignController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly journey: TrialCampaignJourney,
  ) {}

  @Get()
  async overview() {
    const T = TRIAL_CAMPAIGN_TEMPLATE;
    const [steps, people, queued] = await Promise.all([
      this.prisma.$queryRaw<
        { step: number; sent: bigint; opened: bigint; clicked: bigint; failed: bigint; skipped: bigint; trials: bigint }[]
      >(Prisma.sql`
        SELECT (l.metadata->>'step')::int AS step,
          COUNT(*) FILTER (WHERE l.status = 'SENT') AS sent,
          COUNT(*) FILTER (WHERE l."openedAt" IS NOT NULL) AS opened,
          COUNT(*) FILTER (WHERE l."clickedAt" IS NOT NULL) AS clicked,
          COUNT(*) FILTER (WHERE l.status = 'FAILED') AS failed,
          COUNT(*) FILTER (WHERE l.status = 'SKIPPED') AS skipped,
          -- Trial started within 48h of this email (and after it).
          COUNT(*) FILTER (WHERE l.status = 'SENT' AND EXISTS (
            SELECT 1 FROM pro_subscriptions s WHERE s."userId" = l."userId"
              AND s."trialStart" >= l."sentAt" AND s."trialStart" < l."sentAt" + interval '48 hours'
          )) AS trials
        FROM email_logs l WHERE l."templateKey" = ${T} AND l.metadata ? 'step'
        GROUP BY 1 ORDER BY 1`),
      this.prisma.$queryRaw<{ reached: bigint; trials: bigint; paid: bigint; unsubscribed: bigint }[]>(Prisma.sql`
        WITH r AS (
          SELECT "userId" AS u, MIN("sentAt") AS first FROM email_logs
          WHERE "templateKey" = ${T} AND status = 'SENT' AND "userId" IS NOT NULL GROUP BY 1
        )
        SELECT COUNT(*) AS reached,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = r.u AND s."trialStart" >= r.first)) AS trials,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM pro_subscriptions s WHERE s."userId" = r.u AND s."hasPaid" = true AND s."createdAt" >= r.first)) AS paid,
          COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM email_preferences p WHERE p."userId" = r.u AND p."marketingOptOut" = true)) AS unsubscribed
        FROM r`),
      this.prisma.$queryRaw<{ step: number; c: bigint }[]>(Prisma.sql`
        SELECT (payload->>'step')::int AS step, COUNT(*) AS c FROM email_jobs
        WHERE "templateKey" = ${T} AND status IN ('PENDING', 'CLAIMED') GROUP BY 1`),
    ]);
    // Why sends fail (2026-12-14: a broken sending domain failed every email silently).
    const failures = await this.prisma.$queryRaw<{ error: string | null; c: bigint; last: Date | null }[]>(Prisma.sql`
      SELECT error, COUNT(*) AS c, MAX("failedAt") AS last FROM email_logs
      WHERE "templateKey" = ${T} AND status = 'FAILED' GROUP BY 1 ORDER BY 2 DESC LIMIT 3`);
    const [mail] = await this.prisma.$queryRaw<{ last_sent: Date | null; last_failed: Date | null }[]>(Prisma.sql`
      SELECT MAX("sentAt") AS last_sent, MAX("failedAt") AS last_failed FROM email_logs
      WHERE "createdAt" >= now() - interval '30 days'`);
    const waiting = new Map(queued.map((q) => [q.step, n(q.c)]));
    const p = people[0];
    return {
      people: {
        reached: n(p?.reached),
        trials: n(p?.trials),
        paid: n(p?.paid),
        unsubscribed: n(p?.unsubscribed),
      },
      failures: failures.map((f) => ({ message: f.error ?? 'unknown', count: n(f.c), lastAt: f.last })),
      mail: {
        lastSentAt: mail?.last_sent ?? null,
        lastFailedAt: mail?.last_failed ?? null,
        // Every email the platform sends is failing right now.
        broken: !!mail?.last_failed && (!mail?.last_sent || mail.last_failed > mail.last_sent),
      },
      steps: [1, 2, 3, 4, 5, 6].map((step) => {
        const r = steps.find((s) => s.step === step);
        return {
          step,
          waiting: waiting.get(step) ?? 0,
          sent: n(r?.sent),
          opened: n(r?.opened),
          clicked: n(r?.clicked),
          failed: n(r?.failed),
          skipped: n(r?.skipped),
          trials: n(r?.trials),
        };
      }),
    };
  }

  /** Learners whose trial emails failed, and how many a restart would reach. Changes nothing. */
  @Post('restart-failed/preview')
  @HttpCode(HttpStatus.OK)
  restartPreview(@Body() body: { perDay?: unknown }) {
    return this.journey.restartFailed({ dryRun: true, perDay: perDayOf(body?.perDay) });
  }

  /** Restart their campaign from email 1. Founder only, after email sending works again. */
  @Post('restart-failed')
  @HttpCode(HttpStatus.OK)
  restartFailed(@Body() body: { confirm?: unknown; perDay?: unknown }) {
    if (body?.confirm !== true) throw new BadRequestException('Send { confirm: true } to restart the failed emails.');
    return this.journey.restartFailed({ dryRun: false, perDay: perDayOf(body?.perDay) });
  }

  /** Who the backfill would reach, and how many a day. Queues nothing. */
  @Post('backfill/preview')
  @HttpCode(HttpStatus.OK)
  preview(@Body() body: { perDay?: unknown }) {
    return this.journey.backfill({ dryRun: true, perDay: perDayOf(body?.perDay) });
  }

  /** The real run. Founder only, by pressing the button in HQ. */
  @Post('backfill')
  @HttpCode(HttpStatus.OK)
  run(@Body() body: { confirm?: unknown; perDay?: unknown }) {
    if (body?.confirm !== true) throw new BadRequestException('Send { confirm: true } to start the backfill.');
    return this.journey.backfill({ dryRun: false, perDay: perDayOf(body?.perDay) });
  }
}

function perDayOf(v: unknown): number | undefined {
  const x = Number(v);
  return Number.isFinite(x) && x >= 1 && x <= 1000 ? Math.floor(x) : undefined;
}
