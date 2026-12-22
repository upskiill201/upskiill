import { Tabs } from 'expo-router/js-tabs';
import { TabBar } from '~/components/TabBar';
import { StillWhenHidden } from '~/lib/still';

export default function TabsLayout() {
  // Android's back button: any tab goes to the map first, and only the map leaves the app.
  return (
    <Tabs
      backBehavior="firstRoute"
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, animation: 'shift' }}
      screenLayout={({ children }) => <StillWhenHidden>{children}</StillWhenHidden>}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="quests" />
      <Tabs.Screen name="leagues" />
      <Tabs.Screen name="friends" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}
