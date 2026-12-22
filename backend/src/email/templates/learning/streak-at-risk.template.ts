import { BaseEmailData, RenderedEmail } from '../../types';
import { ctaButton, paragraph, renderEmail, safeName, smallMuted, streakRow, strong } from '../shared';

export interface StreakAtRiskData extends BaseEmailData {
  streakDays: number;
  continueUrl: string;
}

/**
 * The evening streak saver, for learners Tey can't reach by push (no device
 * subscribed, or push switched off) — push owns everyone else, so nobody
 * gets the same warning twice. States the fact, the one fix, then the owl.
 */
export function renderStreakAtRiskEmail(data: StreakAtRiskData): RenderedEmail {
  const days = `${data.streakDays}-day streak`;
  return renderEmail({
    subject: `Your ${days} ends tonight`,
    preheader: 'One lesson keeps it alive.',
    scene: 'streak',
    headline: `${safeName(data.firstName)}, your streak ends tonight`,
    unsubscribeUrl: data.unsubscribeUrl,
    preferencesUrl: data.preferencesUrl,
    bodyHtml: `
      ${streakRow(data.streakDays)}
      ${paragraph(`Today is still empty. One lesson, a few minutes, and your ${strong(days)} lives.`)}
      ${paragraph(data.streakDays >= 7 ? `${data.streakDays} days of showing up. I refuse to let that go quietly.` : 'I’m not being dramatic. (I’m being a little dramatic.)')}
      ${ctaButton('Save my streak', data.continueUrl)}
      ${smallMuted('It resets at midnight, your time.')}
    `,
  });
}
