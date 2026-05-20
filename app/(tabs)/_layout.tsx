import { Tabs } from 'expo-router';
import { BarChart3, Bot, Gauge } from 'lucide-react-native';

import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { palette } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: palette.background },
        headerShown: useClientOnlyValue(false, true),
        headerTintColor: palette.text,
        sceneStyle: { backgroundColor: palette.background },
        tabBarActiveTintColor: palette.neon,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          backgroundColor: 'rgba(5,7,12,0.96)',
          borderTopColor: palette.border,
          height: 82,
          paddingBottom: 22,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '800',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Gauge color={color} size={24} strokeWidth={2.5} />,
        }}
      />
      <Tabs.Screen
        name="scanner"
        options={{
          title: 'AI Scanner',
          tabBarIcon: ({ color }) => <Bot color={color} size={24} strokeWidth={2.5} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color }) => <BarChart3 color={color} size={24} strokeWidth={2.5} />,
        }}
      />
    </Tabs>
  );
}
