/** How steps come and go: dealt like cards, quick out, springy in. */
import { Easing, FadeInDown, Keyframe } from 'react-native-reanimated';

const rest = [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { scale: 1 }];
export const dealIn = new Keyframe({
  0: { opacity: 0, transform: [{ translateX: 120 }, { translateY: 14 }, { rotate: '5deg' }, { scale: 0.94 }] },
  100: { opacity: 1, transform: rest, easing: Easing.out(Easing.back(1.25)) },
}).duration(400);
export const dealOut = new Keyframe({
  0: { opacity: 1, transform: rest },
  100: { opacity: 0, transform: [{ translateX: -190 }, { translateY: 10 }, { rotate: '-6deg' }, { scale: 0.94 }], easing: Easing.in(Easing.quad) },
}).duration(190);

/** Answers land one after another, under the question. */
export const land = (order: number) => FadeInDown.delay(130 + Math.min(order, 7) * 60).springify().damping(15).stiffness(210);
