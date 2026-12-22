import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { isOn } from './settings';

const quiet = (buzz: () => Promise<void>) => {
  if (isOn('vibration')) void buzz().catch(() => undefined);
};

/** Android's impacts are long buzzes; its own touch effects are as crisp as an iPhone's. */
const felt = (iphone: () => Promise<void>, android: Haptics.AndroidHaptics) =>
  Platform.OS === 'android'
    ? () =>
        // Older phones don't know every effect: a plain tick stands in.
        quiet(() => Haptics.performAndroidHapticsAsync(android).catch(() => Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Virtual_Key)))
    : () => quiet(iphone);

const { ImpactFeedbackStyle: Hit, NotificationFeedbackType: News, AndroidHaptics: Touch } = Haptics;

export const haptic = {
  tap: felt(() => Haptics.impactAsync(Hit.Light), Touch.Keyboard_Tap),
  press: felt(() => Haptics.impactAsync(Hit.Medium), Touch.Context_Click),
  heavy: felt(() => Haptics.impactAsync(Hit.Heavy), Touch.Long_Press),
  select: felt(() => Haptics.selectionAsync(), Touch.Clock_Tick),
  success: felt(() => Haptics.notificationAsync(News.Success), Touch.Confirm),
  warning: felt(() => Haptics.notificationAsync(News.Warning), Touch.Long_Press),
  error: felt(() => Haptics.notificationAsync(News.Error), Touch.Reject),
};
