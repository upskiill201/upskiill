import { Tabs } from 'expo-router/js-tabs';
import { TabBar } from '~/components/TabBar';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, animation: 'shift' }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="quests" />
      <Tabs.Screen name="leagues" />
      <Tabs.Screen name="friends" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}
