/**
 * Draws a Teyro character (lib/avatar/avatar.ts) as an SVG string — the same
 * markup inline on the site (components/ui/Avatar), in the app (Face.tsx) and
 * as a standalone file (app/avatars/v1/[file]/route.ts) for <img> tags, share
 * cards and emails.
 *
 * The style (founder, 2026-12-22): one big slab of a head, large eyes that
 * touch and look sideways, eyelids/brows/nose/mouth in a deeper tone of the
 * person's own skin (never black), hair as a single flat shape. No outlines,
 * no shading, no hair strands. Drawn on a 360-unit grid.
 *
 * A stored character is a list of choices, so the MEANING of every index is
 * permanent: redraw option 5, never reorder it. New options go at the end.
 *
 * The palette is literal colour on purpose: this SVG has to render outside
 * the app too (an <img>, an email), where the brand's CSS variables don't
 * exist. It is art data, kept in this one file, like a drawing's own inks.
 *
 * Every value drawn comes from the fixed tables below, indexed by a
 * validated config — no user text ever reaches the markup.
 */

import { encodeAvatar, type AvatarConfig } from './avatar';

export const AVATAR_BG = ['#3F8CF3', '#2BA97F', '#F2913D', '#7B66DC', '#F5BC3B', '#EF7F9C', '#3BA9A4', '#C9A27C', '#DB5B45', '#8DB94B', '#2F4C8F', '#B9D8F7'];
export const AVATAR_SKIN = ['#FFD0C0', '#FFCBA0', '#F3B988', '#E2A273', '#C98658', '#AD6B45', '#93573A', '#74432C'];
export const AVATAR_HAIR = ['#3B3A3F', '#4F3429', '#7C4A2E', '#B4532F', '#F0B355', '#D5D1DE', '#4A63F5', '#E8679F', '#8F5FE0', '#EE7B3B', '#1FA39A'];
export const AVATAR_SHIRT = ['#2B6BE4', '#1C9E74', '#FF7F50', '#6B51D6', '#D9435F', '#23A0A6', '#F6C534', '#33426B', '#F6F1E7', '#F49AB4', '#7FC4EE', '#8B5A44'];

/** Each skin's two deeper tones: eyelids, then nose, brows and mouth. */
const LID = ['#F5B09F', '#F2AE7F', '#DE9C69', '#CC8857', '#B06D42', '#935433', '#7A4329', '#5D321E'];
const LINE = ['#DB7F6E', '#D58657', '#BC7444', '#A9633A', '#8C4D28', '#75391F', '#5B2D19', '#431F11'];

const WHITE = '#FFFFFF';
const CREAM = '#F6F1E7';
const PUPIL = '#3B3A3F';
const GOLD = '#FFC53D';
const LIP = '#8E2A2E';
const TONGUE = '#D9534F';

/** Mix a hex colour toward black (amt > 0) or white (amt < 0). */
function shade(hex: string, amt: number): string {
  return mix(hex, amt >= 0 ? '#000000' : WHITE, Math.abs(amt));
}

function mix(a: string, b: string, t: number): string {
  const ch = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [ch(a), ch(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}

const p = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const line = (d: string, stroke: string, w: number) => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x: number, y: number, rx: number, ry: number, fill: string) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dots = (list: number[][], fill: string) => list.map(([x, y, r]) => oval(x, y, r, r, fill)).join('');
const clip = (id: string, shape: string, inner: string) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>`;

/** Heads share a top and sides (so all hair fits) and differ from the cheek down. */
const HEADS = [
  'M98 146Q98 108 136 108H224Q262 108 262 146V220Q262 258 224 258H136Q98 258 98 220Z',
  'M98 146Q98 108 136 108H224Q262 108 262 146V180C262 230 228 262 180 262C132 262 98 230 98 180Z',
  'M98 146Q98 108 136 108H224Q262 108 262 146V272H98Z',
  'M98 146Q98 108 136 108H224Q262 108 262 146V192C262 214 226 264 180 264C134 264 98 214 98 192Z',
];
/** The slab: no neck, the jumper comes straight up to the chin. */
const SLAB = 2;

// ── Hair ─────────────────────────────────────────────────────────────────
// `back` sits behind everyone; `fall` hangs over the shoulders but behind the
// face; `front` is the cap and fringe.

const CAP = 'M98 158V114C98 74 132 56 180 56C228 56 262 74 262 114V158C250 150 246 130 236 116C216 102 190 100 168 106C140 106 118 128 98 158Z';
const BRAID_CAP = 'M66 170V136C66 72 122 44 180 44C238 44 294 72 294 136V170H262C260 150 240 128 206 122C160 130 104 124 98 170Z';
const LONG_BACK = 'M70 318V140C70 78 118 50 180 50C242 50 290 78 290 140V318C290 338 270 338 262 330H98C90 338 70 338 70 318Z';
const FRINGE = 'M92 186V138C92 82 132 58 180 58C228 58 268 82 268 138V186C256 182 250 164 248 150L112 140C108 160 102 180 92 186Z';
const AFRO = [[180, 92, 88], [92, 140, 60], [268, 134, 62], [98, 204, 44], [264, 202, 46]];
const CURLS = [[180, 74, 58], [114, 94, 45], [246, 92, 46], [80, 150, 41], [282, 150, 41], [90, 204, 33], [272, 204, 33]];
const PUFFS = [[98, 66, 45], [266, 58, 45]];
const rod = (x: number, y: number, len: number, hair: string, cuff: boolean) => box(x, y, 28, len, 14, hair) + (cuff ? box(x, y + len - 38, 28, 14, 0, GOLD) : '');

function hairBack(style: number, hair: string): string {
  switch (style) {
    case 4:
      return dots(AFRO, hair);
    case 5:
      return oval(200, 38, 37, 33, hair);
    case 6:
    case 21:
      return p(LONG_BACK, hair);
    case 7:
      return p('M74 232V140C74 82 116 52 180 52C244 52 286 82 286 140V232C286 256 262 256 250 250H110C98 256 74 256 74 232Z', hair);
    case 12:
      return dots(PUFFS, hair);
    case 13:
      return p('M244 66C300 48 334 100 318 168C308 212 288 236 262 246C280 196 272 134 240 110Z', hair);
    case 22:
      return dots(CURLS, hair) + box(98, 90, 164, 90, 0, hair);
    case 23:
      return p('M80 130V258L60 284L96 280L90 308L126 288H234L270 308L264 280L300 284L280 258V130Z', hair);
    default:
      return '';
  }
}

function hairFall(style: number, hair: string): string {
  if (style === 8) return [[64, 130, 122], [90, 140, 158], [242, 140, 146], [268, 130, 132]].map(([x, y, l]) => rod(x, y, l, hair, false)).join('');
  if (style === 18) return [[66, 130, 150], [266, 130, 164], [94, 140, 186], [238, 140, 170]].map(([x, y, l]) => rod(x, y, l, hair, true)).join('');
  return '';
}

function hairFront(style: number, hair: string, skin: string, wrap: string): string {
  const fold = shade(wrap, 0.16);
  switch (style) {
    case 1: // short crop
      return p('M94 172V126C94 86 128 70 180 70C232 70 266 86 266 126V172C256 162 250 150 248 134H112C110 150 104 162 94 172Z', hair);
    case 2: // buzz
      return p('M98 160V142C98 112 118 98 180 98C242 98 262 112 262 142V160C252 150 248 140 242 130H118C112 140 108 150 98 160Z', mix(hair, skin, 0.3));
    case 3: // quiff
      return p('M94 172V122C88 88 110 78 132 84C152 48 232 34 264 62C286 82 278 108 266 120V172C254 160 250 146 246 130C208 140 150 138 118 124C112 142 108 160 94 172Z', hair);
    case 4: // afro
      return p('M98 162V112Q100 92 140 90H220Q260 92 262 112V162C246 160 236 150 232 136C214 148 190 144 178 128C160 148 124 142 98 162Z', hair);
    case 5: // bun
    case 13: // ponytail
      return p(CAP, hair);
    case 6: // long, middle part
      return p('M92 206V140C92 88 130 60 180 60C230 60 268 88 268 140V206C258 176 232 138 182 100C140 138 104 172 92 206Z', hair);
    case 7: // bob
    case 12: // two puffs
      return p(FRINGE, hair);
    case 8: // locs
    case 18: // braids
      return p(BRAID_CAP, hair);
    case 9: // curly top
      return dots([[114, 106, 32], [146, 82, 36], [186, 74, 38], [226, 86, 36], [250, 110, 30], [102, 136, 20], [260, 138, 18], [146, 116, 26], [180, 112, 30], [214, 116, 26]], hair);
    case 10: // spiky
      return p('M94 172V120L68 86L112 90L106 46L146 72L176 28L202 70L248 40L244 86L292 80L266 122V172C254 160 250 148 248 134L222 146L196 128L166 146L138 128L112 142C110 154 104 164 94 172Z', hair);
    case 11: // head wrap, tied high to one side
      return p('M206 62C196 22 224 -4 254 8C276 16 276 42 260 54C284 52 298 74 282 92C264 108 226 98 206 62Z', fold) + p('M94 160C80 84 122 36 190 42C246 46 280 90 266 160C226 120 142 114 94 160Z', wrap) + line('M108 124C140 90 200 80 252 108', fold, 7);
    case 14: // undercut: faded sides, everything swept over the top
      return p('M98 176V130C98 112 108 104 124 100H240C254 106 262 114 262 130V176C252 164 250 150 248 136H112C110 150 106 164 98 176Z', mix(hair, skin, 0.5)) + p('M102 130C86 84 122 46 188 42C248 38 290 62 278 106C272 128 260 132 250 134C236 112 212 106 186 110C156 114 124 116 102 130Z', hair);
    case 15: // hijab
      return (
        p('M180 40C244 40 284 84 284 150V190C284 262 240 308 180 308C120 308 76 262 76 190V150C76 84 116 40 180 40ZM180 96C134 96 104 126 104 166V190C104 232 136 260 180 260C224 260 256 232 256 190V166C256 126 226 96 180 96Z', wrap, ' fill-rule="evenodd"') +
        line('M150 294C206 288 252 252 268 206', fold, 7)
      );
    case 16: // turban
      return p('M84 162C62 88 114 34 180 34C246 34 298 88 276 162C252 148 222 126 182 100C142 126 108 148 84 162Z', wrap) + line('M182 100C214 92 244 76 262 60', fold, 7) + line('M96 128C126 124 158 112 182 100', fold, 7);
    case 17: // one long braid over the shoulder
      return (
        p('M84 200C76 100 116 48 184 48C250 48 288 92 282 178C280 200 290 214 288 232C286 250 278 254 280 270C282 288 270 296 272 312C272 334 262 346 254 356C240 340 238 326 244 312C234 300 236 286 244 276C234 264 236 248 246 238C250 196 250 150 200 104C184 138 140 160 98 160C98 176 94 190 84 200Z', hair) +
        box(243, 314, 30, 14, 0, wrap)
      );
    case 19: // flat top
      return p('M98 168V104L86 40C84 26 98 20 112 22L262 8C276 8 280 20 276 32L262 108V168C252 156 248 136 246 120H114C112 136 108 156 98 168Z', hair);
    case 20: // side part
      return p('M94 176V118C94 74 134 50 186 50C244 50 274 82 266 126V176C256 164 250 150 250 138C206 142 160 128 140 98C134 122 122 142 112 150C108 162 102 170 94 176Z', hair);
    case 21: // long, straight fringe
      return p('M92 206V138C92 82 132 58 180 58C228 58 268 82 268 138V206C256 196 252 166 250 146H110C108 166 104 196 92 206Z', hair);
    case 22: // big soft curls
      return p('M98 172V116Q100 96 140 94H220Q260 96 262 116V172C244 162 232 150 226 134C206 148 176 148 160 132C146 154 122 162 98 172Z', hair);
    case 23: // shaggy
      return p('M94 184V126C94 82 130 56 180 56C230 56 266 82 266 126V184L250 148L232 156L212 138L190 154L168 136L146 152L124 138L110 154Z', hair);
    default:
      return '';
  }
}

/** Hair that would hide the ears, and head coverings (which no hat goes over). */
const COVERS_EARS = new Set([4, 6, 7, 8, 15, 18, 21, 22]);
const COVERINGS = new Set([11, 15, 16]);
const HATS = new Set([3, 4, 9]);

// ── Face ─────────────────────────────────────────────────────────────────

const EYE_Y = 186;

type Lid = 'open' | 'half' | 'sly' | 'arc' | 'mad';

function eye(id: string, x: number, side: -1 | 1, kind: Lid, look: number, lid: string, ink: string): string {
  const y = EYE_Y;
  const pupil = (px: number, py: number) => box(px - 8.5, py - 14, 17, 28, 8.5, PUPIL) + oval(px - 6, py - 7, 5, 5.5, WHITE);
  switch (kind) {
    case 'arc':
      return line(`M${x - 15} ${y + 5}Q${x} ${y - 15} ${x + 15} ${y + 5}`, ink, 6);
    case 'sly': // cheeks pushed up from below
      return clip(id, `<path d="M${x - 26} ${y - 30}H${x + 26}V${y + 14}Q${x} ${y + 2} ${x - 26} ${y + 14}Z"/>`, oval(x, y, 22, 26, WHITE) + pupil(x + look, y));
    case 'half': // a heavy lid, cut flat
      return (
        oval(x, y - 6, 21, 23, lid) +
        clip(id, `<path d="M${x - 30} ${y}H${x + 30}V${y + 40}H${x - 30}Z"/>`, oval(x, y, 20, 20, WHITE) + box(x + look - 9, y - 12, 18, 24, 9, PUPIL) + oval(x + look - 7, y + 1, 4, 4, WHITE))
      );
    case 'mad': // the lid slopes down to the nose
      return (
        oval(x, y - 2, 21, 25, lid) +
        clip(id, `<path d="M${x - 30} ${y - 6 + side * 12}L${x + 30} ${y - 6 - side * 12}V${y + 40}H${x - 30}Z"/>`, oval(x, y, 20, 23, WHITE) + pupil(x + look, y + 3))
      );
    default:
      return oval(x, y, 21, 27, WHITE) + clip(id, `<ellipse cx="${x}" cy="${y}" rx="21" ry="27"/>`, pupil(x + look, y + 2));
  }
}

function eyes(id: string, style: number, gap: number, lid: string, ink: string): string {
  const pair = (l: Lid, r: Lid, look: number) => eye(`${id}l`, 180 - gap, -1, l, look, lid, ink) + eye(`${id}r`, 180 + gap, 1, r, look, lid, ink);
  switch (style) {
    case 1: // happy, shut
      return pair('arc', 'arc', 0);
    case 2: // wide, looking the other way
      return pair('open', 'open', -6);
    case 3: // sleepy
      return pair('half', 'half', 0);
    case 4: // wink
      return pair('open', 'arc', 5);
    case 5: // lashes
      return (
        pair('open', 'open', 5) +
        [-1, 1].map((s) => line(`M${180 + s * (gap + 17)} ${EYE_Y - 16}L${180 + s * (gap + 28)} ${EYE_Y - 25}M${180 + s * (gap + 21)} ${EYE_Y - 5}L${180 + s * (gap + 33)} ${EYE_Y - 10}`, PUPIL, 5)).join('')
      );
    case 6: // side-eye
      return pair('half', 'half', 8);
    case 7: // narrowed
      return pair('mad', 'mad', 4);
    case 8: // sly
      return pair('sly', 'sly', 7);
    case 9: // not convinced: one lid down
      return pair('half', 'open', 5);
    default:
      return pair('open', 'open', 6);
  }
}

function brows(style: number, gap: number, ink: string): string {
  const [l, r] = [180 - gap, 180 + gap];
  switch (style) {
    case 1: // straight, bold
      return line(`M${l - 13} 149H${l + 11}M${r - 11} 149H${r + 13}`, ink, 8);
    case 2: // raised
      return line(`M${l - 13} 148Q${l - 1} 134 ${l + 11} 144M${r - 11} 144Q${r + 1} 134 ${r + 13} 148`, ink, 6);
    case 3: // determined
      return line(`M${l - 14} 144L${l + 11} 152M${r - 11} 152L${r + 14} 144`, ink, 7);
    case 4: // one up
      return line(`M${l - 13} 152L${l + 11} 153M${r - 11} 147Q${r + 2} 136 ${r + 14} 146`, ink, 6);
    case 5: // none
      return '';
    default: // soft arch
      return line(`M${l - 12} 152Q${l} 143 ${l + 11} 150M${r - 11} 150Q${r} 143 ${r + 12} 152`, ink, 6);
  }
}

function mouth(id: string, style: number, x: number, y: number, ink: string): string {
  const talk = (tilt: number) => {
    const d = 'M-24 -11C-14 -16 14 -14 24 -8C25 8 14 18 0 18C-14 18 -26 6 -24 -11Z';
    return `<g transform="translate(${x} ${y}) rotate(${tilt})">${p(d, LIP)}${clip(`${id}m`, `<path d="${d}"/>`, box(-19, -20, 36, 15, 5, WHITE) + oval(4, 18, 15, 9, TONGUE))}</g>`;
  };
  switch (style) {
    case 1: // laughing
      return talk(-4);
    case 2: // calm
      return line(`M${x - 13} ${y}H${x + 13}`, ink, 6);
    case 3: // "o"
      return oval(x + 4, y + 1, 9, 11, LIP);
    case 4: // smirk
      return line(`M${x - 15} ${y - 6}Q${x - 6} ${y + 7} ${x + 14} ${y + 6}`, ink, 6);
    case 5: // tongue out
      return p(`M${x - 6} ${y + 2}H${x + 14}V${y + 14}A10 10 0 0 1 ${x - 6} ${y + 14}Z`, TONGUE) + line(`M${x - 18} ${y - 5}Q${x} ${y + 9} ${x + 20} ${y - 3}`, ink, 6);
    case 6: // not impressed
      return line(`M${x - 13} ${y + 5}Q${x} ${y - 9} ${x + 13} ${y + 5}`, ink, 6);
    case 7: // all teeth
      return p(`M${x - 24} ${y - 9}H${x + 26}C${x + 26} ${y + 8} ${x + 16} ${y + 15} ${x + 1} ${y + 15}C${x - 14} ${y + 15} ${x - 24} ${y + 8} ${x - 24} ${y - 9}Z`, WHITE) + line(`M${x - 22} ${y - 9}H${x + 24}`, ink, 5);
    case 8: // telling a story
      return talk(9);
    default: // smile
      return line(`M${x - 18} ${y - 5}Q${x} ${y + 12} ${x + 18} ${y - 5}`, ink, 6);
  }
}

const TACHE = 'M180 214C192 203 222 207 233 228C222 239 196 237 180 226C164 237 138 239 127 228C138 207 168 203 180 214Z';

function beard(id: string, style: number, hair: string, lid: string, head: string): string {
  const goatee = p('M156 250Q180 243 204 250C206 268 196 278 180 278C164 278 154 268 156 250Z', hair);
  switch (style) {
    case 1: // stubble
      return clip(`${id}b`, `<path d="${head}"/>`, p('M90 206C120 212 132 208 146 206Q180 194 214 206C228 208 240 212 270 206V290H90Z', lid));
    case 2:
      return p(TACHE, hair);
    case 3: // full beard, one rounded block
      return p('M92 196C110 204 122 214 134 214Q180 196 226 214C238 214 250 204 268 196V236C268 282 232 298 180 298C128 298 92 282 92 236Z', hair);
    case 4:
      return goatee;
    case 5: // long beard with its own mustache
      return p('M88 192C100 198 110 208 122 212Q180 192 238 212C250 208 260 198 272 192C284 262 246 324 180 332C114 324 76 262 88 192Z', hair) + p(TACHE, shade(hair, 0.16));
    case 6:
      return p(TACHE, hair) + goatee;
    default:
      return '';
  }
}

function glasses(style: number): string {
  const round = (ink: string) => [152, 208].map((x) => `<circle cx="${x}" cy="${EYE_Y}" r="29" fill="none" stroke="${ink}" stroke-width="7"/>`).join('');
  switch (style) {
    case 1:
      return round(PUPIL);
    case 2:
      return `<path d="M124 158H172Q177 158 177 163V200Q177 214 163 214H138Q124 214 124 200ZM188 158H236V200Q236 214 222 214H197Q183 214 183 200V163Q183 158 188 158Z" fill="none" stroke="${PUPIL}" stroke-width="7" stroke-linejoin="round"/>`;
    case 3: // shades
      return p('M112 160H248V172C248 200 234 214 214 214C196 214 186 202 183 184H177C174 202 164 214 146 214C126 214 112 200 112 172Z', PUPIL) + line('M130 176L142 194M200 176L212 194', '#6E6C76', 6);
    case 4: // bright round
      return round('#5B4BDB');
    case 5: // cat-eye
      return `<path d="M110 152L128 162H174V190Q174 212 152 212Q126 212 124 184ZM250 152L232 162H186V190Q186 212 208 212Q234 212 236 184Z" fill="none" stroke="#D9435F" stroke-width="7" stroke-linejoin="round"/>` + line('M174 172H186', '#D9435F', 7);
    default:
      return '';
  }
}

function hat(style: number, c: string): string {
  const dark = shade(c, 0.16);
  switch (style) {
    case 3: // cap, brim to the side
      return p('M92 134C92 78 130 52 180 52C230 52 268 78 268 134Z', c) + box(172, 118, 144, 22, 11, dark) + oval(180, 52, 11, 8, dark);
    case 4: // beanie
      return p('M104 116C98 58 132 38 180 38C228 38 262 58 256 116Z', c) + box(90, 100, 180, 38, 15, dark);
    default: // beret
      return line('M190 54L196 36', dark, 9) + p('M76 118C62 76 128 44 204 48C272 52 298 86 282 112C274 128 240 130 180 130C120 130 82 138 76 118Z', c);
  }
}

function extra(style: number, c: string): string {
  switch (style) {
    case 1: // hoops
      return [92, 268].map((x) => `<circle cx="${x}" cy="222" r="15" fill="none" stroke="${GOLD}" stroke-width="7"/>`).join('');
    case 2: // headphones
      return line('M84 176C70 14 290 14 276 176', PUPIL, 13) + box(64, 154, 36, 66, 16, c) + box(260, 154, 36, 66, 16, c);
    case 5: // flower
      return `<g transform="translate(248 106)">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-16" rx="12" ry="15" fill="#FF8FB0" transform="rotate(${r})"/>`).join('')}<circle r="10" fill="${GOLD}"/></g>`;
    case 6: // pencil behind the ear
      return `<g transform="translate(270 150) rotate(24)">${box(-7, -46, 14, 62, 0, GOLD)}${p('M-7 16H7L0 34Z', '#F2D3A8')}${box(-7, -56, 14, 12, 0, '#FF8FA3')}</g>`;
    case 7: // sales headset with a boom mic
      return line('M88 172C76 20 284 20 272 172', PUPIL, 10) + box(74, 158, 30, 54, 14, PUPIL) + line('M90 208Q96 250 136 250', PUPIL, 7) + oval(140, 250, 10, 8, PUPIL);
    case 10: // gold drops
      return [92, 268].map((x) => p(`M${x} 208L${x + 13} 234H${x - 13}Z`, GOLD)).join('');
    case 11: // studs
      return oval(92, 208, 7, 7, GOLD) + oval(268, 208, 7, 7, GOLD);
    default:
      return '';
  }
}

// ── Body ─────────────────────────────────────────────────────────────────

function body(outfit: number, shirt: string, skin: string, slab: boolean): string {
  const dark = shade(shirt, 0.16);
  const pale = shirt === CREAM ? '#DDD5C4' : WHITE;
  const torso = slab ? 'M98 258H262V278C290 290 302 318 322 400H38C58 318 70 290 98 278Z' : 'M147 272C125 274 117 290 111 312L88 400H272L249 312C243 290 235 274 213 272Z';
  const neck = slab ? '' : box(147, 236, 66, 50, 0, skin);
  const base = (fill: string) => neck + p(torso, fill);
  // Collars start at the chin on a slab, and at the neck on everyone else.
  const [w, t] = slab ? [46, 258] : [33, 271];
  const [l, r] = [180 - w, 180 + w];
  const vee = (fill: string, deep: number) => p(`M${l} ${t}H${r}L180 ${t + deep}Z`, fill);
  switch (outfit) {
    case 1: // hoodie
      return (
        neck +
        p(torso, shirt) +
        (slab ? box(88, 262, 184, 28, 14, dark) : p('M128 274Q180 254 232 274C240 300 206 308 180 308C154 308 120 300 128 274Z', dark) + p('M147 262H213V274Q180 298 147 274Z', skin)) +
        line('M158 306V334M202 306V334', WHITE, 7)
      );
    case 2: // collared shirt
      return base(shirt) + (slab ? '' : vee(skin, 34)) + p(`M${l - 4} ${t - 4}L180 ${t + 36}L${l + 12} ${t + 50}L${l - 20} ${t + 14}ZM${r + 4} ${t - 4}L180 ${t + 36}L${r - 12} ${t + 50}L${r + 20} ${t + 14}Z`, pale);
    case 3: // open jacket over a tee
      return base(shirt) + p(`M${l} ${t}H${r}L206 400H154Z`, pale) + (slab ? '' : p(`M147 268H213Q180 296 147 268Z`, skin));
    case 4: // suit and tie
      return base(shirt) + vee(pale, 76) + p(`M168 ${t + 4}H192L188 ${t + 18}L196 ${t + 66}L180 ${t + 84}L164 ${t + 66}L172 ${t + 18}Z`, shirt === '#D9435F' ? GOLD : '#D9435F') + line(`M${l - 3} ${t + 6}L172 ${t + 82}M${r + 3} ${t + 6}L188 ${t + 82}`, dark, 11);
    case 5: // blazer over an open collar
      return base(shirt) + vee(pale, 78) + (slab ? '' : vee(skin, 30)) + p(`M${l - 6} ${t}L180 ${t + 84}L150 ${t + 70}L${l - 22} ${t + 30}ZM${r + 6} ${t}L180 ${t + 84}L210 ${t + 70}L${r + 22} ${t + 30}Z`, dark);
    case 6: // scrubs
      return base(shirt) + vee(slab ? WHITE : skin, 44) + line(`M${l} ${t + 3}L180 ${t + 46}L${r} ${t + 3}`, dark, 8) + box(200, 326, 34, 30, 4, dark);
    case 7: // turtleneck
      return base(shirt) + (slab ? box(98, 250, 164, 24, 0, dark) : box(141, 248, 78, 34, 8, dark));
    case 8: // front pocket
      return base(shirt) + p('M138 326H222V400H138Z', dark) + box(156, 326, 11, 20, 0, shade(shirt, 0.32)) + box(193, 326, 11, 20, 0, shade(shirt, 0.32));
    case 9: // dungarees
      return base(shirt === CREAM ? '#F6C534' : CREAM) + p('M134 262H152V316H208V262H226V316L236 400H124L134 316Z', shirt) + oval(143, 320, 6, 6, GOLD) + oval(217, 320, 6, 6, GOLD);
    default: // tee
      return base(shirt) + (slab ? '' : p('M147 266H213V272Q180 300 147 272Z', skin));
  }
}

const STETHOSCOPE = line('M136 282C130 322 150 336 172 338M224 282C230 322 210 336 188 338', '#5B6478', 7) + oval(180, 344, 13, 13, '#C5CBD8') + oval(180, 344, 6, 6, '#5B6478');

export interface AvatarSvgOptions {
  title?: string;
  /** 'bare' leaves out the background and the circle, to stand on a coloured stage. */
  shape?: 'circle' | 'bare';
  /** Come in close, so small choices (eyes, a mouth) are easy to compare. */
  close?: boolean;
}

/** Choices too small to compare without coming in close (see AvatarSvgOptions.close). */
export const AVATAR_CLOSE_PARTS: ReadonlySet<string> = new Set(['eyes', 'brows', 'mouth', 'beard', 'glasses', 'blush']);

/** The character as a complete <svg> string, square, clipped to a circle. */
export function avatarSvg(c: AvatarConfig, opts: AvatarSvgOptions = {}): string {
  const bare = opts.shape === 'bare';
  const id = `tav${encodeAvatar(c)}${bare ? 'b' : ''}`;
  const [skin, lid, ink] = [AVATAR_SKIN[c.skin], LID[c.skin], LINE[c.skin]];
  const hair = AVATAR_HAIR[c.hairColor];
  const shirt = AVATAR_SHIRT[c.shirt];
  // Hats and head coverings match the outfit, a shade apart so they still read.
  const wear = shirt === CREAM ? '#E9DFC9' : shade(shirt, c.shirt === 7 ? -0.42 : -0.24);
  const head = HEADS[c.head];
  const hatted = HATS.has(c.extra) && !COVERINGS.has(c.hair);
  const veiled = c.hair === 15;
  const gap = c.glasses === 0 ? 21 : 28;
  const bushy = c.beard === 3 || c.beard === 5;
  const mouthInk = bushy ? mix(TONGUE, WHITE, 0.25) : ink;
  const mouthY = c.beard === 2 || c.beard === 6 ? 243 : bushy ? 246 : 234;

  // Under a hat only what hangs below it shows, plus sideburns.
  const hangs = [6, 7, 8, 18, 21, 23].includes(c.hair);
  const back = !hatted || hangs || c.hair === 13 ? hairBack(c.hair, hair) : [4, 22].includes(c.hair) ? dots([[92, 172, 40], [268, 172, 40], [104, 214, 30], [256, 214, 30]], hair) : '';
  const front = !hatted ? hairFront(c.hair, hair, skin, wear) : c.hair === 0 ? '' : p('M94 120H116V140C112 158 104 170 94 178ZM266 120H244V140C248 158 256 170 266 178Z', hair);

  // Solid colour behind the crown, so nothing shows between the head and its hair.
  const crown = c.hair === 0 || c.hair === 2 || c.hair === 14 ? '' : p('M98 172V112Q104 78 148 74H212Q256 78 262 112V172Z', COVERINGS.has(c.hair) ? wear : hair);

  const parts = [
    back,
    crown,
    body(c.outfit, shirt, skin, c.head === SLAB),
    c.extra === 8 ? STETHOSCOPE : '',
    hairFall(c.hair, hair),
    COVERS_EARS.has(c.hair) ? '' : oval(94, 188, 18, 18, skin) + oval(266, 188, 18, 18, skin),
    p(head, skin),
    c.blush === 1 ? oval(122, 217, 14, 9, lid) + oval(238, 217, 14, 9, lid) : c.blush === 2 ? dots([[118, 212, 3.5], [130, 218, 3.5], [119, 224, 3.5], [242, 212, 3.5], [230, 218, 3.5], [241, 224, 3.5]], ink) : '',
    beard(id, c.beard, hair, lid, head),
    brows(c.brows, gap, ink),
    front,
    hatted ? hat(c.extra, wear) : '',
    eyes(id, c.eyes, gap, lid, ink),
    // The nose is a drop, tucked up between the eyes.
    p('M180 190C184 198 190 203 190 210A10 10 0 0 1 170 210C170 203 176 198 180 190Z', ink),
    mouth(id, c.mouth, c.beard === 0 || c.beard === 1 ? 170 : 178, mouthY, mouthInk),
    glasses(c.glasses),
    veiled ? '' : extra(c.extra, wear),
  ].join('');

  const title = opts.title ? `<title>${opts.title.replace(/[<>&"]/g, '')}</title>` : '';
  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opts.close ? '76 118 208 208' : '0 0 360 360'}" width="100%" height="100%" role="img">${title}`;
  const figure = `<g transform="translate(0 8)">${parts}</g>`;
  if (bare) return `${open}${figure}</svg>`;
  return `${open}<defs><clipPath id="${id}"><circle cx="180" cy="180" r="180"/></clipPath></defs><g clip-path="url(#${id})">${box(0, 0, 360, 360, 0, AVATAR_BG[c.bg])}${figure}</g></svg>`;
}
