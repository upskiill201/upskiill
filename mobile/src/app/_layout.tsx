import { Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2/800ExtraBold';
import { PlusJakartaSans_500Medium } from '@expo-google-fonts/plus-jakarta-sans/500Medium';
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SWRConfig } from 'swr';
import { CodeRunnerHost } from '~/components/code/CodeRunnerHost';
import { Tey } from '~/components/Tey';
import { api } from '~/lib/api';
import { deviceCache } from '~/lib/cache';
import { useProGate } from '~/lib/pro';
import { SessionProvider, useSession } from '~/lib/session';
import { loadSounds, play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

void SplashScreen.preventAutoHideAsync();

function Screens() {
  const { signedIn } = useSession();
  const gate = useProGate(signedIn);
  const before = useRef(gate);
  useEffect(loadSounds, []);
  useEffect(() => {
    if (before.current === 'locked' && gate === 'open' && signedIn) play('pro');
    before.current = gate;
  }, [gate, signedIn]);
  return (
    <>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.white } }}>
        <Stack.Protected guard={signedIn && gate !== 'locked'}>
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="streak" />
          <Stack.Screen name="shop" />
          <Stack.Screen name="awards" />
          <Stack.Screen name="certificates" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="courses" />
          <Stack.Screen name="code/index" />
          <Stack.Screen name="code/[id]" />
          <Stack.Screen name="people" />
          <Stack.Screen name="u/[id]" />
          <Stack.Screen name="squad" />
          <Stack.Screen name="blocked" />
          <Stack.Screen name="community/[courseId]" />
          <Stack.Screen name="post/[id]" />
          {/* Half-written words and half-played duels aren't lost to a stray swipe. */}
          <Stack.Screen name="compose" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          <Stack.Screen name="duel/[id]" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          {/* Both hold unsaved choices, so a stray swipe can't throw them away. */}
          <Stack.Screen name="edit-profile" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          <Stack.Screen name="character" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          <Stack.Screen name="test/[courseId]" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          {/* A lesson rises over the path and has its own way out (the quit sheet). */}
          <Stack.Screen name="lesson/[courseId]/[lessonId]" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
        </Stack.Protected>
        <Stack.Protected guard={signedIn && gate === 'locked'}>
          <Stack.Screen name="pro" options={{ animation: 'fade', gestureEnabled: false }} />
        </Stack.Protected>
        {/* Open to everyone with an account, plan or not: getting help, learning with friends instead of paying, and leaving. */}
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="help/index" />
          <Stack.Screen name="help/[id]" />
          <Stack.Screen name="help/new" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
          <Stack.Screen name="delete-account" />
          <Stack.Screen name="ambassador" />
        </Stack.Protected>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
        </Stack.Protected>
      </Stack>
      {/* Loads nothing until a lesson has code in it, signed in or not. */}
      <CodeRunnerHost />
      {/* Only the first time on this phone; after that the answer is already saved. */}
      {gate === 'checking' && (
        <View style={styles.checking} accessibilityLabel="Opening Teyro">
          <Tey pose="waving" size={180} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({ checking: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: color.band } });

export default function RootLayout() {
  const [fontsReady, fontError] = useFonts({ Baloo2_800ExtraBold, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold });
  const ready = fontsReady || fontError !== null;

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  return (
    <SafeAreaProvider>
      <SWRConfig
        value={{
          provider: () => deviceCache,
          fetcher: (key: string) => api(key),
          dedupingInterval: 5_000,
          errorRetryCount: 3,
          // "Focus" on a phone is the app coming back to the front.
          initFocus(refresh) {
            const sub = AppState.addEventListener('change', (s) => {
              if (s === 'active') refresh();
            });
            return () => sub.remove();
          },
        }}
      >
        <SessionProvider>
          <StatusBar style="dark" />
          <Screens />
        </SessionProvider>
      </SWRConfig>
    </SafeAreaProvider>
  );
}
