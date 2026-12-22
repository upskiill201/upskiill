/** The ambassador application form's lists (/ambassadors/apply), shared with Teyro HQ. */

/** Keep in step with PLATFORMS in backend/src/ambassador/ambassador-application.ts. */
export const PLATFORMS = [
  ['NONE', "I don't post"],
  ['TIKTOK', 'TikTok'],
  ['INSTAGRAM', 'Instagram'],
  ['YOUTUBE', 'YouTube'],
  ['FACEBOOK', 'Facebook'],
  ['X', 'X'],
  ['LINKEDIN', 'LinkedIn'],
  ['WHATSAPP', 'WhatsApp'],
] as const;
export type Platform = (typeof PLATFORMS)[number][0];

const CODES =
  'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW'.split(
    ' ',
  );
const names = new Intl.DisplayNames(['en'], { type: 'region' });
export const COUNTRIES = CODES.map((code) => ({ code, name: names.of(code) ?? code })).sort((a, b) =>
  a.name.localeCompare(b.name, 'en'),
);

/** "00237 6…", "(+44) 20…" → "+2376…"; null when it can't be a full international number. */
export function whatsappNumber(raw: string): string | null {
  const n = raw.replace(/[^\d+]/g, '').replace(/^00/, '+');
  return /^\+[1-9]\d{7,14}$/.test(n) ? n : null;
}
