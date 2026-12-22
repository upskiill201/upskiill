import { BaseEmailData, RenderedEmail } from '../../types';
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

export type CheckoutAbandonedStage = 1 | 2 | 3 | 4;

export interface CheckoutAbandonedData extends BaseEmailData {
  stage: CheckoutAbandonedStage;
  courseName: string;
  creatorName: string;
  /** What the course teaches — real course data only, never fabricated (spec §12). */
  shortDescription?: string;
  checkoutUrl: string;
  courseUrl: string;
}

/** No fabricated urgency/scarcity anywhere in this file — spec §12/§8 of the
 *  voice guide. Each stage's copy only ever references real course data. */
export function renderCheckoutAbandonedEmail(
  data: CheckoutAbandonedData,
): RenderedEmail {
  const name = safeName(data.firstName);
  const card = lessonCard({
    label: 'Your course',
    title: escapeHtml(clip(data.courseName)),
    sub: `By ${escapeHtml(clip(data.creatorName))}`,
    icon: 'book',
  });
  const desc = data.shortDescription ? paragraph(escapeHtml(clip(data.shortDescription, 220))) : '';
  const footer = { unsubscribeUrl: data.unsubscribeUrl, preferencesUrl: data.preferencesUrl };

  switch (data.stage) {
    case 1:
      return renderEmail({
        ...footer,
        subject: 'Your course is still waiting',
        preheader: `${data.courseName} is right where you left it.`,
        scene: 'resume',
        headline: `You were almost there, ${name}`,
        bodyHtml: `
          ${card}
          ${paragraph("One step left, and it's the short one. Pick up where you left off whenever you're ready.")}
          ${ctaButton('Continue checkout', data.checkoutUrl)}
        `,
      });
    case 2:
      return renderEmail({
        ...footer,
        subject: 'Still thinking about it?',
        preheader: `What you'll get from ${data.courseName}`,
        scene: 'lesson',
        headline: "Still thinking? Fair. Here's what you get",
        bodyHtml: `
          ${card}
          ${desc}
          ${ctaButton('Continue checkout', data.checkoutUrl)}
        `,
      });
    case 3:
      return renderEmail({
        ...footer,
        subject: 'One more thing',
        preheader: `${data.courseName}, the quick version`,
        scene: 'gift',
        headline: "Still deciding? Here's the quick version",
        bodyHtml: `
          ${card}
          ${desc}
          ${paragraph('Learn at your own pace, on any device. Your access starts the moment you check out.')}
          ${ctaButton('View course', data.courseUrl)}
        `,
      });
    case 4:
    default:
      return renderEmail({
        ...footer,
        subject: "We'll leave it here",
        preheader: `${data.courseName} will be here when you're ready`,
        scene: 'back',
        headline: `Not ready yet, ${name}? That's okay`,
        bodyHtml: `
          ${card}
          ${paragraph('It will still be here if you decide to come back. So will I.')}
          ${ctaButton('View course', data.courseUrl)}
          ${smallMuted("I won't keep emailing you about this one.")}
        `,
      });
  }
}
