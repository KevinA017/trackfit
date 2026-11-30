import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { useColors } from '@/hooks/use-colors';
import { useHideTabBar } from '@/hooks/use-hide-tab-bar';
import { radius, space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { MetricCard } from '@/components/ui/MetricCard';
import { TrackMap, type LatLng } from '@/components/ui/TrackMap';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { useRecordingStore } from '@/stores/recording-store';
import { supabase } from '@/lib/supabase';
import {
  formatDistance,
  formatDuration,
  formatPace,
  formatSpeed,
  formatElevation,
  defaultTitle,
} from '@/lib/format';

export default function ResumenScreen() {
  const colors = useColors();
  useHideTabBar();

  const { activityType, startedAt, points, elapsedSeconds, distanceMeters, elevationGainMeters, reset } =
    useRecordingStore();

  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [showDiscardSheet, setShowDiscardSheet] = useState(false);

  const route: LatLng[] = points.map((p) => ({ latitude: p.latitude, longitude: p.longitude }));
  const avgSpeedMs = elapsedSeconds > 0 ? distanceMeters / elapsedSeconds : 0;

  async function handleGuardar() {
    setSaveError('');
    setLoading(true);

    const activityPoints = points.map((p, i) => ({
      seq: i + 1,
      lat: p.latitude,
      lon: p.longitude,
      altitude_m: p.altitude,
      recorded_at: new Date(p.timestamp).toISOString(),
      accuracy_m: p.accuracy,
    }));

    const displayTitle = title.trim() || defaultTitle(activityType, startedAt ?? new Date());

    const { error } = await supabase.rpc('save_activity', {
      p_type: activityType,
      p_title: displayTitle,
      p_started_at: startedAt?.toISOString() ?? new Date().toISOString(),
      p_duration_s: Math.round(elapsedSeconds),
      p_distance_m: Math.round(distanceMeters),
      p_elevation_gain_m: Math.round(elevationGainMeters),
      p_avg_speed_ms: avgSpeedMs,
      p_points: activityPoints,
    });

    setLoading(false);

    if (error) {
      setSaveError('No pudimos guardar la actividad. Tu ruta sigue aquí.');
    } else {
      reset();
      router.replace('/(tabs)/historial' as any);
    }
  }

  function handleDiscard() {
    reset();
    router.replace('/(tabs)/grabar' as any);
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TrackMap
          route={route}
          showStartEnd
          style={styles.map}
          accessibilityLabel="Mapa con la ruta completa, inicio y fin"
        />

        {saveError ? (
          <ErrorBanner
            message={saveError}
            onRetry={handleGuardar}
          />
        ) : null}

        <View style={styles.metrics}>
          <View style={styles.metricsRow}>
            <MetricCard
              label="Distancia"
              value={formatDistance(distanceMeters).replace(' km', '')}
              unit="km"
              icon="location-outline"
            />
            <MetricCard
              label="Tiempo"
              value={formatDuration(elapsedSeconds)}
              icon="timer-outline"
            />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard
              label={activityType === 'bike' ? 'Velocidad media' : 'Ritmo medio'}
              value={activityType === 'bike'
                ? formatSpeed(avgSpeedMs).replace(' km/h', '')
                : formatPace(elapsedSeconds, distanceMeters).replace(' /km', '')}
              unit={activityType === 'bike' ? 'km/h' : '/km'}
              icon={activityType === 'bike' ? 'speedometer-outline' : 'trending-up-outline'}
            />
            <MetricCard
              label="Desnivel"
              value={formatElevation(elevationGainMeters).replace(' m', '')}
              unit="m"
              icon="git-commit-outline"
            />
          </View>
        </View>

        <View style={styles.titleSection}>
          <Text style={[typography.label, { color: colors.text }]}>Título (opcional)</Text>
          <View style={[styles.titleInput, { backgroundColor: colors.surface, borderColor: colors.borderStrong }]}>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder={defaultTitle(activityType, startedAt ?? new Date())}
              placeholderTextColor={colors.textSecondary}
              style={[typography.body, { color: colors.text, flex: 1 }]}
              maxLength={80}
              accessibilityLabel="Título de la actividad"
            />
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            label="Guardar actividad"
            variant="primary"
            size="lg"
            onPress={handleGuardar}
            loading={loading}
            loadingLabel="Guardando…"
            disabled={loading}
          />
          <Button
            label="Descartar"
            variant="danger-text"
            size="md"
            onPress={() => setShowDiscardSheet(true)}
            disabled={loading}
          />
        </View>
      </ScrollView>

      <ConfirmSheet
        variant="discard"
        visible={showDiscardSheet}
        onConfirm={handleDiscard}
        onCancel={() => setShowDiscardSheet(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flexGrow: 1, gap: space[4] },
  map: { height: 260 },
  metrics: { paddingHorizontal: space[5], gap: space[3] },
  metricsRow: { flexDirection: 'row', gap: space[3] },
  titleSection: { paddingHorizontal: space[5], gap: space[1] },
  titleInput: {
    height: 52,
    borderRadius: radius.field,
    borderWidth: 1,
    paddingHorizontal: space[4],
    flexDirection: 'row',
    alignItems: 'center',
  },
  actions: { paddingHorizontal: space[5], paddingBottom: space[6], gap: space[2] },
});
