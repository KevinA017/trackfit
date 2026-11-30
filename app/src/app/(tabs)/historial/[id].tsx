import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import { useColors } from '@/hooks/use-colors';
import { space, typography } from '@/constants/tokens';

export default function DetalleScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[typography.title, { color: colors.text }]}>Detalle</Text>
        <Text style={[typography.body, { color: colors.textSecondary }]}>{id}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: space[5] },
});
