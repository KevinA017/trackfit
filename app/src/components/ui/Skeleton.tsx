import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { radius, space } from '@/constants/tokens';

type SkeletonProps = {
  count?: number;
};

export function Skeleton({ count = 3 }: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}

function SkeletonCard() {
  const colors = useColors();
  const [shimmer] = useState(() => new Animated.Value(0));
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReducedMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const anim = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [shimmer, reducedMotion]);

  const translateX = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <View
      style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.card }]}
      accessibilityLabel="Cargando"
      accessible
    >
      <View style={[styles.line, styles.lineShort, { backgroundColor: colors.border }]} />
      <View style={[styles.line, styles.lineLong, { backgroundColor: colors.border }]} />
      <View style={[styles.line, styles.lineMedium, { backgroundColor: colors.border }]} />
      {!reducedMotion && (
        <Animated.View
          style={[
            styles.shimmerAbsolute,
            styles.shimmer,
            { transform: [{ translateX }] },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: space[4],
    gap: space[2],
    overflow: 'hidden',
  },
  line: {
    height: 14,
    borderRadius: 7,
  },
  lineShort: {
    width: '30%',
  },
  lineLong: {
    width: '80%',
  },
  lineMedium: {
    width: '55%',
  },
  shimmerAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shimmer: {
    width: 60,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
});
