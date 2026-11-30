import { Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Location from 'expo-location';

import { useColors } from '@/hooks/use-colors';
import { useHideTabBar } from '@/hooks/use-hide-tab-bar';
import { space, typography } from '@/constants/tokens';
import { Button } from '@/components/ui/Button';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  denied?: boolean;
};

export default function PermisoScreen({ denied = false }: Props) {
  const colors = useColors();
  useHideTabBar();

  async function handleContinuar() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      router.back();
    } else {
      router.setParams({ denied: 'true' });
    }
  }

  function handleAbrirAjustes() {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  }

  if (denied) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: colors.dangerSoft }]}>
            <Ionicons name="location-outline" size={40} color={colors.danger} accessibilityLabel="" />
          </View>
          <Text style={[typography.subtitle, styles.title, { color: colors.text }]}>
            Sin acceso a tu ubicación
          </Text>
          <Text style={[typography.body, styles.body, { color: colors.textSecondary }]}>
            Actívalo en Ajustes para poder grabar tus actividades.
          </Text>
          <View style={styles.buttons}>
            <Button label="Abrir ajustes" variant="primary" size="lg" onPress={handleAbrirAjustes} />
            <Button label="Ahora no" variant="text" size="md" onPress={() => router.back()} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primarySoft }]}>
          <Ionicons name="locate-outline" size={40} color={colors.primary} accessibilityLabel="" />
        </View>
        <Text style={[typography.subtitle, styles.title, { color: colors.text }]}>
          TrackFit necesita tu ubicación
        </Text>
        <Text style={[typography.body, styles.body, { color: colors.textSecondary }]}>
          La usamos solo mientras grabas una actividad, con la app abierta, para dibujar tu ruta y calcular distancia y ritmo.{'\n\n'}Los mapas los muestran {Platform.OS === 'ios' ? 'Apple Maps' : 'Google Maps'}, que reciben la zona del mapa que estás viendo.
        </Text>
        <View style={styles.locationBadge}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} accessibilityLabel="" />
          <Text style={[typography.label, { color: colors.primary }]}>Solo mientras grabas</Text>
        </View>
        <View style={styles.buttons}>
          <Button label="Continuar" variant="primary" size="lg" onPress={handleContinuar} />
          <Button label="Ahora no" variant="text" size="md" onPress={() => router.back()} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    flex: 1,
    padding: space[5],
    gap: space[4],
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space[2],
  },
  title: { textAlign: 'center' },
  body: { textAlign: 'center' },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
  },
  buttons: {
    width: '100%',
    gap: space[2],
    marginTop: space[4],
  },
});
