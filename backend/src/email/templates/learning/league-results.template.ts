import { BaseEmailData, RenderedEmail } from '../../types';
import { ctaButton, leagueBadge, paragraph, renderEmail, safeName, type EmailScene } from '../shared';

export type LeagueOutcome =
  | 'PROMOTED'
  | 'STAYED'
  | 'DEMOTED'
  | 'CHAMPION'
  | 'TOURNAMENT_EXIT'
  | 'INACTIVE_DEMOTED';

export interface LeagueResultsData extends BaseEmailData {
  /** The league they just played in (LeagueTier). */
  league: string;
  outcome: LeagueOutcome;
  rank: number | null;
  leaderboardUrl: string;
}

const COPY: Record<LeagueOutcome, { scene: EmailScene; subject: string; headline: string; line: string }> = {
  PROMOTED: {
    scene: 'leagueUp',
    subject: 'You got promoted',
    headline: 'You moved up a league!',
    line: 'Tougher rivals next week. I already told them about you.',
  },
  CHAMPION: {
    scene: 'leagueUp',
    subject: "You're the champion",
    headline: 'You won the whole tournament!',
    line: 'Champion. I’m going to say it a lot this week. Champion.',
  },
  STAYED: {
    scene: 'league',
    subject: 'Your league results are in',
    headline: 'You held your spot',
    line: 'Safe for another week. A few extra lessons and next week you climb.',
  },
  TOURNAMENT_EXIT: {
    scene: 'league',
    subject: 'Your league results are in',
    headline: 'What a tournament run',
    line: "You're back in Diamond next week, and the tournament is still there to win.",
  },
  DEMOTED: {
    scene: 'league',
    subject: 'Your league results are in',
    headline: 'You moved down a league',
    line: 'We don’t talk about it. We just win it back. A few lessons this week does it.',
  },
  INACTIVE_DEMOTED: {
    scene: 'league',
    subject: 'Your league results are in',
    headline: 'A quiet week cost you a league',
    line: 'You moved down one. One good week and you’re back up.',
  },
};

export function renderLeagueResultsEmail(data: LeagueResultsData): RenderedEmail {
  const copy = COPY[data.outcome];
  return renderEmail({
    subject: copy.subject,
    preheader: copy.line,
    scene: copy.scene,
    headline: copy.headline,
    unsubscribeUrl: data.unsubscribeUrl,
    preferencesUrl: data.preferencesUrl,
    bodyHtml: `
      ${leagueBadge(data.league, data.rank)}
      ${paragraph(`Hey ${safeName(data.firstName)}. ${copy.line}`)}
      ${ctaButton('See my league', data.leaderboardUrl)}
    `,
  });
}
