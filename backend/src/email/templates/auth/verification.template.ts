import { emailConfig } from '../../email.config';
import { RenderedEmail } from '../../types';
import { clip, codeTile, ctaButton, paragraph, renderEmail, safeName, smallMuted } from '../shared';

export interface VerificationEmailData {
  firstName: string;
  code: string;
  /** Bound into the link so it can only ever verify this one account. */
  email: string;
  role?: string;
}

/** The sign-up code: a 6-digit code to type, or one button that does it all.
 *  Both expire in 10 minutes. The code leads, and is in the preview line, so
 *  it can be read from the lock screen. */
export function renderVerificationEmail(data: VerificationEmailData): RenderedEmail {
  const name = safeName(data.firstName);
  const plainName = clip((data.firstName || '').trim() || 'there', 40);
  const isCreator = data.role === 'INSTRUCTOR' || data.role?.toLowerCase() === 'creator';
  const magicLink = `${emailConfig.appUrl}/verify-email?token=${encodeURIComponent(data.code)}&email=${encodeURIComponent(data.email)}`;

  return renderEmail({
    subject: isCreator
      ? `Hey ${plainName}! Confirm your Teyro creator account`
      : `Hey ${plainName}! Is this really your email?`,
    preheader: `Your Teyro code is ${data.code}. It works for 10 minutes.`,
    scene: 'verify',
    headline: `Is this really you, ${name}?`,
    bodyHtml: `
      ${paragraph(`It's Tey. Before I open your ${isCreator ? 'Creator Studio' : 'lessons'}, I need to know this email is yours. Type this code in Teyro:`)}
      ${codeTile(data.code)}
      ${smallMuted('Or skip the typing:')}
      ${ctaButton("Yes, it's me", magicLink)}
      ${smallMuted("The code and the button work for 10 minutes. If you didn't sign up to Teyro, ignore this email.")}
    `,
  });
}
