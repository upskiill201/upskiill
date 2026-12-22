import { RenderedEmail } from '../../types';
import { clip, ctaButton, escapeHtml, note, paragraph, renderEmail, safeName, smallMuted, strong } from '../shared';

export interface PaymentFailedData {
  firstName: string;
  courseName: string;
  retryUrl: string;
  reason?: string;
}

export function renderPaymentFailedEmail(data: PaymentFailedData): RenderedEmail {
  return renderEmail({
    subject: "Your payment didn't go through",
    preheader: `No charge was made for ${data.courseName}.`,
    scene: 'card',
    headline: 'Your card said no',
    bodyHtml: `
      ${paragraph(`Hey ${safeName(data.firstName)}. Your payment for ${strong(escapeHtml(clip(data.courseName)))} didn't go through.`)}
      ${data.reason ? note('amber', 'What your bank said', escapeHtml(data.reason)) : ''}
      ${note('green', 'No charge was made')}
      ${ctaButton('Try again', data.retryUrl)}
      ${smallMuted('If this keeps happening, your bank or card may be blocking the payment.')}
    `,
  });
}
