import { BaseEmailData, RenderedEmail } from '../../types';
import { ctaButton, iconList, paragraph, pathList, renderEmail, safeName, smallMuted } from '../shared';

export interface ReachData extends BaseEmailData {
  /** They installed the app but notifications are off. */
  installed: boolean;
  /** Their browser said "Block" to notifications. */
  blocked: boolean;
  /** Which ask this is (picks the variant). */
  nag: number;
  /** /start: the install + reminders walkthrough. */
  setupUrl: string;
}

/**
 * "Install me and turn on reminders", in Tey's voice. Sent to learners Tey
 * can't push to, on the REACH cadence, until they can be (and on demand from
 * HQ). The facts are simple and true: reminders only reach a phone from the
 * installed app with notifications allowed.
 */
export function renderReachEmail(data: ReachData): RenderedEmail {
  const name = safeName(data.firstName);
  const layout = (subject: string, preheader: string, headline: string, bodyHtml: string) =>
    renderEmail({
      subject,
      preheader,
      scene: 'phone',
      headline,
      bodyHtml,
      unsubscribeUrl: data.unsubscribeUrl,
      preferencesUrl: data.preferencesUrl,
    });

  // Blocked can only be undone in the phone's own settings; anyone else just
  // follows the walkthrough behind the button.
  const howTo = data.blocked
    ? iconList([
        {
          icon: 'mute',
          title: 'Notifications are blocked',
          text: 'Open your phone’s settings, allow notifications for Teyro, then turn reminders on in Teyro’s Settings.',
        },
      ])
    : pathList(data.installed ? ['Open Teyro', 'Tap “Turn on reminders”'] : ['Add Teyro to your Home Screen', 'Open it', 'Tap “Turn on reminders”'], '20 seconds. I timed it.');

  if (data.installed) {
    return layout(
      'You installed me, then muted me?',
      'I live on your Home Screen and I can’t say a word.',
      `${name}, you muted me?`,
      `
      ${paragraph('I live on your Home Screen now, which is lovely. Except notifications are off, so I just sit there. Silently. Watching your streak wobble.')}
      ${howTo}
      ${ctaButton('Turn on reminders', data.setupUrl)}
    `,
    );
  }

  const variants = [
    {
      subject: 'I can’t remind you. Literally.',
      pre: 'You haven’t given me a way. Let’s fix that in 20 seconds.',
      head: `${name}, I have a problem.`,
      body: 'My whole job is reminding you to learn, and right now I can’t. No app on your Home Screen, no notifications. I’m a reminder robot with no voice.',
    },
    {
      subject: 'Put me on your Home Screen',
      pre: 'Teyro works best as an app, and it takes 20 seconds.',
      head: `Hi ${name}. Small favour?`,
      body: 'Add Teyro to your Home Screen. You get one-tap lessons, and I get to nudge you before your streak runs out. Everybody wins. Mostly you.',
    },
    {
      subject: 'Still can’t reach you',
      pre: 'I’ll keep asking. You know I will.',
      head: `${name}, it’s me. Through email. Again.`,
      body: 'Email is my backup plan. My real plan is a friendly little nudge on your phone, right when your lesson is due. Install me and turn reminders on, and these emails stop.',
    },
  ];
  const v = variants[Math.abs(data.nag) % variants.length];
  return layout(
    v.subject,
    v.pre,
    v.head,
    `
    ${paragraph(v.body)}
    ${howTo}
    ${ctaButton('Install Teyro', data.setupUrl)}
    ${smallMuted('On iPhone, reminders only work from the installed app. That’s Apple’s rule, not mine.')}
  `,
  );
}
