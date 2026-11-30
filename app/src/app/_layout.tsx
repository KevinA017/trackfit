import { DarkTheme, DefaultTheme, ThemeProvider, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/hooks/use-colors';
import { palette, size, typography } from '@/constants/tokens';

const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: palette.light.primary,
    background: palette.light.background,
    card: palette.light.surface,
    text: palette.light.text,
    border: palette.light.border,
    notification: palette.light.primary,
  },
};

const TrackFitDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: palette.dark.primary,
    background: palette.dark.background,
    card: palette.dark.surface,
    text: palette.dark.text,
    border: palette.dark.border,
    notification: palette.dark.primary,
  },
};

export default function RootLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isDark = colors === palette.dark;
  const theme = isDark ? TrackFitDarkTheme : LightTheme;

  return (
    <ThemeProvider value={theme}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            height: size.tabbar + insets.bottom,
            paddingBottom: insets.bottom,
          },
          tabBarLabelStyle: {
            fontSize: typography.label.fontSize,
            lineHeight: typography.label.lineHeight,
            fontWeight: typography.label.fontWeight,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Grabar',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{ ios: 'play.circle', android: 'play_circle', web: 'play_circle' }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="historial"
          options={{
            title: 'Historial',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{ ios: 'clock', android: 'schedule', web: 'schedule' }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="estadisticas"
          options={{
            title: 'Estadísticas',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{ ios: 'chart.bar', android: 'bar_chart', web: 'bar_chart' }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: 'Perfil',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{ ios: 'person', android: 'person', web: 'person' }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}
