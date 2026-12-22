import { emailConfig } from '../email.config';
import { RenderedEmail } from '../types';

/** Every piece of user/product-generated text (names, course titles...) must
 *  pass through this before landing in an HTML template — see spec §39/40:
 *  a course title must never be able to inject markup. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Truncates long user-supplied strings (course/creator names) so a template
 *  never breaks layout — spec §39 "long course names". */
export function clip(value: string, max = 80): string {
  const trimmed = value.trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
}

export function safeName(firstName: string | null | undefined): string {
  const trimmed = (firstName || '').trim();
  return trimmed ? escapeHtml(clip(trimmed, 40)) : 'there';
}

/**
 * Teyro's email look (founder, 2026-12-22: "they need to reflect the UI and UX
 * of Teyro"). Every email is one screen of the app: a flat colour scene with
 * the yellow Tey (drawn from the app's own rig, mobile/.../mascot), his line as a big headline on the same colour, then a clean white card
 * with the app's own pieces (lesson card, streak row, stat tiles, receipt) and
 * one chunky button.
 *
 * Email-safe on purpose: tables, inline styles, PNG art from
 * frontend/public/email (mail apps don't draw SVG), web fonts with fallbacks.
 * With pictures off, the headline still sits on its colour and reads fine.
 * The classes only exist for phones and dark mode (see STYLE).
 */
const C = {
  page: '#F1F6FF',
  card: '#FFFFFF',
  line: '#E2E8F0',
  soft: '#F5F8FD',
  ink: '#071233',
  body: '#47567A',
  muted: '#64748B',
  brand: '#0172FD',
  brandDeep: '#0050B3',
  tint: '#E8F2FF',
  flame: '#B45309',
  flameTint: '#FFF4E5',
  green: '#2E7D00',
  greenTint: '#EAFBE0',
};
export const HEAD = `'Baloo 2','Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif`;
export const BODY = `'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif`;

/** The scene pictures (frontend/public/email/scene) and the colour each one sits on. */
export const SCENES = {
  verify: '#0172FD',
  password: '#0172FD',
  security: '#071233',
  welcome: '#0172FD',
  lesson: '#0172FD',
  resume: '#0172FD',
  streak: '#C93A00',
  week: '#0172FD',
  leagueUp: '#7B3FE4',
  league: '#7B3FE4',
  award: '#7B3FE4',
  chat: '#0172FD',
  phone: '#0172FD',
  missing: '#3E5C8A',
  back: '#0172FD',
  paid: '#2F8F00',
  card: '#D9480F',
  time: '#0172FD',
  paused: '#3E5C8A',
  gift: '#0172FD',
  done: '#0172FD',
  studio: '#071233',
  payout: '#071233',
} as const;
export type EmailScene = keyof typeof SCENES;

export type EmailIcon =
  | 'bell' | 'bolt' | 'book' | 'cal' | 'card' | 'chat' | 'check' | 'day' | 'flame'
  | 'friends' | 'gift' | 'heart' | 'mute' | 'phone' | 'play' | 'shield' | 'trophy';

const asset = (path: string) => `${emailConfig.appUrl}/${path}`;
const icon = (name: EmailIcon, size: number) =>
  `<img src="${asset(`email/icon/${name}.png`)}" width="${size}" height="${size}" alt="" style="display:block;border:0;" />`;

/** Phones, and mail apps that follow the phone's dark mode (Apple Mail). */
const STYLE = `
:root{color-scheme:light dark;supported-color-schemes:light dark;}
a{text-decoration:none;}
@media (max-width:480px){.t-pad{padding:24px 20px 28px !important;}.t-head{padding:4px 20px 26px !important;}.t-h1{font-size:28px !important;}.t-out{padding:0 0 24px !important;}.t-shell{border-radius:0 !important;}}
@media (prefers-color-scheme:dark){.t-page{background:#0B1220 !important;}.t-card{background:#131C2E !important;}.t-ink{color:#F1F5F9 !important;}.t-body{color:#B8C4D9 !important;}.t-muted{color:#8FA0BC !important;}.t-soft{background:#1B2740 !important;}.t-line{border-color:#2A3853 !important;}.t-link{color:#7CB8FF !important;}.t-code{color:#7CB8FF !important;}}
`;

export interface LayoutOptions {
  scene: EmailScene;
  /** Tey's line. Raw HTML — the caller escapes any names in it. */
  headline: string;
  /** Raw HTML — caller is responsible for escaping any interpolated data. */
  bodyHtml: string;
  preheader?: string;
  /** Tey's P.S., raw HTML. */
  ps?: string;
  /** Plain, serious emails (security) leave Tey's signature off. */
  unsigned?: boolean;
  /** Why this person got it, in one line. */
  reason?: string;
  unsubscribeUrl?: string;
  preferencesUrl?: string;
}

/** The one shell every email renders into, so the look only lives here. */
export function renderLayout(o: LayoutOptions): string {
  const colour = SCENES[o.scene];
  const link = (url: string, label: string) =>
    `<a href="${url}" class="t-muted" style="color:${C.muted};text-decoration:underline;">${label}</a>`;
  const links = [
    o.preferencesUrl ? link(o.preferencesUrl, 'Email settings') : '',
    o.unsubscribeUrl ? link(o.unsubscribeUrl, 'Unsubscribe') : '',
  ].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light dark" />
<meta name="supported-color-schemes" content="light dark" />
<title>Teyro</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
<style>${STYLE}</style>
</head>
<body class="t-page" style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%;">
${o.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(o.preheader)}${'&#8204;&nbsp;'.repeat(40)}</div>` : ''}
<table role="presentation" class="t-page" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};"><tr><td align="center" class="t-out" style="padding:28px 12px 32px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="t-shell" style="max-width:560px;border-collapse:separate;border-radius:28px;overflow:hidden;">
    <tr><td bgcolor="${colour}" style="background:${colour};padding:18px 24px 0;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td><img src="${asset('email/look.png')}" width="34" height="34" alt="" style="display:block;border-radius:10px;border:2px solid #FFFFFF;" /></td>
        <td style="padding-left:9px;font-family:${HEAD};font-size:23px;line-height:1;font-weight:800;color:#FFFFFF;">Teyro</td>
      </tr></table>
    </td></tr>
    <tr><td bgcolor="${colour}" style="background:${colour};line-height:0;font-size:0;"><img src="${asset(`email/scene/${o.scene}.png`)}" width="560" alt="" style="display:block;width:100%;height:auto;border:0;" /></td></tr>
    <tr><td align="center" bgcolor="${colour}" class="t-head" style="background:${colour};padding:4px 32px 30px;">
      <h1 class="t-h1" style="margin:0;font-family:${HEAD};font-size:33px;line-height:1.12;font-weight:800;color:#FFFFFF;">${o.headline}</h1>
    </td></tr>
    <tr><td class="t-card t-pad" bgcolor="${C.card}" style="background:${C.card};padding:30px 32px 32px;">
      ${o.bodyHtml}
      ${o.unsigned ? '' : signature(o.ps)}
    </td></tr>
  </table>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;"><tr><td align="center" class="t-muted" style="padding:22px 20px 0;font-family:${BODY};font-size:12px;line-height:1.7;color:${C.muted};">
    ${o.reason ?? (o.unsubscribeUrl ? 'You get this because you learn on Teyro.' : 'This is a message about your Teyro account.')}<br />Teyro, the fun and effective way to learn skills.${links.length ? `<br />${links.join(' &nbsp;&middot;&nbsp; ')}` : ''}
  </td></tr></table>
</td></tr></table>
</body>
</html>`;
}

/** What every template returns: its subject plus the shell around its body. */
export function renderEmail(o: LayoutOptions & { subject: string }): RenderedEmail {
  return { subject: o.subject, html: renderLayout(o) };
}

/** Tey signs his own notes. */
function signature(ps?: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 0;"><tr><td class="t-line" style="border-top:2px solid ${C.line};padding-top:20px;">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td><img src="${asset('email/look.png')}" width="44" height="44" alt="" style="display:block;border-radius:13px;border:0;" /></td>
      <td style="padding-left:12px;"><div class="t-ink" style="font-family:${HEAD};font-size:19px;font-weight:800;line-height:1.15;color:${C.ink};">Tey</div><div class="t-muted" style="font-family:${BODY};font-size:13px;color:${C.muted};">Your learning buddy</div></td>
    </tr></table>
    ${ps ? `<p class="t-body" style="font-family:${BODY};font-size:14px;line-height:1.6;color:${C.body};margin:16px 0 0;"><strong class="t-ink" style="color:${C.ink};">P.S.</strong> ${ps}</p>` : ''}
  </td></tr></table>`;
}

/** The app's button: brand blue, uppercase, a pressed bottom edge. */
export function ctaButton(label: string, url: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 16px;border-collapse:separate;"><tr><td align="center" bgcolor="${C.brand}" style="background:${C.brand};border-radius:16px;border-bottom:5px solid ${C.brandDeep};">
    <a href="${url}" style="display:block;padding:17px 20px 15px;font-family:${BODY};font-size:16px;line-height:1.2;font-weight:800;letter-spacing:0.05em;text-transform:uppercase;color:#FFFFFF;text-decoration:none;">${escapeHtml(label)}</a>
  </td></tr></table>`;
}

export function paragraph(text: string): string {
  return `<p class="t-body" style="font-family:${BODY};font-size:16px;line-height:1.6;color:${C.body};margin:0 0 16px;">${text}</p>`;
}

/** Bold dark text inside a paragraph (names, dates, amounts). Escaped by the caller. */
export function strong(text: string): string {
  return `<strong class="t-ink" style="color:${C.ink};font-weight:700;">${text}</strong>`;
}

export function smallMuted(text: string): string {
  return `<p class="t-muted" style="font-family:${BODY};font-size:13px;line-height:1.55;color:${C.muted};margin:0 0 8px;text-align:center;">${text}</p>`;
}

/** A sign-in code, big enough to read from a lock screen and easy to copy. */
export function codeTile(code: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;border-collapse:separate;"><tr><td align="center" class="t-soft t-line" bgcolor="${C.tint}" style="background:${C.tint};border:2px solid #B9D7FF;border-bottom-width:6px;border-radius:20px;padding:18px 8px 14px;">
    <div class="t-code" style="font-family:${HEAD};font-size:46px;line-height:1.1;font-weight:800;letter-spacing:0.2em;text-indent:0.2em;color:${C.brand};">${escapeHtml(code)}</div>
  </td></tr></table>`;
}

const boxed = (inner: string, padding = '0') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="t-line" style="border:2px solid ${C.line};border-bottom-width:5px;border-radius:20px;border-collapse:separate;margin:4px 0 20px;"><tr><td style="padding:${padding};">${inner}</td></tr></table>`;

/** The lesson, as its card in the app. `progress` draws the bar. */
export function lessonCard(l: { label: string; title: string; sub?: string; progress?: number; icon?: EmailIcon }): string {
  const pct = l.progress === undefined ? undefined : Math.max(3, Math.min(100, Math.round(l.progress)));
  const bar =
    pct === undefined
      ? ''
      : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;border-collapse:separate;"><tr><td class="t-soft" bgcolor="${C.line}" style="background:${C.line};border-radius:999px;line-height:12px;font-size:0;"><div style="width:${pct}%;height:12px;border-radius:999px;background:#58CC02;"></div></td><td width="48" align="right" class="t-ink" style="font-family:${HEAD};font-size:16px;font-weight:800;color:${C.ink};">${pct}%</td></tr></table>`;
  return boxed(
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="56" valign="middle">${icon(l.icon ?? 'play', 48)}</td>
      <td valign="middle" style="padding-left:10px;">
        <div style="font-family:${BODY};font-size:12px;font-weight:800;letter-spacing:0.07em;text-transform:uppercase;color:${C.brand};" class="t-link">${l.label}</div>
        <div class="t-ink" style="font-family:${HEAD};font-size:20px;line-height:1.2;font-weight:800;color:${C.ink};margin-top:2px;">${l.title}</div>
        ${l.sub ? `<div class="t-muted" style="font-family:${BODY};font-size:14px;color:${C.muted};margin-top:3px;">${l.sub}</div>` : ''}
      </td></tr></table>${bar}`,
    '16px 18px',
  );
}

/** The streak row from the app: up to six days kept, then today still open. */
export function streakRow(days: number, today: 'open' | 'done' = 'open'): string {
  const kept = Math.min(6, Math.max(0, days - (today === 'done' ? 1 : 0)));
  const cells = Array.from({ length: 7 }, (_, i) => {
    const last = i === 6;
    const lit = last ? today === 'done' : i >= 6 - kept;
    return `<td width="14%" align="center">${icon(lit ? 'flame' : 'day', 34)}</td>`;
  }).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;margin:4px 0 20px;"><tr><td align="center" class="t-soft" bgcolor="${C.flameTint}" style="background:${C.flameTint};border-radius:20px;padding:16px 12px 14px;">
    <div class="t-ink" style="font-family:${HEAD};font-size:52px;line-height:1;font-weight:800;color:${C.ink};">${days}</div>
    <div class="t-body" style="font-family:${BODY};font-size:14px;font-weight:700;color:${C.flame};margin:0 0 12px;">day streak</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${cells}</tr><tr><td colspan="6"></td><td align="center" class="t-body" style="font-family:${BODY};font-size:11px;font-weight:800;color:${C.flame};padding-top:4px;">TODAY</td></tr></table>
  </td></tr></table>`;
}

/** Stat tiles, two to a row on every screen. Values escaped by the caller. */
export function statTiles(stats: { icon: EmailIcon; value: string; label: string }[]): string {
  const cell = (s?: { icon: EmailIcon; value: string; label: string }) =>
    s
      ? `<td width="50%" valign="top" style="padding:5px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="t-line" style="border:2px solid ${C.line};border-bottom-width:5px;border-radius:18px;border-collapse:separate;"><tr>
          <td width="36" style="padding:14px 0 12px 14px;">${icon(s.icon, 34)}</td>
          <td style="padding:12px 8px 10px 10px;"><div class="t-ink" style="font-family:${HEAD};font-size:23px;line-height:1.1;font-weight:800;color:${C.ink};">${s.value}</div><div class="t-muted" style="font-family:${BODY};font-size:12px;line-height:1.3;font-weight:600;color:${C.muted};">${s.label}</div></td>
        </tr></table></td>`
      : '<td width="50%"></td>';
  let rows = '';
  for (let i = 0; i < stats.length; i += 2) rows += `<tr>${cell(stats[i])}${cell(stats[i + 1])}</tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;">${rows}</table>`;
}

/** A list with a picture on each line. Text is escaped by the caller. */
export function iconList(items: { icon: EmailIcon; title?: string; text: string }[]): string {
  if (!items.length) return '';
  const rows = items
    .map(
      (i) => `<tr><td width="40" valign="top" style="padding:8px 0;">${icon(i.icon, 32)}</td>
      <td valign="middle" class="t-body" style="padding:8px 0 8px 12px;font-family:${BODY};font-size:15px;line-height:1.45;color:${C.body};">${i.title ? `<div class="t-ink" style="font-family:${HEAD};font-size:18px;line-height:1.2;font-weight:800;color:${C.ink};">${i.title}</div>` : ''}${i.text}</td></tr>`,
    )
    .join('');
  return boxed(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`, '8px 18px');
}

const BENEFIT_ICONS: EmailIcon[] = ['book', 'play', 'heart', 'flame'];

/** What a plan gives, in the order PRO_BENEFITS lists it. */
export function benefitList(benefits: string[]): string {
  return iconList(benefits.map((b, i) => ({ icon: BENEFIT_ICONS[i % BENEFIT_ICONS.length], text: strong(escapeHtml(b)) })));
}

/** Money as people read it ("$29.99"), whatever the currency code. */
export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

/** Numbered stops on a path, like the course map. The first one is lit. */
export function pathList(items: string[], tail?: string): string {
  if (!items.length) return '';
  const rows = items
    .map(
      (t, i) => `<tr><td width="40" valign="middle" style="padding:7px 0;"><div style="width:34px;height:34px;line-height:34px;border-radius:999px;background:${i === 0 ? '#58CC02' : C.brand};color:#FFFFFF;font-family:${HEAD};font-size:17px;font-weight:800;text-align:center;">${i + 1}</div></td>
      <td valign="middle" class="t-ink" style="padding:7px 0 7px 10px;font-family:${BODY};font-size:15px;line-height:1.4;font-weight:700;color:${C.ink};">${t}</td></tr>`,
    )
    .join('');
  return boxed(
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}${tail ? `<tr><td></td><td class="t-muted" style="padding:2px 0 8px 10px;font-family:${BODY};font-size:13px;color:${C.muted};">${tail}</td></tr>` : ''}</table>`,
    '10px 18px',
  );
}

/** Label and value lines: receipts, plan dates, amounts. */
export function receipt(rows: { label: string; value: string; total?: boolean }[]): string {
  const trs = rows
    .map((r, i) => {
      const line = i ? `border-top:2px solid ${C.line};` : '';
      return `<tr><td class="t-line t-muted" style="${line}padding:13px 0;font-family:${BODY};font-size:14px;color:${C.muted};">${r.label}</td>
      <td align="right" class="t-line t-ink" style="${line}padding:13px 0 13px 12px;font-family:${r.total ? HEAD : BODY};font-size:${r.total ? '22px' : '15px'};line-height:1.35;font-weight:${r.total ? 800 : 700};color:${C.ink};word-break:break-word;">${r.value}</td></tr>`;
    })
    .join('');
  return boxed(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${trs}</table>`, '3px 18px');
}

/** What someone wrote, in a speech bubble. */
export function quote(who: string, text: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;border-collapse:separate;"><tr>
    <td width="46" valign="top"><div style="width:42px;height:42px;line-height:42px;border-radius:999px;background:#CE82FF;color:#FFFFFF;font-family:${HEAD};font-size:20px;font-weight:800;text-align:center;">${escapeHtml((who.trim()[0] ?? 'T').toUpperCase())}</div></td>
    <td class="t-soft" bgcolor="${C.tint}" style="background:${C.tint};border-radius:4px 20px 20px 20px;padding:14px 18px;"><div class="t-ink" style="font-family:${HEAD};font-size:16px;font-weight:800;color:${C.ink};">${escapeHtml(who)}</div><div class="t-body" style="font-family:${BODY};font-size:16px;line-height:1.5;color:${C.body};">${escapeHtml(text)}</div></td>
  </tr></table>`;
}

/** A coloured note: good news in green, an offer or a warning in amber. */
export function note(tone: 'green' | 'amber' | 'blue', title: string, text?: string): string {
  const [bg, fg] = tone === 'green' ? [C.greenTint, C.green] : tone === 'amber' ? [C.flameTint, C.flame] : [C.tint, C.brandDeep];
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;border-collapse:separate;"><tr><td class="t-soft" bgcolor="${bg}" style="background:${bg};border-radius:18px;padding:16px 18px;">
    <div class="t-ink" style="font-family:${HEAD};font-size:20px;line-height:1.25;font-weight:800;color:${fg};">${title}</div>${text ? `<div class="t-body" style="font-family:${BODY};font-size:14px;line-height:1.55;color:${C.body};margin-top:4px;">${text}</div>` : ''}
  </td></tr></table>`;
}

const LEAGUE_ART = new Set(['bronze', 'silver', 'gold', 'sapphire', 'ruby', 'emerald', 'amethyst', 'pearl', 'diamond', 'tournament']);

/** "GOLD" → "Gold". */
export function leagueName(tier: string): string {
  const t = tier.trim().toLowerCase();
  return escapeHtml(t.charAt(0).toUpperCase() + t.slice(1));
}

/** The league's own badge from the app, with the place they finished. */
export function leagueBadge(tier: string, rank: number | null): string {
  const t = tier.trim().toLowerCase();
  const src = LEAGUE_ART.has(t) ? asset(`Leagues/league-${t}.png`) : asset('email/icon/trophy.png');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;"><tr><td align="center">
    <img src="${src}" width="96" alt="" style="display:block;width:96px;height:auto;border:0;" />
    <div class="t-ink" style="font-family:${HEAD};font-size:24px;line-height:1.2;font-weight:800;color:${C.ink};margin-top:8px;">${leagueName(tier)} League</div>
    ${rank ? `<div class="t-muted" style="font-family:${BODY};font-size:15px;font-weight:700;color:${C.muted};">You finished number ${rank}</div>` : ''}
  </td></tr></table>`;
}
