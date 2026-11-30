import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';
import { TypeTag } from './TypeTag';
import {
  formatDistance,
  formatDuration,
  formatActivityDate,
  formatPaceOrSpeed,
  defaultTitle,
  type ActivityType,
} from '@/lib/format';

export type ActivityCardData = {
  id: string;
  type: ActivityType;
  title: string | null;
  startedAt: Date;
  distanceM: number;
  durationS: number;
  avgSpeedMs: number;
};

type ActivityCardProps = {
  activity: ActivityCardData;
  onPress: () => void;
};

export function ActivityCard({ activity, onPress }: ActivityCardProps) {
  const colors = useColors();
  const { type, title, startedAt, distanceM, durationS, avgSpeedMs } = activity;

  const displayTitle = title || defaultTitle(type, startedAt);
  const paceOrSpeed = formatPaceOrSpeed(durationS, distanceM, avgSpeedMs, type);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${displayTitle}, ${formatDistance(distanceM)}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.card,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.header}>
        <TypeTag type={type} />
        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} accessibilityLabel="" />
      </View>
      <Text style={[typography.subtitle, styles.title, { color: colors.text }]} numberOfLines={1}>
        {displayTitle}
      </Text>
      <Text style={[typography.label, { color: colors.textSecondary }]}>
        {formatActivityDate(startedAt)}
      </Text>
      <View style={styles.metrics}>
        <MetricItem label={formatDistance(distanceM)} icon="location-outline" colors={colors} />
        <MetricItem label={formatDuration(durationS)} icon="timer-outline" colors={colors} />
        <MetricItem label={paceOrSpeed} icon={type === 'bike' ? 'speedometer-outline' : 'trending-up-outline'} colors={colors} />
      </View>
    </Pressable>
  );
}

function MetricItem({
  label,
  icon,
  colors,
}: {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.metric}>
      <Ionicons name={icon} size={14} color={colors.textSecondary} accessibilityLabel="" />
      <Text style={[typography.label, { color: colors.textSecondary, fontVariant: ['tabular-nums'] }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: space[4],
    gap: space[1],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    marginTop: space[1],
  },
  metrics: {
    flexDirection: 'row',
    gap: space[4],
    marginTop: space[2],
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
