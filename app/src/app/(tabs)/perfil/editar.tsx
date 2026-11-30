import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { size, space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { Skeleton } from '@/components/ui/Skeleton';

export default function EditarPerfilScreen() {
  const colors = useColors();
  const [username, setUsername] = useState('');
  const [originalUsername, setOriginalUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function loadProfile() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    const { data } = await supabase.from('profiles').select('username').eq('id', user.id).single();
    setLoading(false);
    if (data?.username) {
      setUsername(data.username);
      setOriginalUsername(data.username);
    }
  }

  useEffect(() => { Promise.resolve().then(() => loadProfile()); }, []);

  async function handleSave() {
    setError('');
    const trimmed = username.trim();

    if (trimmed.length > 0 && (trimmed.length < 3 || trimmed.length > 30)) {
      setError('El nombre debe tener entre 3 y 30 caracteres.');
      return;
    }

    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setSaving(false); return; }

    const { error: err } = await supabase
      .from('profiles')
      .update({ username: trimmed || null })
      .eq('id', user.id);

    setSaving(false);

    if (err) {
      if (err.code === '23505' || err.message.includes('unique')) {
        setError('Ese nombre ya está en uso.');
      } else {
        setError('No pudimos guardar los cambios. Inténtalo de nuevo.');
      }
    } else {
      router.back();
    }
  }

  const hasChanges = username.trim() !== originalUsername;

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Cancelar" style={styles.headerBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.primary as string} />
          </Pressable>
          <Text style={[typography.subtitle, { color: colors.text }]}>Editar perfil</Text>
          <View style={styles.headerBtn} />
        </View>
        <View style={{ padding: space[5] }}>
          <Skeleton count={1} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Cancelar"
          style={styles.headerBtn}
        >
          <Ionicons name="chevron-back" size={22} color={colors.primary as string} />
        </Pressable>
        <Text style={[typography.subtitle, { color: colors.text }]}>Editar perfil</Text>
        <View style={styles.headerBtn} />
      </View>

      <View style={styles.form}>
        <TextField
          label="Nombre de usuario (opcional)"
          value={username}
          onChangeText={(t) => { setUsername(t); setError(''); }}
          autoCapitalize="none"
          autoComplete="username"
          error={error || undefined}
          help="De 3 a 30 caracteres."
          optional
        />

        <Button
          label="Guardar"
          variant="primary"
          size="lg"
          onPress={handleSave}
          disabled={!hasChanges || saving}
          loading={saving}
          loadingLabel="Guardando…"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space[2],
    paddingVertical: space[2],
    borderBottomWidth: 1,
  },
  headerBtn: {
    minWidth: size.touch,
    minHeight: size.touch,
    justifyContent: 'center',
    padding: space[2],
  },
  form: {
    padding: space[5],
    gap: space[4],
  },
});
