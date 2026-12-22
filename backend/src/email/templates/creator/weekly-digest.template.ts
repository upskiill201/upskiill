import { BaseEmailData, RenderedEmail } from '../../types';
import {
  clip,
  ctaButton,
  escapeHtml,
  iconList,
  note,
  renderEmail,
  safeName,
  smallMuted,
  statTiles,
  strong,
  type EmailIcon,
} from '../shared';

export interface CreatorWeeklyDigestData extends BaseEmailData {
  weekLabel: string;
  sales: number;
  revenueUsd: number;
  newLearners: number;
  lessonsCompleted: number;
  courseFinishes: number;
  /** Learner questions in their communities still waiting for an answer. */
  unansweredQuestions: number;
  /** Best course of the week by new learners, when there was one. */
  topCourse?: { title: string; newLearners: number };
  studioUrl: string;
  communityUrl: string;
}

/**
 * The creator's Monday note from Tey: last week in four numbers, the one
 * thing worth doing today (answer the waiting questions), and a nudge to
 * keep the course alive. Numbers are the week's real ledger totals.
 */
export function renderCreatorWeeklyDigestEmail(
  data: CreatorWeeklyDigestData,
): RenderedEmail {
  const name = safeName(data.firstName);
  const good = data.sales > 0 || data.newLearners > 0 || data.courseFinishes > 0;
  const highlights: { icon: EmailIcon; text: string }[] = [];
  if (data.topCourse && data.topCourse.newLearners > 0) {
    highlights.push({
      icon: 'friends',
      text: `${strong(escapeHtml(clip(data.topCourse.title)))} brought in ${data.topCourse.newLearners} new ${data.topCourse.newLearners === 1 ? 'learner' : 'learners'}.`,
    });
  }
  if (data.courseFinishes > 0) {
    highlights.push({
      icon: 'trophy',
      text: `${data.courseFinishes} ${data.courseFinishes === 1 ? 'learner' : 'learners'} finished a course of yours. That’s the whole point.`,
    });
  }

  const waiting = data.unansweredQuestions;
  return renderEmail({
    subject: good
      ? `Your week: ${data.newLearners} new ${data.newLearners === 1 ? 'learner' : 'learners'}, ${data.sales} ${data.sales === 1 ? 'sale' : 'sales'}`
      : 'Your studio this week',
    preheader:
      waiting > 0
        ? `${waiting} learner ${waiting === 1 ? 'question is' : 'questions are'} waiting for you`
        : 'Last week in your studio, in four numbers',
    scene: 'studio',
    headline: good ? `Good week, ${name}` : `Here’s your week, ${name}`,
    unsubscribeUrl: data.unsubscribeUrl,
    preferencesUrl: data.preferencesUrl,
    bodyHtml: `
      ${smallMuted(escapeHtml(data.weekLabel))}
      ${statTiles([
        { icon: 'card', value: `$${data.revenueUsd.toFixed(2)}`, label: 'earned' },
        { icon: 'gift', value: String(data.sales), label: data.sales === 1 ? 'sale' : 'sales' },
        { icon: 'friends', value: String(data.newLearners), label: data.newLearners === 1 ? 'new learner' : 'new learners' },
        { icon: 'book', value: String(data.lessonsCompleted), label: 'lessons done' },
      ])}
      ${iconList(highlights)}
      ${
        waiting > 0
          ? `${note('blue', `${waiting} ${waiting === 1 ? 'question is' : 'questions are'} waiting for you`, 'A quick answer from you is what keeps a stuck learner going.')}
      ${ctaButton('Answer questions', data.communityUrl)}`
          : ctaButton('Open your studio', data.studioUrl)
      }
    `,
  });
}
