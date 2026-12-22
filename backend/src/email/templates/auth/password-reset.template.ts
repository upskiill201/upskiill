import { emailConfig } from '../../email.config';
import { RenderedEmail } from '../../types';
import { ctaButton, iconList, paragraph, renderEmail, safeName } from '../shared';

export interface PasswordResetEmailData {
  firstName: string;
  token: string;
  /** Preserved routing: STUDENT -> /reset-password, others -> /creator/reset-password. */
  role?: string;
}

export function renderPasswordResetEmail(data: PasswordResetEmailData): RenderedEmail {
  const isStudent = !data.role || data.role === 'STUDENT';
  const resetUrl = `${emailConfig.appUrl}${isStudent ? '' : '/creator'}/reset-password?token=${data.token}`;

  return renderEmail({
    subject: 'Reset your Teyro password',
    preheader: 'One tap and you can pick a new one. The link works for 30 minutes.',
    scene: 'password',
    headline: 'Forgot your password? Happens to the best of us.',
    bodyHtml: `
      ${paragraph(`Hey ${safeName(data.firstName)}, it's Tey. Pick a new password and come straight back. ${isStudent ? "Your lessons are where you left them." : 'Your studio is where you left it.'}`)}
      ${ctaButton('Pick a new password', resetUrl)}
      ${iconList([
        { icon: 'cal', text: 'This link works for 30 minutes.' },
        { icon: 'shield', text: "Didn't ask for this? Ignore it. Nothing changes until the link is used." },
      ])}
    `,
  });
}
