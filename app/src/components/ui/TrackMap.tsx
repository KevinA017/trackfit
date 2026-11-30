import { useEffect, useRef } from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import MapView, { Polyline, Marker, Circle } from 'react-native-maps';
import { useColors } from '@/hooks/use-colors';

export type LatLng = {
  latitude: number;
  longitude: number;
};

type TrackMapProps = {
  route?: LatLng[];
  currentPosition?: LatLng;
  accuracyMeters?: number;
  showStartEnd?: boolean;
  style?: object;
  accessibilityLabel?: string;
};

export function TrackMap({
  route = [],
  currentPosition,
  accuracyMeters,
  showStartEnd = false,
  style,
  accessibilityLabel = 'Mapa de la actividad',
}: TrackMapProps) {
  const colors = useColors();
  const scheme = useColorScheme();
  const mapRef = useRef<MapView>(null);

  // Follow the user whenever currentPosition updates (preparation + recording).
  useEffect(() => {
    if (!currentPosition) return;
    mapRef.current?.animateToRegion(
      {
        latitude: currentPosition.latitude,
        longitude: currentPosition.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      },
      400,
    );
  }, [currentPosition]);

  const start = route.length > 0 ? route[0] : null;
  const end = route.length > 1 ? route[route.length - 1] : null;

  const initialRegion = currentPosition
    ? {
        latitude: currentPosition.latitude,
        longitude: currentPosition.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : start
      ? {
          latitude: start.latitude,
          longitude: start.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }
      : {
          latitude: 29.1026,
          longitude: -110.9777,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        };

  return (
    <View
      style={[styles.container, style]}
      accessible
      accessibilityLabel={accessibilityLabel}
    >
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
        userInterfaceStyle={scheme === 'dark' ? 'dark' : 'light'}
        showsUserLocation={false}
        showsMyLocationButton={false}
        mapPadding={{ top: 0, right: 0, bottom: 20, left: 0 }}
      >
        {route.length > 1 && (
          <Polyline
            coordinates={route}
            strokeColor={colors.primary}
            strokeWidth={5}
          />
        )}

        {showStartEnd && start && (
          <Marker
            coordinate={start}
            anchor={{ x: 0.5, y: 0.5 }}
            accessibilityLabel="Inicio"
          >
            <View
              style={[
                styles.markerCircle,
                { backgroundColor: colors.primary, borderColor: colors.background },
              ]}
            />
          </Marker>
        )}

        {showStartEnd && end && end !== start && (
          <Marker
            coordinate={end}
            anchor={{ x: 0.5, y: 0.5 }}
            accessibilityLabel="Fin"
          >
            <View
              style={[
                styles.markerSquare,
                { backgroundColor: colors.text, borderColor: colors.background },
              ]}
            />
          </Marker>
        )}

        {currentPosition && (
          <>
            {accuracyMeters && accuracyMeters > 0 && (
              <Circle
                center={currentPosition}
                radius={accuracyMeters}
                strokeColor="transparent"
                fillColor={`${colors.primary}29`}
              />
            )}
            <Marker
              coordinate={currentPosition}
              anchor={{ x: 0.5, y: 0.5 }}
              accessibilityLabel="Posición actual"
            >
              <View
                style={[
                  styles.currentPositionDot,
                  { backgroundColor: colors.primary, borderColor: colors.background },
                ]}
              />
            </Marker>
          </>
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  markerCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
  },
  markerSquare: {
    width: 14,
    height: 14,
    borderRadius: 2,
    borderWidth: 3,
  },
  currentPositionDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
  },
});
