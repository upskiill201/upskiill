import { RenderedEmail } from '../../types';
import { ctaButton, escapeHtml, paragraph, receipt, renderEmail, safeName, smallMuted } from '../shared';

export interface EmailChangedData {
  firstName: string;
  newEmail: string;
  changedAt: Date;
  supportEmail?: string;
}

/** Sent to the OLD address — the security-relevant recipient — confirming a
 *  change the account owner may not have made. */
export function renderEmailChangedEmail(data: EmailChangedData): RenderedEmail {
  const when = data.changedAt.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  const support = escapeHtml(data.supportEmail || 'support@teyro.app');

  return renderEmail({
    subject: 'Your Teyro account email was changed',
    preheader: "If this wasn't you, tell us right away.",
    scene: 'security',
    headline: 'Your account email was changed',
    unsigned: true,
    bodyHtml: `
      ${paragraph(`Hey ${safeName(data.firstName)}. The email on your Teyro account just changed.`)}
      ${receipt([
        { label: 'New email', value: escapeHtml(data.newEmail) },
        { label: 'Changed on', value: escapeHtml(when) },
      ])}
      ${paragraph("If this was you, there's nothing to do. If it wasn't, tell us right away and we'll secure your account.")}
      ${ctaButton("This wasn't me", `mailto:${support}`)}
      ${smallMuted(`Or write to ${support}. This is a security notice, so it is always sent.`)}
    `,
  });
}
