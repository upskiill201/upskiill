/** Colours of things you wear, read from the website's own list so both always match. */
import { cosmeticArt } from '@/lib/shop/cosmetics';
import { color } from '~/theme/tokens';

const held = new Map<string, string[]>();

export function stopsOf(art: string | null | undefined): string[] {
  const key = art ?? '';
  let stops = held.get(key);
  if (!stops) {
    stops = cosmeticArt(key).gradient.match(/#[0-9a-fA-F]{6}/g) ?? [color.border];
    held.set(key, stops);
  }
  return stops;
}
