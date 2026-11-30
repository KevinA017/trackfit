import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';

export type GpsStatus = 'searching' | 'good' | 'weak';

type GpsIndicatorProps = {
  status: GpsStatus;
};

const STATUS_TEXT: Record<GpsStatus, string> = {
  searching: 'Buscando GPS…',
  good: 'GPS bueno',
  weak: 'GPS débil',
};

export function GpsIndicator({ status }: GpsIndicatorProps) {
  const colors = useColors();
  const [blink] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (status === 'searching') {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.timing(blink, { toValue: 0.2, duration: 700, useNativeDriver: true }),
          Animated.timing(blink, { toValue: 1, duration: 700, useNativeDriver: true }),
        ])
      );
      anim.start();
      return () => anim.stop();
    } else {
      blink.setValue(1);
    }
  }, [status, blink]);

  const isWeak = status === 'weak';
  const bgColor = isWeak ? colors.warningSoft : colors.surfaceRaised;
  const textColor = isWeak ? colors.warning : colors.text;
  const dotColor =
    status === 'searching'
      ? colors.textSecondary
      : status === 'weak'
        ? colors.warning
        : colors.primary;

  return (
    <View
      style={[styles.pill, { backgroundColor: bgColor }]}
      accessible
      accessibilityLabel={STATUS_TEXT[status]}
    >
      <Animated.View
        style={[styles.dot, { backgroundColor: dotColor, opacity: status === 'searching' ? blink : 1 }]}
      />
      <Text style={[typography.label, { color: textColor }]}>{STATUS_TEXT[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingHorizontal: space[3],
    paddingVertical: space[1] + 2,
    borderRadius: radius.pill,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
