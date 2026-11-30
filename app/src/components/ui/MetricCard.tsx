import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';

type MetricCardProps = {
  label: string;
  value: string;
  unit?: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  accessibilityLabel?: string;
};

export function MetricCard({ label, value, unit, icon, accessibilityLabel }: MetricCardProps) {
  const colors = useColors();

  return (
    <View
      style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.card }]}
      accessible
      accessibilityLabel={accessibilityLabel ?? `${label}: ${value}${unit ? ' ' + unit : ''}`}
    >
      <View style={styles.labelRow}>
        <Ionicons name={icon} size={16} color={colors.textSecondary} accessibilityLabel="" />
        <Text style={[typography.label, { color: colors.textSecondary }]}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={[typography.metricCard, { color: colors.text }]}>{value}</Text>
        {unit ? (
          <Text style={[styles.unit, { color: colors.textSecondary }]}>{unit}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: space[4],
    gap: space[1],
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  unit: {
    fontSize: 15,
    lineHeight: 20,
  },
});
