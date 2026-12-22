import { BaseEmailData, RenderedEmail } from '../../types';
import {
  benefitList,
  clip,
  ctaButton,
  escapeHtml,
  iconList,
  note,
  paragraph,
  pathList,
  renderEmail,
  smallMuted,
  streakRow,
  strong,
  type EmailScene,
} from '../shared';

/**
 * Tey's free-trial campaign (founder, 2026-12-10): learners sign up, reach
 * the paywall and leave. Six emails over seven days from sign-up (plus a
 * one-off run for the learners already here), stopping the moment the trial
 * or any Pro starts.
 *
 * Founder notes: Teyro's own look (templates/shared.ts), Tey's playful,
 * sarcastic personality, and it must read as a personal note FROM
 * Tey: first person, their name, his sign-off, a P.S. Only the card free
 * trial is offered ("dont offer mobile ... just the stripe free trial").
 *
 * Two groups:
 *  - 'stuck': new accounts that can't get into the app without the trial.
 *    Button → /continue → their own onboarding, at the free-trial screen.
 *  - 'free':  older accounts that joined before the trial gate. Button → /pro.
 *
 * Every fact is true today: 7-day trial, $0 today, the reminder email 2 days
 * before it ends (pro-billing 'trial-reminder'), cancel in Settings, the exit
 * offer (once ever). The sarcasm is about Tey's feelings, never a fake stat.
 */

export const TRIAL_CAMPAIGN_STEPS = [1, 2, 3, 4, 5, 6] as const;
export type TrialCampaignStep = (typeof TRIAL_CAMPAIGN_STEPS)[number];
export type TrialCampaignGroup = 'stuck' | 'free';

export interface TrialCampaignData extends BaseEmailData {
  step: TrialCampaignStep;
  group: TrialCampaignGroup;
  courseName?: string;
  /** The course's chapter titles, in order (a few are shown). */
  chapters: string[];
  /** Lesson 1's title (stuck) or their next lesson's title (free). */
  nextLessonTitle?: string;
  /** Onboarding outcome, as a person would say it ("land a job in tech"). */
  goalPhrase?: string;
  streakDays: number;
  /** Today hasn't counted yet and the streak is still alive: it ends tonight. */
  streakEndsTonight: boolean;
  lessonsDone: number;
  /** What Pro gives (pro-billing PRO_BENEFITS), never written here. */
  benefits: string[];
  trialDays: number;
  /** Step 6 only: the once-ever exit offer, created at send time. */
  offer?: { percentOff: number; endsAt: string };
  ctaUrl: string;
}

export function renderTrialCampaignEmail(d: TrialCampaignData): RenderedEmail {
  const name = safe(d.firstName, 40) || 'there';
  const course = d.courseName ? safe(d.courseName, 80) : null;
  const courseB = course ? strong(course) : 'your course';
  const goal = d.goalPhrase ? escapeHtml(d.goalPhrase) : null;
  const lesson = d.nextLessonTitle ? strong(safe(d.nextLessonTitle, 90)) : 'lesson 1';
  const streak = d.streakDays > 0;
  const stuck = d.group === 'stuck';
  const days = d.trialDays;
  const go = (label: string) => ctaButton(label, d.ctaUrl);
  const hi = paragraph(strong(`Hey ${name},`));
  const planRows = benefitList(d.benefits);
  const plainName = clip((d.firstName ?? '').trim() || 'there', 40);
  const plainCourse = d.courseName ? clip(d.courseName, 60) : 'Your course';

  let subject = '';
  let preheader = '';
  let headline = '';
  let scene: EmailScene = 'resume';
  let ps = '';
  let body = '';

  switch (d.step) {
    // ── 1 · an hour in: you were right there ───────────────────────────────
    case 1:
      if (stuck) {
        subject = streak ? `You lit a streak and walked off, ${plainName}` : `${plainCourse} is set up. You're not. Yet.`;
        preheader = `One step left, and it's $0 today. I checked twice.`;
        scene = 'resume';
        headline = streak ? 'You lit your streak and then just… left?' : 'You were SO close. Then poof.';
        ps = goal ? `You told me you want to ${goal}. Sitting on a sign-up screen isn't on that road. I looked.` : `I'll be here. Waiting. Very normal.`;
        body = `
          ${hi}
          ${paragraph(`It's me, Tey. An hour ago you played the start of ${lesson}${course ? ` in ${courseB}` : ''}${streak ? ' and lit your first streak' : ''}. Then the free trial screen showed up and you vanished. Rude. But fixable.`)}
          ${streak ? streakRow(d.streakDays, d.streakEndsTonight ? 'open' : 'done') : ''}
          ${paragraph(`Your course is set up, your place is saved, and there's exactly one step left: start your ${days}-day free trial. It's ${strong('$0 today')}, and it opens the rest of the course.`)}
          ${go('Start my free trial')}
          ${smallMuted('Takes about a minute. I timed it.')}
        `;
      } else {
        subject = `${plainName}, your free trial is still in the box`;
        preheader = `${days} days of everything, $0 today. Still unopened. I'm not judging. Much.`;
        scene = 'resume';
        headline = 'Your free trial is still in the box. Unopened.';
        ps = `Free trials don't get better with age. Unlike me.`;
        body = `
          ${hi}
          ${paragraph(`It's Tey. ${d.lessonsDone > 0 ? `You've finished ${d.lessonsDone} ${d.lessonsDone === 1 ? 'lesson' : 'lessons'}${course ? ` of ${courseB}` : ''}, which I respect. ` : ''}But you've had a free ${days}-day trial sitting here the whole time. It's $0 today. Here's what's inside:`)}
          ${streak ? streakRow(d.streakDays, d.streakEndsTonight ? 'open' : 'done') : ''}
          ${planRows}
          ${go('Start my free trial')}
        `;
      }
      break;

    // ── 2 · day 1, evening: the streak ─────────────────────────────────────
    case 2:
      if (d.streakEndsTonight) {
        subject = 'Your streak goes out at midnight';
        preheader = `${d.streakDays} ${d.streakDays === 1 ? 'day' : 'days'} so far. I'd rather not watch it go out.`;
        scene = 'streak';
        headline = "Your flame is flickering. I'm not panicking. You should, a little.";
        ps = 'No pressure. Just a small flame. Depending on you. Entirely.';
        body = `
          ${hi}
          ${streakRow(d.streakDays)}
          ${paragraph(`Today hasn't counted yet. If midnight comes before a lesson does, your streak goes back to zero, and I have to sit here and watch it happen.`)}
          ${paragraph(
            stuck
              ? `To keep it: start your free trial and play one lesson of ${courseB}. A few minutes. $0 today.`
              : `One lesson of ${courseB} keeps it alive. Start your free trial and take as many as you like.`,
          )}
          ${go(stuck ? 'Save my streak' : 'Start my free trial')}
        `;
      } else {
        subject = `Day 2. This is where people usually ghost me, ${plainName}`;
        preheader = `Prove me wrong. It takes a few minutes.`;
        scene = 'back';
        headline = "Day 2. This is usually where people ghost me.";
        ps = `I'm keeping score. Quietly. In a spreadsheet. With your name on it.`;
        body = `
          ${hi}
          ${paragraph(`Starting is the easy part. Anyone can start. Coming back on day 2 is what actually builds the habit, and it only takes one short lesson of ${courseB}.`)}
          ${paragraph(`Start your ${days}-day free trial and play today's lesson. $0 today.`)}
          ${go('Prove Tey wrong')}
        `;
      }
      break;

    // ── 3 · day 2: where the course takes you ──────────────────────────────
    case 3: {
      const shown = d.chapters.slice(0, 5).map((c) => safe(c, 70));
      const more = d.chapters.length > shown.length ? d.chapters.length - shown.length : 0;
      subject = goal ? `The road to ${d.goalPhrase}, chapter by chapter` : `Here's where ${plainCourse} takes you`;
      preheader = `I drew you a map. Don't make it weird.`;
      scene = 'lesson';
      headline = goal ? `You want to ${goal}. I drew you a map.` : 'I drew you a map. Don’t make it weird.';
      ps = 'Chapter 1 is the hardest one to start. After that it gets weirdly addictive. Sorry in advance.';
      body = `
        ${hi}
        ${paragraph(`Here's ${courseB}, chapter by chapter. ${stuck ? "You've already seen the start." : 'This is the whole road.'}`)}
        ${pathList(
          shown.map((c, i) => `Chapter ${i + 1}: ${c}`),
          more > 0 ? `And ${more} more ${more === 1 ? 'chapter' : 'chapters'} after that.` : undefined,
        )}
        ${paragraph(`Every lesson is a few minutes: learn it, use it straight away, keep your streak going. Even on a busy day. Especially on a busy day.`)}
        ${go(stuck ? 'Continue my course' : 'Start my free trial')}
        ${smallMuted(`Starts with ${days} days free. $0 today.`)}
      `;
      break;
    }

    // ── 4 · day 3: how the trial works ─────────────────────────────────────
    case 4:
      subject = `How the free trial works (it's $0 today)`;
      preheader = `${days} days free, a reminder before it ends, cancel any time. That's it. That's the catch.`;
      scene = 'back';
      headline = 'Let me guess. You’re looking for the catch.';
      ps = `If there were a catch I'd tell you. I'm a robot. Lying is a lot of extra code.`;
      body = `
        ${hi}
        ${paragraph(`I looked for one too. Here's the whole thing, start to finish:`)}
        ${iconList([
          { icon: 'gift', title: 'Today', text: `You pay <strong>$0</strong>. ${course ? `${courseB} and every other course` : 'Every course'} opens.` },
          { icon: 'play', title: `${days} days`, text: 'Learn as much as you want. No limits, no hearts running out.' },
          { icon: 'bell', title: 'Reminder', text: `<strong>2 days before</strong> it ends, I email you. No surprises.` },
          { icon: 'check', title: 'Not for you?', text: 'Cancel in Settings before it ends and you pay nothing.' },
        ])}
        ${paragraph(`${course ? `${courseB} is still set up for you.` : 'Your course is still set up for you.'} The trial is the way in.`)}
        ${go('Start my free trial')}
      `;
      break;

    // ── 5 · day 5: the game around the learning ────────────────────────────
    case 5:
      subject = 'What a week on Teyro looks like';
      preheader = `Streaks, leagues and friends. You'd be amazed what people do to keep a streak.`;
      scene = 'week';
      headline = 'Learning, but make it a game. A slightly competitive one.';
      ps = `Your future league rivals are learning right now. Just thought you should know.`;
      body = `
        ${hi}
        ${paragraph(`Here's what a normal week on Teyro looks like:`)}
        ${iconList([
          { icon: 'flame', title: 'Streak', text: 'A flame that grows every day you learn. You will become protective of it.' },
          { icon: 'trophy', title: 'League', text: 'A weekly league where you climb against learners at your level.' },
          { icon: 'friends', title: 'Friends', text: 'Friends and study buddies who cheer you on. I cheer too. Loudly.' },
          { icon: 'cal', title: 'Minutes', text: `A few minutes a day of ${courseB}. It fits in a busy week.` },
        ])}
        ${go('Start my free trial')}
        ${smallMuted(`${days} days free. Cancel before it ends and you pay nothing.`)}
      `;
      break;

    // ── 6 · day 7: the last one, with the exit offer ───────────────────────
    case 6:
      subject = d.offer ? 'Last one from me, and a gift' : 'Last one from me. Promise.';
      preheader = d.offer
        ? `${d.offer.percentOff}% off your first year, until ${d.offer.endsAt}. Then I go quiet.`
        : `Your ${days}-day free trial is still here. Then I go quiet.`;
      scene = 'gift';
      headline = 'This is my last email about it. I’ll be fine. Probably.';
      ps = stuck ? `I'll stop emailing about this now. I won't stop believing in you. That's free.` : `I'll just be here. Learning. Alone. It's fine.`;
      body = `
        ${hi}
        ${paragraph(`${course ? courseB : 'Your course'} is still set up for you, and your ${days}-day free trial is still yours. I've said my piece.`)}
        ${
          d.offer
            ? note(
                'amber',
                `${d.offer.percentOff}% off your first year`,
                `On the yearly plan. Yours until ${strong(escapeHtml(d.offer.endsAt))}, and it only happens once. I asked nicely.`,
              )
            : ''
        }
        ${planRows}
        ${go(d.offer ? 'Claim my gift' : 'Start my free trial')}
        ${smallMuted(stuck ? `Still starts with ${days} days free. $0 today.` : 'Not for you? Fine. Your progress stays saved either way.')}
      `;
      break;
  }

  return renderEmail({
    subject,
    preheader,
    scene,
    headline,
    bodyHtml: body,
    ps,
    reason: "You're getting this because you signed up to Teyro. I stop the moment you start your free trial.",
    unsubscribeUrl: d.unsubscribeUrl,
    preferencesUrl: d.preferencesUrl,
  });
}

const safe = (s: string | null | undefined, max: number) => escapeHtml(clip((s ?? '').trim(), max));
