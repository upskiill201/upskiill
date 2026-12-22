import { BaseEmailData, RenderedEmail } from '../../types';
import { ctaButton, escapeHtml, iconList, leagueName, paragraph, renderEmail, safeName, statTiles, type EmailIcon } from '../shared';

export interface WeeklySummaryData extends BaseEmailData {
  xpEarned: number;
  lessonsCompleted: number;
  currentStreak: number;
  /** Omit any section whose underlying data doesn't exist — spec §16 "only include metrics that actually exist". */
  leagueResult?: { tier: string; outcome: 'PROMOTED' | 'STAYED' | 'DEMOTED' };
  /** Their study buddies' week (network/circle-week.ts); omitted with no buddies. */
  circle?: {
    buddies: number;
    buddyLessons: number;
    top: { name: string; lessons: number } | null;
    inspired: number;
  };
  continueUrl: string;
}

const LEAGUE_OUTCOME = { PROMOTED: 'you moved up', STAYED: 'you held your spot', DEMOTED: 'you moved down' };

function circleSection(c: NonNullable<WeeklySummaryData['circle']>): string {
  const lines = [
    `Your ${c.buddies === 1 ? 'study buddy' : `${c.buddies} study buddies`} finished ${c.buddyLessons} ${c.buddyLessons === 1 ? 'lesson' : 'lessons'} this week.`,
  ];
  if (c.top) lines.push(`${escapeHtml(c.top.name)} led with ${c.top.lessons}.`);
  if (c.inspired > 0) lines.push(`And ${c.inspired} ${c.inspired === 1 ? 'person' : 'people'} started a course because of you.`);
  return iconList([{ icon: 'friends', title: 'Your buddies', text: lines.join(' ') }]);
}

export function renderWeeklySummaryEmail(data: WeeklySummaryData): RenderedEmail {
  const learned = data.lessonsCompleted > 0;
  const lessons = `${data.lessonsCompleted} ${data.lessonsCompleted === 1 ? 'lesson' : 'lessons'}`;
  const stats: { icon: EmailIcon; value: string; label: string }[] = [
    { icon: 'bolt', value: data.xpEarned.toLocaleString('en-US'), label: 'XP earned' },
    { icon: 'book', value: String(data.lessonsCompleted), label: data.lessonsCompleted === 1 ? 'lesson done' : 'lessons done' },
    { icon: 'flame', value: String(data.currentStreak), label: 'day streak' },
  ];
  if (data.leagueResult) {
    stats.push({
      icon: 'trophy',
      value: leagueName(data.leagueResult.tier),
      label: LEAGUE_OUTCOME[data.leagueResult.outcome],
    });
  }

  return renderEmail({
    subject: learned ? `Your week on Teyro: ${lessons}, ${data.xpEarned} XP` : 'Your week on Teyro',
    preheader: learned ? 'I kept score, so you don’t have to.' : 'A quiet one. Next week is wide open.',
    scene: 'week',
    headline: learned ? `Look at your week, ${safeName(data.firstName)}` : `A quiet week, ${safeName(data.firstName)}`,
    unsubscribeUrl: data.unsubscribeUrl,
    preferencesUrl: data.preferencesUrl,
    bodyHtml: `
      ${statTiles(stats)}
      ${data.circle ? circleSection(data.circle) : ''}
      ${paragraph(learned ? 'I kept score, so you don’t have to. One lesson today and the new week starts ahead.' : 'It happens. I’ve already forgotten about it. (I haven’t.) One lesson and the new week starts ahead.')}
      ${ctaButton('Keep going', data.continueUrl)}
    `,
  });
}
