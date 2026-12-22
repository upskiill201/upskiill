/**
 * Android's back button and back swipe. Most screens need nothing: back goes
 * back, and from the map it leaves the app. A screen with its own way out
 * (it asks first, or steps back inside itself) says so here, and gets exactly
 * what its close button does. Open sheets and modals hear back before this.
 */
import { useIsFocused } from 'expo-router';
import { useEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';

export function useBack(onBack: () => void, active = true): void {
  const focused = useIsFocused();
  const latest = useRef(onBack);
  useEffect(() => {
    latest.current = onBack;
  });
  // A screen underneath another one keeps out of it.
  const on = Platform.OS === 'android' && active && focused;
  useEffect(() => {
    if (!on) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      latest.current();
      return true;
    });
    return () => sub.remove();
  }, [on]);
}
