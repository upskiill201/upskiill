import { emailConfig } from '../../email.config';
import { BaseEmailData, RenderedEmail } from '../../types';
import { clip, escapeHtml } from '../shared';

/**
 * Tey's free-trial campaign (founder, 2026-12-10): learners sign up, reach
 * the paywall and leave. Six emails over seven days from sign-up (plus a
 * one-off run for the learners already here), stopping the moment the trial
 * or any Pro starts.
 *
 * Founder notes: Teyro's own look and fonts (Baloo 2 headlines, Plus Jakarta
 * Sans, the chunky blue button with its pressed edge, flat cards), Tey's
 * playful, sarcastic personality, and it must read as a personal note FROM
 * Tey: first person, their name, his sign-off, a P.S. Only the card free
 * trial is offered ("dont offer mobile ... just the stripe free trial").
 *
 * Two groups:
 *  - 'stuck': new accounts that can't get into the app without the trial.
 *    Button → /continue → their own onboarding, at the free-trial screen.
 *  - 'free':  older accounts in the app on the free plan. Button → /pro.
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

// ── Teyro's look, email-safe (tables, inline styles, web fonts with fallbacks) ──

const C = {
  page: '#F5F7FB',
  card: '#FFFFFF',
  border: '#E2E8F0',
  ink: '#1F2A44',
  body: '#475569',
  muted: '#94A3B8',
  brand: '#0172FD',
  brandDeep: '#0050B3',
  tint: '#E8F2FF',
  flame: '#FF9600',
  flameTint: '#FFF4E5',
  green: '#22C55E',
  greenTint: '#EAFBF0',
};
const HEAD = `'Baloo 2','Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif`;
const BODY = `'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif`;
type Pose = 'waving' | 'flame' | 'thinking' | 'cheering' | 'pointing' | 'badge';
const img = (file: string) => `${emailConfig.appUrl}/email/tey/${file}`;

/** Tey on his blue panel, saying the line in a speech bubble. */
function teyBubble(pose: Pose, line: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.tint};border-radius:20px;margin:0 0 24px;">
  <tr>
    <td width="112" valign="bottom" style="padding:16px 0 0 12px;"><img src="${img(`${pose}.png`)}" width="100" alt="Tey" style="display:block;width:100px;height:auto;border:0;" /></td>
    <td valign="middle" style="padding:16px 16px 16px 8px;">
      <div style="background:${C.card};border:2px solid ${C.border};border-radius:18px;padding:14px 16px;font-family:${HEAD};font-size:20px;line-height:1.25;font-weight:800;color:${C.ink};">${line}</div>
    </td>
  </tr>
</table>`;
}

const hi = (name: string) =>
  `<p style="font-family:${BODY};font-size:17px;line-height:1.6;color:${C.ink};font-weight:700;margin:0 0 12px;">Hey ${name},</p>`;
const p = (html: string) =>
  `<p style="font-family:${BODY};font-size:16px;line-height:1.65;color:${C.body};margin:0 0 16px;">${html}</p>`;
const small = (html: string) =>
  `<p style="font-family:${BODY};font-size:13px;line-height:1.5;color:${C.muted};margin:0 0 8px;text-align:center;">${html}</p>`;

/** Teyro's button: brand blue, uppercase, the pressed bottom edge. */
function button(label: string, url: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 12px;"><tr><td align="center">
  <a href="${url}" style="display:block;max-width:360px;margin:0 auto;background:${C.brand};border-bottom:5px solid ${C.brandDeep};border-radius:16px;padding:16px 24px;font-family:${BODY};font-size:16px;font-weight:800;letter-spacing:0.07em;text-transform:uppercase;color:#FFFFFF;text-decoration:none;text-align:center;">${escapeHtml(label)}</a>
</td></tr></table>`;
}

/** A flat pill: the streak count with the app's flame. */
function streakPill(days: number): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;"><tr>
  <td style="background:${C.flameTint};border:2px solid ${C.flame};border-radius:999px;padding:6px 14px 6px 8px;">
    <img src="${img('flame-icon.png')}" width="22" height="22" alt="" style="vertical-align:middle;border:0;" />
    <span style="font-family:${HEAD};font-size:17px;font-weight:800;color:${C.flame};vertical-align:middle;">&nbsp;${days}-day streak</span>
  </td></tr></table>`;
}

/** Rows in a flat card, each with a coloured tag (the trial timeline, Pro, the week). */
function rows(items: { tag: string; text: string; tone?: 'brand' | 'green' | 'flame' }[]): string {
  const tone = (t?: string) =>
    t === 'green' ? [C.greenTint, '#15803D'] : t === 'flame' ? [C.flameTint, '#B45309'] : [C.tint, C.brandDeep];
  const trs = items
    .map((i) => {
      const [bg, fg] = tone(i.tone);
      return `<tr>
      <td valign="top" width="96" style="padding:10px 0 10px 14px;"><span style="display:inline-block;background:${bg};color:${fg};border-radius:999px;padding:4px 10px;font-family:${BODY};font-size:12px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;white-space:nowrap;">${i.tag}</span></td>
      <td valign="top" style="padding:10px 14px 10px 8px;font-family:${BODY};font-size:15px;line-height:1.5;color:${C.ink};">${i.text}</td>
    </tr>`;
    })
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid ${C.border};border-radius:16px;margin:0 0 20px;">${trs}</table>`;
}

/** The course as a path of numbered stops (like the app's lesson map). */
function chapterPath(chapters: string[], more: number): string {
  const trs = chapters
    .map(
      (c, i) => `<tr>
      <td width="44" valign="middle" style="padding:6px 0 6px 14px;"><div style="width:30px;height:30px;line-height:30px;border-radius:999px;background:${i === 0 ? C.brand : C.tint};color:${i === 0 ? '#FFFFFF' : C.brandDeep};font-family:${HEAD};font-size:15px;font-weight:800;text-align:center;">${i + 1}</div></td>
      <td valign="middle" style="padding:6px 14px 6px 6px;font-family:${BODY};font-size:15px;font-weight:700;color:${C.ink};">Chapter ${i + 1}: ${c}</td>
    </tr>`,
    )
    .join('');
  const tail = more > 0
    ? `<tr><td colspan="2" style="padding:4px 14px 10px 58px;font-family:${BODY};font-size:13px;color:${C.muted};">And ${more} more ${more === 1 ? 'chapter' : 'chapters'} after that.</td></tr>`
    : '';
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid ${C.border};border-radius:16px;margin:0 0 20px;padding:6px 0;">${trs}${tail}</table>`;
}

/** Tey signs his own notes. */
function signOff(ps?: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0 0;"><tr>
  <td valign="middle" width="52"><img src="${img('tile.png')}" width="44" height="44" alt="" style="display:block;border-radius:12px;border:0;" /></td>
  <td valign="middle" style="font-family:${BODY};">
    <div style="font-family:${HEAD};font-size:18px;font-weight:800;color:${C.ink};line-height:1.1;">Tey</div>
    <div style="font-size:13px;color:${C.muted};">Your learning buddy at Teyro</div>
  </td></tr></table>
  ${ps ? `<p style="font-family:${BODY};font-size:14px;line-height:1.6;color:${C.body};margin:20px 0 0;padding-top:16px;border-top:2px solid ${C.page};"><strong style="color:${C.ink};">P.S.</strong> ${ps}</p>` : ''}`;
}

function layout(opts: { preheader: string; body: string; unsubscribeUrl?: string; preferencesUrl?: string }): string {
  const links = [
    opts.preferencesUrl ? `<a href="${opts.preferencesUrl}" style="color:${C.muted};text-decoration:underline;">Email settings</a>` : '',
    opts.unsubscribeUrl ? `<a href="${opts.unsubscribeUrl}" style="color:${C.muted};text-decoration:underline;">Unsubscribe</a>` : '',
  ].filter(Boolean);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Plus+Jakarta+Sans:wght@400;700;800&display=swap" rel="stylesheet" />
<style>@media (max-width:480px){.tc-card{padding:24px 18px !important;border-radius:20px !important;}}</style>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(opts.preheader)}&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};"><tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
    <tr><td align="center" style="padding:0 0 18px;"><img src="${img('tile.png')}" width="48" height="48" alt="Teyro" style="display:block;border-radius:14px;border:0;" /></td></tr>
    <tr><td class="tc-card" style="background:${C.card};border:2px solid ${C.border};border-radius:24px;padding:28px 26px;">${opts.body}</td></tr>
    <tr><td align="center" style="padding:20px 8px 0;font-family:${BODY};font-size:12px;line-height:1.6;color:${C.muted};">
      You're getting this because you signed up to Teyro. I stop the moment you start your free trial.<br />
      ${links.join(' &nbsp;·&nbsp; ')}${links.length ? ' (I&rsquo;ll pretend I&rsquo;m fine.)' : ''}
    </td></tr>
  </table>
</td></tr></table>
</body>
</html>`;
}

export function renderTrialCampaignEmail(d: TrialCampaignData): RenderedEmail {
  const name = safe(d.firstName, 40) || 'there';
  const course = d.courseName ? safe(d.courseName, 80) : null;
  const courseB = course ? `<strong style="color:${C.ink};">${course}</strong>` : 'your course';
  const goal = d.goalPhrase ? escapeHtml(d.goalPhrase) : null;
  const lesson = d.nextLessonTitle ? `<strong style="color:${C.ink};">${safe(d.nextLessonTitle, 90)}</strong>` : 'lesson 1';
  const streak = d.streakDays > 0;
  const stuck = d.group === 'stuck';
  const days = d.trialDays;
  const go = (label: string) => button(label, d.ctaUrl);
  const proRows = rows(d.benefits.map((b) => ({ tag: 'Pro', text: escapeHtml(b) })));
  const plainName = clip((d.firstName ?? '').trim() || 'there', 40);
  const plainCourse = d.courseName ? clip(d.courseName, 60) : 'Your course';

  let subject = '';
  let preheader = '';
  let body = '';

  switch (d.step) {
    // ── 1 · an hour in: you were right there ───────────────────────────────
    case 1:
      if (stuck) {
        subject = streak ? `You lit a streak and walked off, ${plainName}` : `${plainCourse} is set up. You're not. Yet.`;
        preheader = `One step left, and it's $0 today. I checked twice.`;
        body = `
          ${teyBubble('waving', streak ? 'You lit your streak and then just… left?' : 'You were SO close. Then poof.')}
          ${hi(name)}
          ${p(`It's me, Tey. An hour ago you played the start of ${lesson}${course ? ` in ${courseB}` : ''}${streak ? ' and lit your first streak' : ''}. Then the free trial screen showed up and you vanished. Rude. But fixable.`)}
          ${streak ? streakPill(d.streakDays) : ''}
          ${p(`Your course is set up, your place is saved, and there's exactly one step left: start your ${days}-day free trial. It's <strong style="color:${C.ink};">$0 today</strong>, and it opens the rest of the course.`)}
          ${go('Start my free trial')}
          ${small('Takes about a minute. I timed it.')}
          ${signOff(goal ? `You told me you want to ${goal}. Sitting on a sign-up screen isn't on that road. I looked.` : `I'll be here. Waiting. Very normal.`)}
        `;
      } else {
        subject = `${plainName}, your free trial is still in the box`;
        preheader = `${days} days of Pro, $0 today. Still unopened. I'm not judging. Much.`;
        body = `
          ${teyBubble('waving', 'Your free trial is still in the box. Unopened.')}
          ${hi(name)}
          ${p(`It's Tey. ${d.lessonsDone > 0 ? `You've finished ${d.lessonsDone} ${d.lessonsDone === 1 ? 'lesson' : 'lessons'}${course ? ` of ${courseB}` : ''}, which I respect. ` : ''}But you've never tried Teyro Pro, and you've had a free ${days}-day trial sitting here the whole time. It's $0 today. Here's what's inside:`)}
          ${streak ? streakPill(d.streakDays) : ''}
          ${proRows}
          ${go('Start my free trial')}
          ${signOff(`Free trials don't get better with age. Unlike me.`)}
        `;
      }
      break;

    // ── 2 · day 1, evening: the streak ─────────────────────────────────────
    case 2:
      if (d.streakEndsTonight) {
        subject = 'Your streak goes out at midnight';
        preheader = `${d.streakDays} ${d.streakDays === 1 ? 'day' : 'days'} so far. I'd rather not watch it go out.`;
        body = `
          ${teyBubble('flame', "Your flame is flickering. I'm not panicking. You should, a little.")}
          ${hi(name)}
          ${streakPill(d.streakDays)}
          ${p(`Today hasn't counted yet. If midnight comes before a lesson does, your streak goes back to zero, and I have to sit here and watch it happen.`)}
          ${p(
            stuck
              ? `To keep it: start your free trial and play one lesson of ${courseB}. A few minutes. $0 today.`
              : `One lesson of ${courseB} keeps it alive. Start your free trial and take as many as you like.`,
          )}
          ${go(stuck ? 'Save my streak' : 'Start my free trial')}
          ${signOff('No pressure. Just a small flame. Depending on you. Entirely.')}
        `;
      } else {
        subject = `Day 2. This is where people usually ghost me, ${plainName}`;
        preheader = `Prove me wrong. It takes a few minutes.`;
        body = `
          ${teyBubble('thinking', "Day 2. This is usually where people ghost me.")}
          ${hi(name)}
          ${p(`Starting is the easy part. Anyone can start. Coming back on day 2 is what actually builds the habit, and it only takes one short lesson of ${courseB}.`)}
          ${p(`Start your ${days}-day free trial and play today's lesson. $0 today.`)}
          ${go('Prove Tey wrong')}
          ${signOff(`I'm keeping score. Quietly. In a spreadsheet. With your name on it.`)}
        `;
      }
      break;

    // ── 3 · day 2: where the course takes you ──────────────────────────────
    case 3: {
      const shown = d.chapters.slice(0, 5).map((c) => safe(c, 70));
      const more = d.chapters.length > shown.length ? d.chapters.length - shown.length : 0;
      subject = goal ? `The road to ${d.goalPhrase}, chapter by chapter` : `Here's where ${plainCourse} takes you`;
      preheader = `I drew you a map. Don't make it weird.`;
      body = `
        ${teyBubble('pointing', goal ? `You want to ${goal}. I drew you a map.` : 'I drew you a map. Don’t make it weird.')}
        ${hi(name)}
        ${p(`Here's ${courseB}, chapter by chapter. ${stuck ? "You've already seen the start." : 'This is the whole road.'}`)}
        ${shown.length > 0 ? chapterPath(shown, more) : ''}
        ${p(`Every lesson is a few minutes: learn it, use it straight away, keep your streak going. Even on a busy day. Especially on a busy day.`)}
        ${go(stuck ? 'Continue my course' : 'Start my free trial')}
        ${small(`Starts with ${days} days free. $0 today.`)}
        ${signOff('Chapter 1 is the hardest one to start. After that it gets weirdly addictive. Sorry in advance.')}
      `;
      break;
    }

    // ── 4 · day 3: how the trial works ─────────────────────────────────────
    case 4:
      subject = `How the free trial works (it's $0 today)`;
      preheader = `${days} days free, a reminder before it ends, cancel any time. That's it. That's the catch.`;
      body = `
        ${teyBubble('thinking', 'Let me guess. You’re looking for the catch.')}
        ${hi(name)}
        ${p(`I looked for one too. Here's the whole thing, start to finish:`)}
        ${rows([
          { tag: 'Today', text: `You pay <strong>$0</strong>. ${course ? `${courseB} and every other course` : 'Every course'} opens.`, tone: 'green' },
          { tag: `${days} days`, text: 'Learn as much as you want. No limits, no hearts running out.' },
          { tag: 'Reminder', text: `<strong>2 days before</strong> it ends, I email you. No surprises.`, tone: 'flame' },
          { tag: 'Not for you?', text: 'Cancel in Settings before it ends and you pay nothing.' },
        ])}
        ${p(`${course ? `${courseB} is still set up for you.` : 'Your course is still set up for you.'} The trial is the way in.`)}
        ${go('Start my free trial')}
        ${signOff(`If there were a catch I'd tell you. I'm a robot. Lying is a lot of extra code.`)}
      `;
      break;

    // ── 5 · day 5: the game around the learning ────────────────────────────
    case 5:
      subject = 'What a week on Teyro looks like';
      preheader = `Streaks, leagues and friends. You'd be amazed what people do to keep a streak.`;
      body = `
        ${teyBubble('cheering', 'Learning, but make it a game. A slightly competitive one.')}
        ${hi(name)}
        ${p(`Here's what a normal week on Teyro looks like:`)}
        ${rows([
          { tag: 'Streak', text: 'A flame that grows every day you learn. You will become protective of it.', tone: 'flame' },
          { tag: 'League', text: 'A weekly league where you climb against learners at your level.', tone: 'green' },
          { tag: 'Friends', text: 'Friends and study buddies who cheer you on. I cheer too. Loudly.' },
          { tag: 'Minutes', text: `A few minutes a day of ${courseB}. It fits in a busy week.` },
        ])}
        ${go('Start my free trial')}
        ${small(`${days} days free. Cancel before it ends and you pay nothing.`)}
        ${signOff(`Your future league rivals are learning right now. Just thought you should know.`)}
      `;
      break;

    // ── 6 · day 7: the last one, with the exit offer ───────────────────────
    case 6:
      subject = d.offer ? 'Last one from me, and a gift' : 'Last one from me. Promise.';
      preheader = d.offer
        ? `${d.offer.percentOff}% off your first year, until ${d.offer.endsAt}. Then I go quiet.`
        : `Your ${days}-day free trial is still here. Then I go quiet.`;
      body = `
        ${teyBubble('badge', 'This is my last email about it. I’ll be fine. Probably.')}
        ${hi(name)}
        ${p(`${course ? courseB : 'Your course'} is still set up for you, and your ${days}-day free trial is still yours. I've said my piece.`)}
        ${
          d.offer
            ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.flameTint};border:2px solid ${C.flame};border-radius:16px;margin:0 0 20px;"><tr><td style="padding:16px 18px;">
                <div style="font-family:${HEAD};font-size:22px;font-weight:800;color:${C.ink};line-height:1.2;">${d.offer.percentOff}% off your first year</div>
                <div style="font-family:${BODY};font-size:14px;line-height:1.55;color:${C.body};margin-top:4px;">On the yearly plan of Teyro Pro. Yours until <strong style="color:${C.ink};">${escapeHtml(d.offer.endsAt)}</strong>, and it only happens once. I asked nicely.</div>
              </td></tr></table>`
            : ''
        }
        ${proRows}
        ${go(d.offer ? 'Claim my gift' : 'Start my free trial')}
        ${small(stuck ? `Still starts with ${days} days free. $0 today.` : 'Not for you? Fine. Chapter 1 of your course stays free, two lessons a day.')}
        ${signOff(stuck ? `I'll stop emailing about this now. I won't stop believing in you. That's free.` : `I'll just be here. Learning. Alone. It's fine.`)}
      `;
      break;
  }

  return {
    subject,
    html: layout({ preheader, body, unsubscribeUrl: d.unsubscribeUrl, preferencesUrl: d.preferencesUrl }),
  };
}

const safe = (s: string | null | undefined, max: number) => escapeHtml(clip((s ?? '').trim(), max));
