import { RenderedEmail } from '../../types';
import {
  benefitList,
  ctaButton,
  escapeHtml,
  note,
  paragraph,
  receipt,
  renderEmail,
  safeName,
  smallMuted,
  strong,
  type EmailScene,
} from '../shared';

/**
 * Every Teyro Pro billing email, in Tey's voice. One file so the promises
 * these emails make (dates, amounts, "you won't be charged") can be read
 * side by side with the paywall's, and so they never drift apart.
 *
 * Rules: every number is real (passed in from the subscription row or the
 * Stripe invoice), every date is the learner's, and an email that tells
 * someone they won't be charged is only ever sent when that is true (the
 * processor re-checks the subscription before rendering).
 *
 * Words: "your plan", never "Pro" (founder), and never a free plan to fall
 * back on, because Teyro doesn't have one (pro/pro-required.ts): when a plan
 * ends the lessons close, and what stays is the learner's progress.
 */

export const PRO_BILLING_EMAIL_KINDS = [
  'trial-started',
  'trial-reminder',
  'trial-ended',
  'converted',
  'payment-failed',
  'action-required',
  'access-ended',
  'renewal-upcoming',
  'cancel-confirmed',
  'refunded',
  'prepaid-paid',
  'prepaid-ending',
  'prepaid-ended',
  'checkout-recovery',
  'decide-later',
] as const;
export type ProBillingEmailKind = (typeof PRO_BILLING_EMAIL_KINDS)[number];

/** Marketing ones respect unsubscribes; the rest are about money and always go. */
export const PRO_MARKETING_EMAILS: ReadonlySet<ProBillingEmailKind> = new Set([
  'checkout-recovery',
  'decide-later',
]);

export interface ProBillingEmailData {
  firstName: string;
  appUrl: string;
  /** "yearly" | "monthly" */
  plan?: 'yearly' | 'monthly';
  /** Pre-formatted money, e.g. "$59.99". */
  amount?: string;
  /** Pre-formatted dates in the learner's timezone. */
  date?: string;
  reminderDate?: string;
  /** Lessons finished during the trial (trial reminder only, shown when > 0). */
  trialLessons?: number;
  /** First charge after a trial failed: there is no grace period. */
  noGrace?: boolean;
  /** Stripe's hosted page for a payment that needs the bank's yes. */
  actionUrl?: string;
  /** Prepaid days left: 3 or 1. */
  daysLeft?: number;
  /** A real, unexpired offer the learner still holds (forever = founding price). */
  offer?: { percentOff: number; endsAt: string; forever?: boolean };
  /** Never had a trial, so the 7-day free trial is still theirs. */
  trialAvailable?: boolean;
  /** The cancellation was made during the trial. */
  wasTrial?: boolean;
  /** Marketing kinds only. */
  unsubscribeUrl?: string;
  preferencesUrl?: string;
}

export const PRO_BENEFITS = [
  'Every course on Teyro, including creator courses',
  'As many lessons a day as you want',
  'Unlimited hearts, so mistakes never stop you',
  'A free streak repair every month',
];

/** The line about an offer the learner still holds, true to its kind. */
export function offerLine(offer: { percentOff: number; endsAt: string; forever?: boolean }): string {
  return offer.forever
    ? `Your <strong>founding price, ${offer.percentOff}% off for as long as you stay,</strong> is still yours until ${escapeHtml(offer.endsAt)}.`
    : `Your <strong>${offer.percentOff}% off the first year</strong> is still yours until ${escapeHtml(offer.endsAt)}.`;
}

export function renderProBillingEmail(
  kind: ProBillingEmailKind,
  d: ProBillingEmailData,
): RenderedEmail {
  const name = safeName(d.firstName);
  const amount = escapeHtml(d.amount ?? '');
  const date = escapeHtml(d.date ?? '');
  const plan = d.plan ? `${d.plan} ` : '';
  const planLabel = d.plan === 'yearly' ? 'Yearly' : d.plan === 'monthly' ? 'Monthly' : 'Teyro';
  const settings = `${d.appUrl}/dashboard/settings`;
  const learn = `${d.appUrl}/dashboard`;
  const pro = `${d.appUrl}/pro`;
  const updateCard = `${d.appUrl}/pro/billing/update-card`;
  const saved = 'Your progress, streak and Coins stay saved.';

  let subject: string;
  let preheader: string;
  let scene: EmailScene;
  let headline: string;
  let body: string;

  switch (kind) {
    case 'trial-started':
      subject = 'Your 7-day free trial has started';
      preheader = `$0 today. I'll remind you before it ends.`;
      scene = 'gift';
      headline = `Everything is open, ${name}!`;
      body = `
        ${paragraph('Every course, as many lessons as you like, and mistakes never cost a heart. Here is exactly how the trial works:')}
        ${receipt([
          { label: 'Today', value: '$0' },
          ...(d.reminderDate ? [{ label: 'I email you a reminder', value: escapeHtml(d.reminderDate) }] : []),
          { label: 'Your trial ends', value: date },
          { label: `Then, for the ${escapeHtml(plan)}plan`, value: amount, total: true },
        ])}
        ${paragraph("Cancel any time before it ends and you won't pay anything.")}
        ${ctaButton('Keep learning', learn)}
        ${smallMuted('Manage or cancel any time in Settings.')}
      `;
      break;

    case 'trial-reminder':
      subject = `Your free trial ends on ${d.date ?? 'soon'}`;
      preheader = 'A heads-up, as promised.';
      scene = 'time';
      headline = 'A heads-up, as promised';
      body = `
        ${paragraph(`Hey ${name}. Your free trial ends soon${d.trialLessons ? `, and you've already finished ${strong(`${d.trialLessons} ${d.trialLessons === 1 ? 'lesson' : 'lessons'}`)} in it. Nice` : ''}.`)}
        ${receipt([
          { label: 'Your trial ends', value: date },
          { label: `Then, for the ${escapeHtml(plan)}plan`, value: amount, total: true },
        ])}
        ${paragraph('Want to keep going? Do nothing, and every course stays open.')}
        ${paragraph(`Not for you? Cancel before then in Settings and you won't be charged. ${saved}`)}
        ${ctaButton('Review my plan', settings)}
      `;
      break;

    case 'trial-ended':
      subject = "Your trial ended. You weren't charged.";
      preheader = 'No charge. Everything you did is saved.';
      scene = 'paused';
      headline = 'Your trial is over. No charge, promise';
      body = `
        ${paragraph(`Hey ${name}. Your free trial ended and no money was taken.`)}
        ${note('green', 'Nothing is lost', saved)}
        ${paragraph('Your lessons are closed for now. Pick a plan whenever you like and you carry on from the same spot.')}
        ${ctaButton('Pick a plan', pro)}
      `;
      break;

    case 'converted':
      subject = "It's official. Your plan is on.";
      preheader = 'Your receipt, and every course stays open.';
      scene = 'paid';
      headline = `It's official, ${name}!`;
      body = `
        ${paragraph("Your trial is now a full plan. Every course stays open. Let's use it.")}
        ${receipt([
          { label: 'Plan', value: planLabel },
          ...(d.date ? [{ label: 'Renews on', value: date }] : []),
          { label: 'Paid', value: amount, total: true },
        ])}
        ${ctaButton('Keep learning', learn)}
        ${smallMuted('Receipts and your card are in Settings, under Manage billing. Cancel any time there.')}
      `;
      break;

    case 'payment-failed':
      subject = "Your Teyro payment didn't go through";
      preheader = 'No money was taken. Updating your card takes a minute.';
      scene = 'card';
      headline = 'Your card said no';
      body = d.noGrace
        ? `
        ${paragraph(`Hey ${name}. Your trial ended, but the ${strong(amount)} payment for your plan didn't go through, so your lessons are paused.`)}
        ${note('green', 'No money was taken', 'Nothing you did is lost.')}
        ${paragraph('Update your card and every course opens again straight away.')}
        ${ctaButton('Update my card', updateCard)}
      `
        : `
        ${paragraph(`Hey ${name}. We couldn't take the ${strong(amount)} payment for your plan.`)}
        ${d.date ? note('amber', `Your lessons stay open until ${date}`, "We'll keep trying until then. Update your card first and you won't lose a day.") : paragraph("Update your card so your lessons stay open.")}
        ${ctaButton('Update my card', updateCard)}
        ${smallMuted('No money was taken. If it keeps failing, your bank may be blocking the payment.')}
      `;
      break;

    case 'action-required':
      subject = 'Your bank needs you to confirm a payment';
      preheader = 'It takes a few seconds.';
      scene = 'card';
      headline = 'Your bank needs one quick yes';
      body = `
        ${paragraph(`Hey ${name}. Your bank wants you to confirm the ${strong(amount)} payment for your Teyro plan. It takes a few seconds.`)}
        ${ctaButton('Confirm the payment', d.actionUrl || updateCard)}
        ${smallMuted("Nothing is charged until you confirm. If you didn't expect this, ignore it and your plan will pause.")}
      `;
      break;

    case 'access-ended':
      subject = 'Your Teyro plan has ended';
      preheader = 'Your progress is saved.';
      scene = 'paused';
      headline = 'Your plan has paused';
      body = `
        ${paragraph(`Hey ${name}. We couldn't take the payment for your plan, so it has ended and your lessons are closed for now.`)}
        ${note('green', 'Nothing is lost', saved)}
        ${ctaButton('Restart my plan', pro)}
      `;
      break;

    case 'renewal-upcoming':
      subject = `Your Teyro plan renews on ${d.date ?? 'soon'}`;
      preheader = 'A friendly heads-up. Nothing to do if you want to keep it.';
      scene = 'time';
      headline = 'A year already? A friendly heads-up';
      body = `
        ${paragraph(`Hey ${name}. Your yearly plan renews soon.`)}
        ${receipt([
          { label: 'Renews on', value: date },
          { label: 'Yearly plan', value: amount, total: true },
        ])}
        ${paragraph("Nothing to do if you'd like to keep it. To cancel, do it before then in Settings.")}
        ${ctaButton('Manage my plan', settings)}
      `;
      break;

    case 'cancel-confirmed':
      subject = d.wasTrial
        ? "Your trial is cancelled. You won't be charged."
        : 'Your Teyro plan is cancelled';
      preheader = `Your lessons stay open until ${d.date ?? 'the end of it'}.`;
      scene = 'done';
      headline = d.wasTrial ? 'Done. No charge' : 'Done. No more charges';
      body = `
        ${paragraph(`Hey ${name}. You're cancelled, and you won't be charged again.`)}
        ${note('blue', `Your lessons stay open until ${date}`, 'You may as well use them.')}
        ${paragraph(`After that they close, and ${saved.charAt(0).toLowerCase()}${saved.slice(1)} Changed your mind? Turn renewal back on in Settings before then.`)}
        ${ctaButton('Keep learning', learn)}
      `;
      break;

    case 'refunded':
      subject = 'Your Teyro refund is on its way';
      preheader = 'Banks usually show it within 5 to 10 business days.';
      scene = 'done';
      headline = 'Your refund is on its way';
      body = `
        ${paragraph(`Hey ${name}. We've refunded your Teyro payment, so your plan has ended.`)}
        ${receipt([
          { label: 'Back on your card', value: '5 to 10 business days' },
          ...(amount ? [{ label: 'Refund', value: amount, total: true }] : []),
        ])}
        ${paragraph(`${saved} If you come back, you carry on from the same spot.`)}
        ${ctaButton('See the plans', pro)}
      `;
      break;

    case 'prepaid-paid':
      subject = 'Your Teyro plan is paid up';
      preheader = 'Every course is open. Here is your receipt.';
      scene = 'paid';
      headline = `You're all paid up, ${name}!`;
      body = `
        ${paragraph('Your Mobile Money payment went through and every course is open.')}
        ${receipt([
          { label: 'Yours until', value: date },
          { label: 'Paid', value: amount, total: true },
        ])}
        ${paragraph("Mobile Money plans don't renew by themselves. I'll remind you 3 days before it ends.")}
        ${ctaButton('Keep learning', learn)}
      `;
      break;

    case 'prepaid-ending': {
      const left = d.daysLeft ?? 3;
      subject = left === 1 ? 'Your Teyro plan ends tomorrow' : `${left} days left on your Teyro plan`;
      preheader = 'Renew now and you never lose a day.';
      scene = 'time';
      headline = left === 1 ? 'Your plan ends tomorrow' : `${left} days left on your plan`;
      body = `
        ${note('amber', `Your plan ends on ${date}`, "Mobile Money plans don't renew by themselves.")}
        ${paragraph(`Hey ${name}. Renew before then and the new period starts when this one ends, so you never lose a day.`)}
        ${ctaButton('Renew my plan', `${pro}?renew=1`)}
        ${smallMuted('Renewing takes one approval on your phone.')}
      `;
      break;
    }

    case 'prepaid-ended':
      subject = 'Your Teyro plan has ended';
      preheader = 'Your progress is saved. Renew any time.';
      scene = 'paused';
      headline = 'Your plan has ended';
      body = `
        ${paragraph(`Hey ${name}. Your Mobile Money plan ended on ${strong(date)}, so your lessons are closed for now.`)}
        ${note('green', 'Nothing is lost', saved)}
        ${ctaButton('Renew my plan', `${pro}?renew=1`)}
      `;
      break;

    case 'checkout-recovery':
      subject = 'You were one step away';
      preheader = "Your plan is saved. Here's what's waiting.";
      scene = 'gift';
      headline = `You were one step away, ${name}`;
      body = `
        ${paragraph(`Your ${escapeHtml(plan)}plan is saved. Here's what's waiting:`)}
        ${benefitList(PRO_BENEFITS)}
        ${d.offer ? note('amber', 'Your offer is still here', offerLine(d.offer)) : ''}
        ${d.trialAvailable ? paragraph('And it starts with a 7-day free trial. Cancel before it ends and you pay nothing.') : ''}
        ${ctaButton('Pick up where I left off', pro)}
      `;
      break;

    case 'decide-later':
      subject = 'You asked me to remind you';
      preheader = "It's later. Here's the short version.";
      scene = 'back';
      headline = "You said later. It's later";
      body = `
        ${paragraph(`Hey ${name}. You asked me to remind you about your plan. Here's the short version:`)}
        ${benefitList(PRO_BENEFITS)}
        ${d.trialAvailable ? paragraph('Your 7-day free trial is still waiting. Cancel before it ends and you pay nothing.') : ''}
        ${ctaButton('See the plans', pro)}
      `;
      break;
  }

  const footer = PRO_MARKETING_EMAILS.has(kind)
    ? { unsubscribeUrl: d.unsubscribeUrl, preferencesUrl: d.preferencesUrl }
    : {};
  return renderEmail({ subject, preheader, scene, headline, bodyHtml: body, ...footer });
}
