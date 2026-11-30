import { useCallback, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import * as Location from 'expo-location';

import { useColors } from '@/hooks/use-colors';
import { space } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import { ActivityTypeSelector } from '@/components/ui/ActivityTypeSelector';
import { GpsIndicator, type GpsStatus } from '@/components/ui/GpsIndicator';
import { TrackMap, type LatLng } from '@/components/ui/TrackMap';
import { useRecordingStore } from '@/stores/recording-store';
import type { ActivityType } from '@/lib/format';

export default function GrabarScreen() {
  const colors = useColors();
  const { activityType, setActivityType, startRecording } = useRecordingStore();
  const [currentPosition, setCurrentPosition] = useState<LatLng | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>('searching');
  const watchRef = useRef<Location.LocationSubscription | null>(null);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;

      async function startWatch() {
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status !== 'granted') {
          router.push('/(tabs)/grabar/permiso' as any);
          return;
        }

        watchRef.current = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 2000, distanceInterval: 5 },
          (loc) => {
            if (!mounted) return;
            const acc = loc.coords.accuracy ?? null;
            setCurrentPosition({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
            setAccuracy(acc);
            if (acc === null || acc <= 50) setGpsStatus('good');
            else setGpsStatus('weak');
          }
        );
      }

      setGpsStatus('searching');
      setCurrentPosition(null);
      startWatch();

      return () => {
        mounted = false;
        watchRef.current?.remove();
        watchRef.current = null;
      };
    }, [])
  );

  async function handleIniciar() {
    const { status } = await Location.getForegroundPermissionsAsync();
    if (status !== 'granted') {
      router.push('/(tabs)/grabar/permiso' as any);
      return;
    }
    startRecording();
    router.push('/(tabs)/grabar/grabando' as any);
  }

  const hasPosition = currentPosition !== null;
  const startDisabled = !hasPosition || gpsStatus === 'searching';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TrackMap
        currentPosition={currentPosition ?? undefined}
        accuracyMeters={accuracy ?? undefined}
        style={styles.map}
        accessibilityLabel="Mapa con tu posición actual"
      />

      <View style={[styles.gpsOverlay]}>
        <GpsIndicator status={gpsStatus} />
      </View>

      <SafeAreaView edges={['bottom']} style={styles.panel}>
        <View style={[styles.panelContent, { backgroundColor: colors.background }]}>
          <ActivityTypeSelector
            value={activityType}
            onChange={(v) => setActivityType(v as ActivityType)}
          />
          <Button
            label={startDisabled ? 'Buscando señal GPS…' : 'Iniciar'}
            variant="primary"
            size="lg"
            onPress={handleIniciar}
            disabled={startDisabled}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: {
    flex: 1,
  },
  gpsOverlay: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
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
  },
});
