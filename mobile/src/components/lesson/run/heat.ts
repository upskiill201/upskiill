/** How a run of right answers burns: gold, orange, red, violet, and the hottest fire there is, blue. */
import { FIRE, GOLD, ICE, stuff, VIOLET, type Stuff } from '~/components/prize/kit';
import type { Heat } from '~/lib/lessonRun';
import { color, mix, tint } from '~/theme/tokens';

const WARM: Stuff = { ...GOLD, m: mix(color.gold, 55, color.amber), d: FIRE.m, dd: FIRE.d };
/** Redder than fire, but never the red of a wrong answer. */
const EMBER = stuff(mix(FIRE.m, 42, color.wrongDark));
const PINK = stuff(mix(color.purple, 45, color.wrong));
const SKY: Stuff = { ...stuff(color.brand), hi: color.white };

export const HEAT: Record<Exclude<Heat, 0>, { tone: string; fire: Stuff; core: Stuff; ink: string }> = {
  1: { tone: color.amber, fire: WARM, core: GOLD, ink: FIRE.dd },
  2: { tone: FIRE.m, fire: FIRE, core: GOLD, ink: FIRE.dd },
  3: { tone: EMBER.m, fire: EMBER, core: GOLD, ink: EMBER.dd },
  4: { tone: VIOLET.m, fire: PINK, core: { ...GOLD, m: tint(PINK.m, 45) }, ink: PINK.dd },
  5: { tone: color.brand, fire: SKY, core: ICE, ink: color.brandDeep },
};
