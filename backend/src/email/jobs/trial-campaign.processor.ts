import { trialCampaignState } from '../../common/trial-campaign.util';
import { PrismaService } from '../../prisma/prisma.service';
import { getOrCreateExitOffer } from '../../pro/exit-offer';
import { PRO_TRIAL_DAYS } from '../../pro/pro.config';
import { emailConfig } from '../email.config';
import { EmailDispatchService } from '../email-dispatch.service';
import { EmailUnsubscribeService } from '../email-unsubscribe.service';
import { PRO_BENEFITS } from '../templates/pro/pro-billing.template';
import {
  renderTrialCampaignEmail,
  TRIAL_CAMPAIGN_STEPS,
  type TrialCampaignStep,
} from '../templates/pro/trial-campaign.template';
import { EmailCategory } from '../types';
import { formatDay } from './pro-billing-email.processor';
import type { EmailJobRow } from './email-job.repository';
import type { ProcessOutcome } from './email-job-processor.service';

export const TRIAL_CAMPAIGN_TEMPLATE = 'pro.trial-campaign';
export const TRIAL_CAMPAIGN_EVENT = 'TRIAL_CAMPAIGN';

/** IDs and hints only: everything that decides the email is read at send time. */
export interface TrialCampaignJobPayload {
  step: TrialCampaignStep;
  /** 'signup' (the 7 days after sign-up) or 'backfill' (the one-off run from HQ). */
  via: 'signup' | 'backfill';
}

/**
 * Where each group's button goes. Stuck learners: /continue (frontend
 * proxy.ts), which takes them back to their own onboarding at the free-trial
 * screen, through the login page first if their session ran out. Learners
 * already in the app: /pro, the trial screen (also behind the login wall).
 */
export function trialCampaignUrl(group: 'stuck' | 'free', step: TrialCampaignStep): string {
  const path = group === 'stuck' ? '/continue?' : '/pro?';
  return `${emailConfig.appUrl}${path}utm_source=email&utm_medium=tey&utm_campaign=trial-d${step}`;
}

/**
 * Sends one email of Tey's trial campaign if it is still true to send it:
 * the learner is still a learner, still not Pro, the trial still unused.
 * The moment any of that changes, the rest of the campaign falls silent.
 */
export async function processTrialCampaignEmail(
  prisma: PrismaService,
  dispatch: EmailDispatchService,
  unsubscribe: EmailUnsubscribeService,
  job: EmailJobRow,
  now = new Date(),
): Promise<ProcessOutcome> {
  if (!job.userId) return { sent: false, skipReason: 'NO_USER' };
  if (!emailConfig.trialCampaignEnabled) return { sent: false, skipReason: 'FEATURE_DISABLED' };
  const payload = job.payload as Partial<TrialCampaignJobPayload> | null;
  const step = payload?.step;
  if (!step || !TRIAL_CAMPAIGN_STEPS.includes(step)) return { sent: false, skipReason: 'BAD_PAYLOAD' };

  const state = await trialCampaignState(prisma, job.userId, now);
  if (!state.eligible) return { sent: false, skipReason: state.reason };

  // The last email carries the once-ever exit offer, made now so its clock
  // starts when they read about it (and shown with the real end time).
  let offer: { percentOff: number; endsAt: string } | undefined;
  if (step === 6) {
    const made = await getOrCreateExitOffer(prisma, state.user.id);
    if (made.offer) {
      const tz = await prisma.user.findUnique({ where: { id: state.user.id }, select: { timezone: true } });
      offer = { percentOff: made.offer.percentOff, endsAt: formatDay(made.offer.expiresAt, tz?.timezone, true) };
    }
  }

  const outcome = await dispatch.dispatch({
    userId: state.user.id,
    email: state.user.email,
    templateKey: TRIAL_CAMPAIGN_TEMPLATE,
    category: EmailCategory.CONVERSION,
    idempotencyKey: `${TRIAL_CAMPAIGN_TEMPLATE}:${state.user.id}:${step}`,
    metadata: { step, group: state.group, via: payload?.via ?? 'signup', offer: !!offer },
    render: () =>
      renderTrialCampaignEmail({
        step,
        group: state.group,
        firstName: state.user.firstName,
        courseName: state.course?.title,
        chapters: state.course?.chapters ?? [],
        nextLessonTitle: state.course?.nextLessonTitle,
        goalPhrase: state.goalPhrase,
        streakDays: state.streakDays,
        streakEndsTonight: state.streakEndsTonight,
        lessonsDone: state.lessonsDone,
        benefits: [...PRO_BENEFITS],
        trialDays: PRO_TRIAL_DAYS,
        offer,
        ctaUrl: trialCampaignUrl(state.group, step),
        unsubscribeUrl: unsubscribe.buildUnsubscribeUrl(state.user.id, 'MARKETING'),
        preferencesUrl: unsubscribe.buildPreferencesUrl(state.user.id),
      }),
  });
  return outcome.sent ? { sent: true } : { sent: false, skipReason: outcome.reason };
}
