import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { radius, typography } from '@/constants/tokens';

export type Period = 'week' | 'month' | 'total';

const SEGMENTS: { value: Period; label: string }[] = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'total', label: 'Total' },
];

type SegmentedControlProps = {
  value: Period;
  onChange: (value: Period) => void;
};

export function SegmentedControl({ value, onChange }: SegmentedControlProps) {
  const colors = useColors();

  return (
    <View
      style={[styles.track, { backgroundColor: colors.surface, borderColor: colors.border }]}
      accessibilityRole="tablist"
    >
      {SEGMENTS.map((seg) => {
        const active = seg.value === value;
        return (
          <Pressable
            key={seg.value}
            onPress={() => onChange(seg.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={seg.label}
            style={({ pressed }) => [
              styles.segment,
              active && [styles.activeSegment, { backgroundColor: colors.surfaceRaised }],
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text
              style={[
                typography.label,
                { color: active ? colors.text : colors.textSecondary, fontWeight: active ? '600' : '500' },
              ]}
            >
              {seg.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    borderRadius: radius.field,
    borderWidth: 1,
    padding: 3,
  },
  segment: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.field - 2,
  },
  activeSegment: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
