/** Tey's own colours: gold on Teyro's blue. */
import { channels, color as c, mix, shade, tint } from '~/theme/tokens';

const skin = mix(mix(c.gold, 80, c.white), 90, c.amber);
const cups = mix(mix(c.wrong, 88, c.white), 92, c.purple);
export const TEY = {
  skin,
  skinDeep: shade(mix(c.gold, 40, c.amber), 97),
  cups,
  cupsDeep: shade(cups, 84),
  ink: c.ink,
  white: c.white,
  mouth: mix(c.red, 52, c.ink),
  tongue: mix(c.wrong, 80, c.white),
  tear: tint(c.brand, 60),
} as const;

export type Coat = 'blue' | 'white' | 'royal';
/** On a blue screen his hoodie is white, so he never sinks into it. */
export const COAT: Record<Coat, { hoodie: string; deep: string; cord: string; feet: string }> = {
  blue: { hoodie: c.brand, deep: shade(c.brand, 72), cord: c.white, feet: c.white },
  white: { hoodie: c.white, deep: tint(c.brand, 26), cord: c.brand, feet: c.ink },
  /** Only for a king: fifteen in a row. */
  royal: { hoodie: c.purple, deep: shade(c.purple, 70), cord: c.gold, feet: c.gold },
};

/** Blue and indigo ask for the white one. */
export function coatOn(tone: string): Coat {
  const [r, g, b] = channels(tone);
  return b - r > 40 && b > g ? 'white' : 'blue';
}
