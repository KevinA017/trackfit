import { Tabs } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useColors } from '@/hooks/use-colors';
import { size, space, typography } from '@/constants/tokens';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function TabIcon({ name, color }: { name: IconName; color: any }) {
  return <Ionicons name={name} size={22} color={color} />;
}

export default function TabsLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary as string,
        tabBarInactiveTintColor: colors.textSecondary as string,
        tabBarStyle: {
          backgroundColor: colors.surface as string,
          borderTopColor: colors.border as string,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: size.tabbar + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: space[2],
        },
        tabBarLabelStyle: {
          ...typography.label,
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="grabar"
        options={{
          title: 'Grabar',
          tabBarIcon: ({ color }) => (
            <TabIcon name={Platform.OS === 'ios' ? 'location-outline' : 'location-outline'} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="historial"
        options={{
          title: 'Historial',
          tabBarIcon: ({ color }) => <TabIcon name="time-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="estadisticas"
        options={{
          title: 'Estadísticas',
          tabBarIcon: ({ color }) => <TabIcon name="stats-chart-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <TabIcon name="person-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}
