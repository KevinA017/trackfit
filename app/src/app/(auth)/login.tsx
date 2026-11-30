import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { Wordmark } from '@/components/ui/Wordmark';

export default function LoginScreen() {
  const colors = useColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');
    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authError) {
      setError('Correo o contraseña incorrectos.');
    }
  }

  const canSubmit = email.trim().length > 0 && password.length > 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Wordmark size={32} />
            <Text style={[typography.body, styles.tagline, { color: colors.textSecondary }]}>
              Registra tu ruta. Mide tu progreso.
            </Text>
          </View>

          <View style={styles.form}>
            <TextField
              label="Correo electrónico"
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={error && !password ? error : undefined}
            />
            <TextField
              label="Contraseña"
              value={password}
              onChangeText={(t) => { setPassword(t); setError(''); }}
              secureTextEntry
              autoComplete="current-password"
              error={error || undefined}
            />

            {error ? (
              <Text
                style={[typography.label, { color: colors.danger }]}
                accessibilityLiveRegion="polite"
                accessibilityRole="alert"
              >
                {error}
              </Text>
            ) : null}

            <Button
              label="Iniciar sesión"
              variant="primary"
              size="lg"
              onPress={handleLogin}
              disabled={!canSubmit || loading}
              loading={loading}
              loadingLabel="Iniciando sesión…"
            />
          </View>

          <View style={styles.footer}>
            <Text style={[typography.body, { color: colors.textSecondary }]}>
              ¿No tienes cuenta?{' '}
            </Text>
            <Link
              href={"/(auth)/registro" as any}
              style={[typography.body, { color: colors.primary }]}
            >
              Crea una
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    padding: space[5],
    gap: space[8],
    justifyContent: 'center',
  },
  header: {
    gap: space[2],
  },
  tagline: {
    marginTop: space[1],
  },
  form: {
    gap: space[4],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
});
