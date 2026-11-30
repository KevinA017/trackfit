import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';
import type { ActivityType } from '@/lib/format';

type TypeTagProps = {
  type: ActivityType;
};

const TYPE_CONFIG = {
  run: { label: 'Correr', icon: 'fitness-outline' as const },
  walk: { label: 'Caminar', icon: 'walk-outline' as const },
  bike: { label: 'Bici', icon: 'bicycle-outline' as const },
} satisfies Record<ActivityType, { label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }>;

export function TypeTag({ type }: TypeTagProps) {
  const colors = useColors();
  const config = TYPE_CONFIG[type];

  const bgColor = type === 'run' ? colors.typeRunSoft : type === 'walk' ? colors.typeWalkSoft : colors.typeBikeSoft;
  const fgColor = type === 'run' ? colors.typeRun : type === 'walk' ? colors.typeWalk : colors.typeBike;

  return (
    <View style={[styles.container, { backgroundColor: bgColor, borderRadius: radius.pill }]}>
      <Ionicons
        name={config.icon}
        size={16}
        color={fgColor}
        accessibilityLabel=""
      />
      <Text style={[typography.label, styles.label, { color: fgColor }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingHorizontal: space[2],
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
});
