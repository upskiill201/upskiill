/** The document inside the code web views. */
import { color } from '~/theme/tokens';
import { ENGINE_JS } from './engine.generated';

/** The names the website's practice pages take their colours from. */
const THEME = {
  '--color-ink': color.ink,
  '--text-secondary': color.textSecondary,
  '--bg-page': color.white,
  '--bg-card': color.white,
  '--bg-section': color.section,
  '--border': color.border,
  '--color-brand': color.brand,
  '--success-green': color.green,
  '--error-red': color.red,
  '--warning': color.amber,
  '--brand-purple': color.purple,
};

export const ENGINE_PAGE = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>:root{${Object.entries(THEME)
  .map(([k, v]) => `${k}:${v}`)
  .join(';')}}html,body{margin:0;height:100%;overflow:hidden;background:${color.white}}#stage{position:absolute;inset:0;overflow:hidden}#stage iframe{border:0;width:100%;height:100%}</style></head><body><div id="stage"></div><script>${ENGINE_JS}</script></body></html>`;
