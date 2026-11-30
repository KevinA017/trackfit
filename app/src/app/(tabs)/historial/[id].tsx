import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { radius, size, space, typography } from '@/constants/tokens';
import { MetricCard } from '@/components/ui/MetricCard';
import { TypeTag } from '@/components/ui/TypeTag';
import { TrackMap, type LatLng } from '@/components/ui/TrackMap';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  formatDistance,
  formatDuration,
  formatPaceOrSpeed,
  formatElevation,
  formatActivityDate,
  defaultTitle,
  type ActivityType,
} from '@/lib/format';

type Activity = {
  id: string;
  type: ActivityType;
  title: string | null;
  started_at: string;
  distance_m: number;
  duration_s: number;
  avg_speed_ms: number;
  elevation_gain_m: number;
};

type Point = { lat: number; lon: number; seq: number };

export default function DetalleScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [activity, setActivity] = useState<Activity | null>(null);
  const [points, setPoints] = useState<LatLng[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteSheet, setShowDeleteSheet] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    const [actResult, ptsResult] = await Promise.all([
      supabase.from('activities').select('*').eq('id', id).single(),
      supabase.from('activity_points').select('lat, lon, seq').eq('activity_id', id).order('seq'),
    ]);

    setLoading(false);

    if (actResult.error) {
      setError('Algo salió mal. Inténtalo de nuevo.');
      return;
    }

    setActivity(actResult.data as Activity);
    setNewTitle((actResult.data as Activity).title ?? '');
    setPoints((ptsResult.data as Point[]).map((p) => ({ latitude: p.lat, longitude: p.lon })));
  }, [id]);

  useEffect(() => { Promise.resolve().then(() => load()); }, [load]);

  async function handleRename() {
    if (!activity || !newTitle.trim()) return;
    const { error: err } = await supabase
      .from('activities')
      .update({ title: newTitle.trim() })
      .eq('id', id);
    if (!err) {
      setActivity({ ...activity, title: newTitle.trim() });
      setRenaming(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    const { error: err } = await supabase.from('activities').delete().eq('id', id);
    setDeleting(false);
    if (!err) {
      router.back();
    } else {
      setShowDeleteSheet(false);
      setError('Algo salió mal. Inténtalo de nuevo.');
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Atrás" style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.primary as string} />
          </Pressable>
        </View>
        <View style={styles.content}>
          <Skeleton count={3} />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !activity) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Atrás" style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.primary as string} />
          </Pressable>
        </View>
        <ErrorBanner message={error || 'Algo salió mal. Inténtalo de nuevo.'} onRetry={load} />
      </SafeAreaView>
    );
  }

  const displayTitle = activity.title || defaultTitle(activity.type, new Date(activity.started_at));
  const avgSpeedMs = activity.duration_s > 0 ? activity.distance_m / activity.duration_s : 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Atrás" style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color={colors.primary as string} />
        </Pressable>
        {renaming ? (
          <TextInput
            value={newTitle}
            onChangeText={setNewTitle}
            style={[typography.subtitle, styles.titleInput, { color: colors.text }]}
            autoFocus
            onSubmitEditing={handleRename}
            accessibilityLabel="Título de la actividad"
          />
        ) : (
          <Text style={[typography.subtitle, styles.titleText, { color: colors.text }]} numberOfLines={1}>
            {displayTitle}
          </Text>
        )}
        <Pressable
          onPress={() => setShowMenu(!showMenu)}
          accessibilityLabel="Más opciones"
          style={styles.menuBtn}
        >
          <Ionicons name="ellipsis-horizontal" size={22} color={colors.text as string} />
        </Pressable>
      </View>

      {showMenu && (
        <View style={[styles.menu, { backgroundColor: colors.surfaceRaised, borderColor: colors.border }]}>
          <Pressable
            onPress={() => { setRenaming(true); setShowMenu(false); }}
            style={styles.menuItem}
            accessibilityRole="button"
            accessibilityLabel="Renombrar"
          >
            <Ionicons name="create-outline" size={18} color={colors.text as string} />
            <Text style={[typography.body, { color: colors.text }]}>Renombrar</Text>
          </Pressable>
          <Pressable
            onPress={() => { setShowDeleteSheet(true); setShowMenu(false); }}
            style={styles.menuItem}
            accessibilityRole="button"
            accessibilityLabel="Eliminar"
          >
            <Ionicons name="trash-outline" size={18} color={colors.danger as string} />
            <Text style={[typography.body, { color: colors.danger }]}>Eliminar</Text>
          </Pressable>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.content}>
        <TrackMap
          route={points}
          showStartEnd
          style={styles.map}
          accessibilityLabel="Mapa con la ruta completa, inicio y fin"
        />

        <View style={styles.meta}>
          <TypeTag type={activity.type} />
          <Text style={[typography.label, { color: colors.textSecondary }]}>
            {formatActivityDate(new Date(activity.started_at))}
          </Text>
        </View>

        <View style={styles.metrics}>
          <View style={styles.metricsRow}>
            <MetricCard
              label="Distancia"
              value={formatDistance(activity.distance_m).replace(' km', '')}
              unit="km"
              icon="location-outline"
            />
            <MetricCard
              label="Tiempo"
              value={formatDuration(activity.duration_s)}
              icon="timer-outline"
            />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard
              label={activity.type === 'bike' ? 'Velocidad media' : 'Ritmo medio'}
              value={formatPaceOrSpeed(activity.duration_s, activity.distance_m, avgSpeedMs, activity.type).replace(/ .*/, '')}
              unit={activity.type === 'bike' ? 'km/h' : '/km'}
              icon={activity.type === 'bike' ? 'speedometer-outline' : 'trending-up-outline'}
            />
            <MetricCard
              label="Desnivel"
              value={formatElevation(activity.elevation_gain_m).replace(' m', '')}
              unit="m"
              icon="git-commit-outline"
            />
          </View>
        </View>
      </ScrollView>

      <ConfirmSheet
        variant="delete-activity"
        visible={showDeleteSheet}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteSheet(false)}
        loading={deleting}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space[2],
    paddingVertical: space[2],
    borderBottomWidth: 1,
  },
  backBtn: { padding: space[2], minWidth: size.touch, minHeight: size.touch, justifyContent: 'center' },
  titleText: { flex: 1, paddingHorizontal: space[2] },
  titleInput: { flex: 1, paddingHorizontal: space[2] },
  menuBtn: { padding: space[2], minWidth: size.touch, minHeight: size.touch, justifyContent: 'center', alignItems: 'center' },
  menu: {
    position: 'absolute',
    top: 56,
    right: space[4],
    borderRadius: radius.card,
    borderWidth: 1,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    minHeight: size.touch,
  },
  content: { gap: space[4], paddingBottom: space[8] },
  map: { height: 260 },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    paddingHorizontal: space[5],
  },
  metrics: { paddingHorizontal: space[5], gap: space[3] },
  metricsRow: { flexDirection: 'row', gap: space[3] },
});
