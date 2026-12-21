import * as Haptics from 'expo-haptics';
import { isOn } from './settings';

const quiet = (buzz: () => Promise<void>) => {
  if (isOn('vibration')) void buzz().catch(() => undefined);
};

export const haptic = {
  tap: () => quiet(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  press: () => quiet(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  heavy: () => quiet(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)),
  select: () => quiet(() => Haptics.selectionAsync()),
  success: () => quiet(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => quiet(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
  error: () => quiet(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
};
