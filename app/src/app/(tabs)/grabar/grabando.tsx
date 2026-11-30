import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Location from 'expo-location';

import { useColors } from '@/hooks/use-colors';
import { useHideTabBar } from '@/hooks/use-hide-tab-bar';
import { space, typography, tabularNums } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { TrackMap, type LatLng } from '@/components/ui/TrackMap';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { useRecordingStore } from '@/stores/recording-store';
import { formatDuration, formatDistance, formatPace, formatSpeed, formatElevation } from '@/lib/format';

export default function GrabandoScreen() {
  const colors = useColors();
  useHideTabBar();

  const {
    status,
    activityType,
    points,
    elapsedSeconds,
    distanceMeters,
    elevationGainMeters,
    currentSpeedMs,
    currentAccuracyMeters,
    addPoint,
    tick,
    pauseRecording,
    resumeRecording,
  } = useRecordingStore();

  const [gpsWeak, setGpsWeak] = useState(false);
  const [showFinishSheet, setShowFinishSheet] = useState(false);
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => tick(), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [tick]);

  useEffect(() => {
    let mounted = true;
    async function startWatch() {
      watchRef.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 2000, distanceInterval: 3 },
        (loc) => {
          if (!mounted) return;
          const acc = loc.coords.accuracy ?? null;
          setGpsWeak(acc !== null && acc > 50);
          addPoint({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            altitude: loc.coords.altitude,
            timestamp: loc.timestamp,
            accuracy: acc,
          });
        }
      );
    }
    startWatch();
    return () => {
      mounted = false;
      watchRef.current?.remove();
    };
  }, [addPoint]);

  const route: LatLng[] = points.map((p) => ({ latitude: p.latitude, longitude: p.longitude }));
  const currentPos = points.length > 0 ? { latitude: points[points.length - 1].latitude, longitude: points[points.length - 1].longitude } : undefined;

  const paused = status === 'paused';

  function handleFinish() {
    router.replace('/(tabs)/grabar/resumen' as any);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TrackMap
        route={route}
        currentPosition={currentPos}
        accuracyMeters={currentAccuracyMeters ?? undefined}
        style={styles.map}
        accessibilityLabel="Mapa con la ruta trazada en vivo"
      />

      {gpsWeak && !paused && (
        <View style={styles.bannerOverlay}>
          <ErrorBanner variant="warning" message="Señal GPS débil. Seguimos intentando." />
        </View>
      )}

      {paused && (
        <View style={[styles.pausedBanner, { backgroundColor: colors.border }]}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>Pausada</Text>
        </View>
      )}

      <SafeAreaView edges={['bottom']} style={styles.panel}>
        <View style={[styles.panelContent, { backgroundColor: colors.surfaceRaised }]}>
          <View style={styles.metricsRow}>
            <MetricBig
              value={formatDuration(elapsedSeconds)}
              label="Tiempo"
              colors={colors}
              dimmed={paused}
            />
            <MetricBig
              value={formatDistance(distanceMeters)}
              label="Distancia"
              colors={colors}
              dimmed={paused}
            />
          </View>
          <View style={styles.metricsSecondRow}>
            <MetricSmall
              value={activityType === 'bike'
                ? formatSpeed(currentSpeedMs)
                : formatPace(elapsedSeconds, distanceMeters)}
              label={activityType === 'bike' ? 'Velocidad' : 'Ritmo'}
              colors={colors}
              dimmed={paused}
            />
            <MetricSmall
              value={formatElevation(elevationGainMeters)}
              label="Desnivel"
              colors={colors}
              dimmed={paused}
            />
          </View>

          <View style={styles.buttons}>
            {paused ? (
              <Button label="Reanudar" variant="primary" size="lg" onPress={() => resumeRecording()} />
            ) : (
              <Button label="Pausar" variant="secondary" size="lg" onPress={() => pauseRecording()} />
            )}
            <Button
              label="Finalizar"
              variant="destructive"
              size="lg"
              onPress={() => setShowFinishSheet(true)}
            />
          </View>
        </View>
      </SafeAreaView>

      <ConfirmSheet
        variant="finish"
        visible={showFinishSheet}
        onConfirm={handleFinish}
        onCancel={() => setShowFinishSheet(false)}
      />
    </View>
  );
}

function MetricBig({
  value,
  label,
  colors,
  dimmed,
}: {
  value: string;
  label: string;
  colors: ReturnType<typeof useColors>;
  dimmed: boolean;
}) {
  return (
    <View style={metricStyles.bigWrap}>
      <Text style={[typography.metric, tabularNums, { color: dimmed ? colors.textSecondary : colors.text }]}>
        {value}
      </Text>
      <Text style={[typography.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

function MetricSmall({
  value,
  label,
  colors,
  dimmed,
}: {
  value: string;
  label: string;
  colors: ReturnType<typeof useColors>;
  dimmed: boolean;
}) {
  return (
    <View style={metricStyles.smallWrap}>
      <Text style={[typography.metricCard, tabularNums, { color: dimmed ? colors.textSecondary : colors.text }]}>
        {value}
      </Text>
      <Text style={[typography.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  bannerOverlay: {
    position: 'absolute',
    top: 60,
    left: space[5],
    right: space[5],
  },
  pausedBanner: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
    paddingHorizontal: space[4],
    paddingVertical: space[1],
    borderRadius: 999,
  },
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  panelContent: {
    padding: space[5],
    gap: space[4],
    paddingBottom: space[6],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: space[8],
  },
  metricsSecondRow: {
    flexDirection: 'row',
    gap: space[8],
  },
  buttons: {
    flexDirection: 'row',
    gap: space[3],
  },
});

const metricStyles = StyleSheet.create({
  bigWrap: { gap: 2 },
  smallWrap: { gap: 2 },
});
