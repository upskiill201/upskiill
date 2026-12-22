/**
 * How things move, in three levels:
 *   calm    menus, lists, cards, sheets, onboarding. Slides in and stops.
 *   lively  taps, answers, badges. The smallest overshoot you can feel.
 *   wild    combos, wins, prizes. The only place that really bounces.
 *
 * Every spring goes through here. Reanimated's own defaults are a heavy, stiff
 * spring, so a bare `damping: 13` overshoots by 71% and wobbles for seconds.
 */
import { Easing, type BaseAnimationBuilder, type ComplexAnimationBuilder } from 'react-native-reanimated';

export const CALM = { duration: 260, dampingRatio: 1 } as const;
export const LIVELY = { duration: 300, dampingRatio: 0.72 } as const;
export const WILD = { duration: 400, dampingRatio: 0.5 } as const;

/** `FadeInDown` or `FadeInDown.delay(80)`: Reanimated's builders work the same either way. */
type Entering = BaseAnimationBuilder | typeof BaseAnimationBuilder;
const built = (e: Entering) => e as unknown as ComplexAnimationBuilder;

export const calm = (e: Entering) => built(e).duration(240).easing(Easing.out(Easing.cubic));
export const lively = (e: Entering) => built(e).springify(LIVELY.duration).dampingRatio(LIVELY.dampingRatio);
export const wild = (e: Entering) => built(e).springify(WILD.duration).dampingRatio(WILD.dampingRatio);
