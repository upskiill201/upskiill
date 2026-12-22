import { RenderedEmail } from '../../types';
import { ctaButton, escapeHtml, formatMoney, note, paragraph, receipt, renderEmail, safeName, type EmailScene } from '../shared';

export type PayoutStatus = 'INITIATED' | 'COMPLETED' | 'FAILED';

export interface PayoutEmailData {
  firstName: string;
  status: PayoutStatus;
  amount: number;
  currency: string;
  earningsUrl: string;
  failureReason?: string;
}

const COPY: Record<PayoutStatus, { scene: EmailScene; subject: string; headline: string; state: string; line: string }> = {
  INITIATED: {
    scene: 'payout',
    subject: 'Your payout is on its way',
    headline: 'Your payout is on its way',
    state: 'On its way',
    line: "I'll email you again when it lands.",
  },
  COMPLETED: {
    scene: 'payout',
    subject: 'Your payout has landed',
    headline: 'Your payout has landed',
    state: 'Paid',
    line: 'You taught, people learned, you got paid. I like how this works.',
  },
  FAILED: {
    scene: 'card',
    subject: "Your payout didn't go through",
    headline: "Your payout didn't go through",
    state: 'Failed',
    line: 'Check your payout details and we can try again.',
  },
};

export function renderPayoutEmail(data: PayoutEmailData): RenderedEmail {
  const copy = COPY[data.status];
  return renderEmail({
    subject: copy.subject,
    preheader: `${formatMoney(data.amount, data.currency)}. ${copy.line}`,
    scene: copy.scene,
    headline: copy.headline,
    bodyHtml: `
      ${receipt([
        { label: 'Status', value: copy.state },
        { label: 'Amount', value: escapeHtml(formatMoney(data.amount, data.currency)), total: true },
      ])}
      ${data.status === 'FAILED' && data.failureReason ? note('amber', 'What went wrong', escapeHtml(data.failureReason)) : ''}
      ${paragraph(`Hey ${safeName(data.firstName)}. ${copy.line}`)}
      ${ctaButton('View earnings', data.earningsUrl)}
    `,
  });
}
