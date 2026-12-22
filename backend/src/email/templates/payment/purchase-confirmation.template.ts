import { RenderedEmail } from '../../types';
import { clip, ctaButton, escapeHtml, formatMoney, paragraph, receipt, renderEmail, safeName, strong } from '../shared';

export interface PurchaseConfirmationData {
  firstName: string;
  courseName: string;
  creatorName: string;
  amount: number;
  currency: string;
  paidAt: Date;
  courseUrl: string;
  transactionId?: string;
}

export function renderPurchaseConfirmationEmail(data: PurchaseConfirmationData): RenderedEmail {
  const course = escapeHtml(clip(data.courseName));
  const amount = formatMoney(data.amount, data.currency);
  const date = data.paidAt.toLocaleDateString('en-US', { dateStyle: 'medium' });

  return renderEmail({
    subject: `You're in. ${clip(data.courseName, 60)} is yours.`,
    preheader: `Payment confirmed: ${amount}. Here's your receipt.`,
    scene: 'paid',
    headline: `You're in, ${safeName(data.firstName)}!`,
    bodyHtml: `
      ${paragraph(`${strong(course)} is yours. Here's your receipt. Now the fun part.`)}
      ${receipt([
        { label: 'Course', value: course },
        { label: 'Creator', value: escapeHtml(clip(data.creatorName)) },
        { label: 'Date', value: escapeHtml(date) },
        ...(data.transactionId ? [{ label: 'Reference', value: escapeHtml(data.transactionId) }] : []),
        { label: 'Paid', value: escapeHtml(amount), total: true },
      ])}
      ${ctaButton('Start learning', data.courseUrl)}
    `,
  });
}
