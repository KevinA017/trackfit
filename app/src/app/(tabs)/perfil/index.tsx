import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatMemberSince, formatConsentDate } from '@/lib/format';

type Profile = {
  username: string | null;
  avatar_url: string | null;
  created_at: string;
};

type Stats = { count: number; distanceM: number };

type Consent = { kind: string; version: string; accepted_at: string };

function Avatar({ username, colors }: { username: string | null; colors: ReturnType<typeof useColors> }) {
  const initials = username ? username.slice(0, 2).toUpperCase() : '??';
  return (
    <View
      style={[avatarStyles.circle, { backgroundColor: colors.primarySoft }]}
      accessible
      accessibilityLabel={`Foto de perfil: ${username ?? 'Sin nombre de usuario'}`}
    >
      <Text style={[typography.subtitle, { color: colors.primary, fontSize: 28 }]}>{initials}</Text>
    </View>
  );
}

const avatarStyles = StyleSheet.create({
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default function PerfilScreen() {
  const colors = useColors();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState('');
  const [stats, setStats] = useState<Stats>({ count: 0, distanceM: 0 });
  const [consents, setConsents] = useState<Consent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSignOutSheet, setShowSignOutSheet] = useState(false);
  const [showDeleteSheet, setShowDeleteSheet] = useState(false);
  const [signOutLoading, setSignOutLoading] = useState(false);

  async function loadProfile() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    setEmail(user.email ?? '');

    const [profResult, statsResult, consentResult] = await Promise.all([
      supabase.from('profiles').select('username, avatar_url, created_at').eq('id', user.id).single(),
      supabase.from('activities').select('id, distance_m').eq('user_id', user.id),
      supabase.from('consents').select('kind, version, accepted_at').eq('user_id', user.id),
    ]);

    setLoading(false);

    if (profResult.data) setProfile(profResult.data as Profile);
    if (statsResult.data) {
      setStats({
        count: statsResult.data.length,
        distanceM: statsResult.data.reduce((s, a) => s + (a.distance_m ?? 0), 0),
      });
    }
    if (consentResult.data) setConsents(consentResult.data as Consent[]);
  }

  useEffect(() => { Promise.resolve().then(() => loadProfile()); }, []);

  async function handleSignOut() {
    setSignOutLoading(true);
    await supabase.auth.signOut();
    setSignOutLoading(false);
  }

  function handleDeleteAccount() {
    setShowDeleteSheet(false);
  }

  const termsConsent = consents.find((c) => c.kind === 'terms');
  const locationConsent = consents.find((c) => c.kind === 'location_activity');

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Perfil</Text>
        </View>
        <View style={{ padding: space[5] }}>
          <Skeleton count={3} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Perfil</Text>
        </View>

        <View style={styles.profileSection}>
          <Avatar username={profile?.username ?? null} colors={colors} />
          {profile?.username ? (
            <Text style={[typography.subtitle, { color: colors.text }]}>{profile.username}</Text>
          ) : (
            <Pressable
              onPress={() => router.push('/(tabs)/perfil/editar' as any)}
              accessibilityRole="button"
              accessibilityLabel="Agregar nombre de usuario"
            >
              <Text style={[typography.body, { color: colors.primary }]}>Agregar nombre de usuario</Text>
            </Pressable>
          )}
          <Text style={[typography.body, { color: colors.textSecondary }]}>{email}</Text>
        </View>

        <View style={[styles.statsRow, { backgroundColor: colors.surface, borderRadius: radius.card }]}>
          <StatItem label="Actividades" value={String(stats.count)} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <StatItem
            label="Distancia total"
            value={`${(stats.distanceM / 1000).toFixed(1)} km`}
            colors={colors}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <StatItem
            label="Miembro desde"
            value={profile ? formatMemberSince(new Date(profile.created_at)) : '—'}
            colors={colors}
          />
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderRadius: radius.card }]}>
          <Text style={[typography.subtitle, styles.sectionTitle, { color: colors.text }]}>Privacidad</Text>
          <ConsentRow
            label="Términos y Política de Privacidad"
            version="v1.0"
            date={termsConsent ? formatConsentDate(new Date(termsConsent.accepted_at)) : '—'}
            colors={colors}
          />
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <ConsentRow
            label="Ubicación y actividad física"
            version="v1.0"
            date={locationConsent ? formatConsentDate(new Date(locationConsent.accepted_at)) : '—'}
            colors={colors}
          />
        </View>

        <View style={styles.actions}>
          <Button
            label="Editar perfil"
            variant="secondary"
            size="lg"
            icon={<Ionicons name="create-outline" size={18} color={colors.text as string} />}
            onPress={() => router.push('/(tabs)/perfil/editar' as any)}
          />
          <Button
            label="Cerrar sesión"
            variant="text"
            size="md"
            icon={<Ionicons name="log-out-outline" size={18} color={colors.textSecondary as string} />}
            onPress={() => setShowSignOutSheet(true)}
          />
        </View>

        <View style={styles.dangerZone}>
          <Button
            label="Eliminar cuenta"
            variant="danger-text"
            size="md"
            onPress={() => setShowDeleteSheet(true)}
          />
        </View>
      </ScrollView>

      <ConfirmSheet
        variant="sign-out"
        visible={showSignOutSheet}
        onConfirm={handleSignOut}
        onCancel={() => setShowSignOutSheet(false)}
        loading={signOutLoading}
      />

      <ConfirmSheet
        variant="delete-account"
        visible={showDeleteSheet}
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteSheet(false)}
      />
    </SafeAreaView>
  );
}

function StatItem({ label, value, colors }: { label: string; value: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={statStyles.item}>
      <Text style={[typography.metricCard, { color: colors.text, fontSize: 18 }]}>{value}</Text>
      <Text style={[typography.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

function ConsentRow({
  label, version, date, colors,
}: { label: string; version: string; date: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={consentStyles.row}>
      <Ionicons name="shield-checkmark-outline" size={18} color={colors.primary as string} accessibilityLabel="" />
      <View style={consentStyles.text}>
        <Text style={[typography.body, { color: colors.text }]}>{label}</Text>
        <Text style={[typography.label, { color: colors.textSecondary }]}>{version} · {date}</Text>
      </View>
    </View>
  );
}

const statStyles = StyleSheet.create({
  item: { flex: 1, alignItems: 'center', gap: 2 },
});

const consentStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: space[3], paddingVertical: space[2] },
  text: { flex: 1 },
});

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { gap: space[4], paddingBottom: space[8] },
  header: {
    paddingHorizontal: space[5],
    paddingTop: space[4],
  },
  profileSection: {
    paddingHorizontal: space[5],
    gap: space[2],
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: space[5],
    padding: space[4],
  },
  divider: { width: 1, marginHorizontal: space[2] },
  section: {
    marginHorizontal: space[5],
    padding: space[4],
  },
  sectionTitle: { marginBottom: space[2] },
  separator: { height: 1, marginVertical: space[1] },
  actions: {
    paddingHorizontal: space[5],
    gap: space[2],
  },
  dangerZone: {
    paddingHorizontal: space[5],
    alignItems: 'center',
  },
});
