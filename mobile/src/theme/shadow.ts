/**
 * One soft shadow, drawn the same on both phones. iPhones have their own;
 * on Android `elevation` is grey, ignores the blur and shows through anything
 * that fades, so the same shadow is painted as a box shadow instead. It's
 * painted once and moves with its view, so it costs nothing while it animates.
 */
import { Platform, type ViewStyle } from 'react-native';
import { alpha } from './tokens';

export function shadow(ink: string, opacity: number, blur: number, y = 0): ViewStyle {
  return Platform.OS === 'android'
    ? // A CSS blur reaches twice as far as an iPhone's shadowRadius.
      { boxShadow: [{ offsetX: 0, offsetY: y, blurRadius: blur * 2, color: alpha(ink, opacity) }] }
    : { shadowColor: ink, shadowOpacity: opacity, shadowRadius: blur, shadowOffset: { width: 0, height: y } };
}
