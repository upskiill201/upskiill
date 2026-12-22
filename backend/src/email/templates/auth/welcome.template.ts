import { emailConfig } from '../../email.config';
import { RenderedEmail } from '../../types';
import { ctaButton, iconList, paragraph, renderEmail, safeName } from '../shared';

export interface WelcomeEmailData {
  firstName: string;
}

export function renderWelcomeEmail(data: WelcomeEmailData): RenderedEmail {
  return renderEmail({
    subject: "You're in. I'm Tey.",
    preheader: 'Your account is ready, and so am I.',
    scene: 'welcome',
    headline: `You're in, ${safeName(data.firstName)}!`,
    bodyHtml: `
      ${paragraph("I'm Tey, your learning buddy. I cheer when you show up. I also notice when you don't. From now on, all of this is saved to your account:")}
      ${iconList([
        { icon: 'flame', title: 'Your streak', text: 'It grows every day you learn.' },
        { icon: 'bolt', title: 'Your XP', text: 'Every lesson earns some, and it moves you up your league.' },
        { icon: 'trophy', title: 'Your achievements', text: 'Yours to keep, and to show off.' },
      ])}
      ${ctaButton("Let's learn", `${emailConfig.appUrl}/dashboard`)}
    `,
  });
}
