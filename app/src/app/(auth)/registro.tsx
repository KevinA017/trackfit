import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { Checkbox } from '@/components/ui/Checkbox';
import { Wordmark } from '@/components/ui/Wordmark';

function PasswordIndicator({ password }: { password: string }) {
  const colors = useColors();
  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (password.length === 0) return null;

  return (
    <View style={styles.indicator}>
      {[
        { met: hasLength, label: 'Al menos 8 caracteres' },
        { met: hasUpper, label: 'Una mayúscula' },
        { met: hasNumber, label: 'Un número' },
      ].map(({ met, label }) => (
        <Text
          key={label}
          style={[
            typography.label,
            { color: met ? colors.primary : colors.textSecondary },
          ]}
        >
          {met ? '✓' : '·'} {label}
        </Text>
      ))}
    </View>
  );
}

export default function RegistroScreen() {
  const colors = useColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [consentTerms, setConsentTerms] = useState(false);
  const [consentLocation, setConsentLocation] = useState(false);
  const [consentAge, setConsentAge] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const allConsents = consentTerms && consentLocation && consentAge;
  const canSubmit =
    email.trim().length > 0 &&
    password.length >= 8 &&
    confirmPassword === password &&
    allConsents;

  function getDisabledReason(): string {
    if (!allConsents) return 'Acepta las tres casillas para crear tu cuenta.';
    if (password.length < 8) return 'Usa al menos 8 caracteres en tu contraseña.';
    if (confirmPassword !== password) return 'Las contraseñas no coinciden.';
    return 'Completa todos los campos para crear tu cuenta.';
  }

  async function handleRegister() {
    setEmailError('');
    setPasswordError('');
    setConfirmError('');

    if (password.length < 8) {
      setPasswordError('Usa al menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setConfirmError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          terms_version: '1.0',
          location_consent_version: '1.0',
        },
      },
    });
    setLoading(false);

    if (error) {
      if (error.message.toLowerCase().includes('already registered') || error.message.includes('already')) {
        setEmailError('Ya existe una cuenta con este correo.');
      } else {
        setEmailError('No pudimos crear tu cuenta. Inténtalo de nuevo.');
      }
    }
  }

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
            <Wordmark size={28} />
          </View>

          <View style={styles.form}>
            <TextField
              label="Correo electrónico"
              value={email}
              onChangeText={(t) => { setEmail(t); setEmailError(''); }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={emailError || undefined}
            />
            <View>
              <TextField
                label="Contraseña"
                value={password}
                onChangeText={(t) => { setPassword(t); setPasswordError(''); }}
                secureTextEntry
                autoComplete="new-password"
                error={passwordError || undefined}
              />
              <PasswordIndicator password={password} />
            </View>
            <TextField
              label="Confirmar contraseña"
              value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); setConfirmError(''); }}
              secureTextEntry
              autoComplete="new-password"
              error={confirmError || undefined}
            />
          </View>

          <View style={styles.consents}>
            <Checkbox
              checked={consentTerms}
              onChange={setConsentTerms}
              label="Acepto los Términos de uso y la Política de Privacidad."
            />
            <Checkbox
              checked={consentLocation}
              onChange={setConsentLocation}
              label="Acepto que TrackFit use mi ubicación mientras grabo una actividad y guarde mis datos de actividad física para mostrar mi historial y mis estadísticas."
            />
            <Checkbox
              checked={consentAge}
              onChange={setConsentAge}
              label="Tengo 16 años o más."
            />
          </View>

          <View style={styles.submitSection}>
            <Button
              label="Crear cuenta"
              variant="primary"
              size="lg"
              onPress={handleRegister}
              disabled={!canSubmit || loading}
              loading={loading}
              loadingLabel="Creando cuenta…"
            />
            {!canSubmit && !loading && (
              <Text
                style={[typography.label, styles.disabledReason, { color: colors.textSecondary }]}
                accessibilityLiveRegion="polite"
              >
                {getDisabledReason()}
              </Text>
            )}
          </View>

          <View style={styles.footer}>
            <Text style={[typography.body, { color: colors.textSecondary }]}>
              ¿Ya tienes cuenta?{' '}
            </Text>
            <Link
              href={"/(auth)/login" as any}
              style={[typography.body, { color: colors.primary }]}
            >
              Inicia sesión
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
    gap: space[6],
  },
  header: {
    paddingTop: space[4],
  },
  form: {
    gap: space[4],
  },
  indicator: {
    marginTop: space[1],
    gap: 2,
    paddingLeft: space[1],
  },
  consents: {
    gap: space[3],
  },
  submitSection: {
    gap: space[2],
  },
  disabledReason: {
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    paddingBottom: space[4],
  },
});
