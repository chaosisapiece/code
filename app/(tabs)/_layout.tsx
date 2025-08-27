import { Tabs } from 'expo-router';
import { Chrome as Home, Settings, CreditCard as Edit } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a365d',
          borderTopColor: '#2d3748',
        },
        tabBarActiveTintColor: '#63b3ed',
        tabBarInactiveTintColor: '#a0aec0',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Game',
          tabBarIcon: ({ size, color }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="editor"
        options={{
          title: 'Board Editor',
          tabBarIcon: ({ size, color }) => (
            <Edit size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ size, color }) => (
            <Settings size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}