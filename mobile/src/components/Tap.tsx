/** Anything flat you can tap: it answers as the finger lands, not when it lifts. */
import { Pressable, type PressableProps } from 'react-native';
import { SWIPE_MS, touch, type Touch } from '~/lib/touch';

export function Tap({ feel = 'tap', sound = 'tap', onPressIn, ...rest }: PressableProps & Touch) {
  return (
    <Pressable
      unstable_pressDelay={SWIPE_MS}
      onPressIn={(e) => {
        touch(feel, sound);
        onPressIn?.(e);
      }}
      {...rest}
    />
  );
}
