import { StyleSheet, Text, View } from 'react-native';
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
  style,
  accessibilityLabel = 'Mapa de la actividad',
}: TrackMapProps) {
  const colors = useColors();
  return (
    <View
      style={[styles.container, style, { backgroundColor: colors.surface }]}
      accessible
      accessibilityLabel={accessibilityLabel}
    >
      <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
        Mapa no disponible en web
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
  },
});
