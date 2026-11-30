import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColors } from '@/hooks/use-colors';
import { useHideTabBar } from '@/hooks/use-hide-tab-bar';
import { space, typography } from '@/constants/tokens';

export default function GrabandoScreen() {
  const colors = useColors();
  useHideTabBar();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[typography.title, { color: colors.text }]}>Grabando</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: space[5] },
});
