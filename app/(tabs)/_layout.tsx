import { Ionicons } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import useTheme from '../../hooks/useTheme';

export default function TabLayout() {
  const {colors} = useTheme();

  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        height: 90,
        paddingBottom: 30,
        paddingTop: 10
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: "600"
      },
      headerShown: false
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Todos',
          tabBarIcon: ({ color, size}) => <Ionicons size={size} name="flash-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Ionicons size={size} name="settings" color={color} />,
        }}
      />

    </Tabs>
  );
}