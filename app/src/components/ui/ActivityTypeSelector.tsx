import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, size, space, typography } from '@/constants/tokens';
import type { ActivityType } from '@/lib/format';

type FilterType = ActivityType | 'all';

type Option = {
  value: FilterType;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
};

const OPTIONS: Option[] = [
  { value: 'run', label: 'Correr', icon: 'fitness-outline' },
  { value: 'walk', label: 'Caminar', icon: 'walk-outline' },
  { value: 'bike', label: 'Bici', icon: 'bicycle-outline' },
];

const OPTIONS_WITH_ALL: Option[] = [
  { value: 'all', label: 'Todas', icon: 'stats-chart-outline' },
  ...OPTIONS,
];

type ActivityTypeSelectorProps = {
  value: FilterType;
  onChange: (value: FilterType) => void;
  showAll?: boolean;
};

export function ActivityTypeSelector({ value, onChange, showAll = false }: ActivityTypeSelectorProps) {
  const colors = useColors();
  const options = showAll ? OPTIONS_WITH_ALL : OPTIONS;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        const isAll = opt.value === 'all';

        const bgColor = selected
          ? colors.primarySoft
          : colors.surfaceRaised;
        const fgColor = selected
          ? colors.primary
          : isAll
            ? colors.textSecondary
            : opt.value === 'run'
              ? colors.typeRun
              : opt.value === 'walk'
                ? colors.typeWalk
                : colors.typeBike;
        const iconBgColor = !selected && !isAll
          ? opt.value === 'run'
            ? colors.typeRunSoft
            : opt.value === 'walk'
              ? colors.typeWalkSoft
              : colors.typeBikeSoft
          : 'transparent';

        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={opt.label}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: bgColor,
                borderColor: selected ? colors.primary : colors.border,
                borderWidth: selected ? 2 : 1,
                opacity: pressed ? 0.7 : 1,
                minHeight: size.touch,
              },
            ]}
          >
            <View style={[styles.iconWrap, { backgroundColor: iconBgColor, borderRadius: radius.pill }]}>
              <Ionicons name={opt.icon} size={18} color={fgColor} accessibilityLabel="" />
            </View>
            <Text style={[typography.label, { color: fgColor, fontWeight: '600' }]}>{opt.label}</Text>
            {selected && (
              <Ionicons name="checkmark" size={16} color={colors.primary} accessibilityLabel="" />
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: space[2],
    paddingVertical: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingHorizontal: space[3],
    height: 40,
    borderRadius: radius.pill,
  },
  iconWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
