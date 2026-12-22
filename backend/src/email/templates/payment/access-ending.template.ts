import { RenderedEmail } from '../../types';
import {
  clip,
  ctaButton,
  escapeHtml,
  lessonCard,
  paragraph,
  renderEmail,
  safeName,
  smallMuted,
} from '../shared';

/**
 * Days relative to the access end date: 3 and 1 before it, -1 the day after.
 * Only plans that won't renew by themselves get these (Mobile Money, or a
 * card plan the learner cancelled) — nobody else has to act to keep learning.
 */
export const ACCESS_ENDING_DAYS = [3, 1, -1] as const;
export type AccessEndingDay = (typeof ACCESS_ENDING_DAYS)[number];

export interface AccessEndingData {
  firstName: string;
  courseName: string;
  daysLeft: AccessEndingDay;
  /** Formatted end date, e.g. "Oct 30" */
  endDate: string;
  completedLessons: number;
  totalLessons: number;
  renewUrl: string;
  /** The learner paid with Mobile Money (vs a cancelled card plan) */
  mobileMoney: boolean;
}

export function renderAccessEndingEmail(data: AccessEndingData): RenderedEmail {
  const name = safeName(data.firstName);
  const course = escapeHtml(clip(data.courseName));

  let subject: string;
  let lead: string;
  let cta: string;
  let headline: string;
  if (data.daysLeft === -1) {
    subject = `Your access to ${clip(data.courseName, 40)} has ended`;
    lead = `Your access to <strong>${course}</strong> ended on ${escapeHtml(data.endDate)}. Your progress and streak are saved, so renewing picks up exactly where you stopped.`;
    cta = 'Renew and keep going';
    headline = 'Your access has ended';
  } else if (data.daysLeft === 1) {
    subject = `Your access to ${clip(data.courseName, 40)} ends tomorrow`;
    lead = `Your access to <strong>${course}</strong> ends tomorrow (${escapeHtml(data.endDate)}). Renew today and you won't lose a single day.`;
    cta = 'Renew now';
    headline = 'Your access ends tomorrow';
  } else {
    subject = `3 days left on ${clip(data.courseName, 40)}`;
    lead = `Your access to <strong>${course}</strong> ends on ${escapeHtml(data.endDate)}. Renew any time before then and the new period starts when this one ends, so you never lose days.`;
    cta = 'Renew my access';
    headline = '3 days left on your course';
  }

  const how = data.mobileMoney
    ? 'Mobile Money plans don’t renew automatically. Renewing takes one approval on your phone.'
    : 'Your plan was set not to renew. Renewing takes a minute.';

  return renderEmail({
    subject,
    preheader: 'Your progress is saved either way.',
    scene: data.daysLeft === -1 ? 'paused' : 'time',
    headline,
    bodyHtml: `
      ${lessonCard({
        label: 'Your course',
        title: course,
        sub: data.totalLessons > 0 ? `${data.completedLessons} of ${data.totalLessons} lessons done` : undefined,
        progress: data.totalLessons > 0 ? (data.completedLessons / data.totalLessons) * 100 : undefined,
        icon: 'book',
      })}
      ${paragraph(`Hey ${name}. ${lead}`)}
      ${ctaButton(cta, data.renewUrl)}
      ${smallMuted(how)}
    `,
  });
}
