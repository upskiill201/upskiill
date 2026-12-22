/** Endless movement stops when nobody can see it: on a hidden tab, or under another page. */
import { useIsFocused } from 'expo-router';
import { createContext, use, type ReactNode } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

const Hidden = createContext(false);

/** Wraps each tab. */
export function StillWhenHidden({ children }: { children: ReactNode }) {
  return <Hidden value={!useIsFocused()}>{children}</Hidden>;
}

/** True when a loop should rest: nobody's looking, or the phone asks for less movement. */
export function useStill(): boolean {
  const reduce = useReducedMotion();
  return use(Hidden) || reduce;
}
