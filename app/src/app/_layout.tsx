import { useEffect, useState } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider, Stack, router, useSegments } from 'expo-router';
import type { Session } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { palette } from '@/constants/tokens';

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

function useAuthRedirect(session: Session | null, loaded: boolean) {
  const segments = useSegments();
  useEffect(() => {
    if (!loaded) return;
    const inAuth = (segments as string[])[0] === '(auth)';
    if (!session && !inAuth) {
      router.replace('/(auth)/login' as any);
    } else if (session && inAuth) {
      router.replace('/(tabs)/grabar' as any);
    }
  }, [session, loaded, segments]);
}

export default function RootLayout() {
  const colors = useColors();
  const isDark = colors === palette.dark;
  const theme = isDark ? TrackFitDarkTheme : LightTheme;

  const [session, setSession] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoaded(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  useAuthRedirect(session, loaded);

  return (
    <ThemeProvider value={theme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ThemeProvider>
  );
}
