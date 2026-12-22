import { BaseEmailData, RenderedEmail } from '../../types';
import { ctaButton, escapeHtml, lessonCard, paragraph, renderEmail, safeName } from '../shared';

export interface AchievementUnlockedData extends BaseEmailData {
  achievementName: string;
  achievementDescription: string;
  profileUrl: string;
}

export function renderAchievementUnlockedEmail(data: AchievementUnlockedData): RenderedEmail {
  return renderEmail({
    subject: `You unlocked ${data.achievementName}`,
    preheader: 'It’s on your profile. Go and look at it.',
    scene: 'award',
    headline: `Okay, look at you, ${safeName(data.firstName)}`,
    unsubscribeUrl: data.unsubscribeUrl,
    preferencesUrl: data.preferencesUrl,
    bodyHtml: `
      ${lessonCard({
        label: 'New achievement',
        title: escapeHtml(data.achievementName),
        sub: escapeHtml(data.achievementDescription),
        icon: 'trophy',
      })}
      ${paragraph('You earned this one. It’s on your profile now, where everybody can see it. I made sure.')}
      ${ctaButton('See my achievement', data.profileUrl)}
    `,
  });
}
