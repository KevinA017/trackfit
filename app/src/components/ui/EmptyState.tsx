import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { space, typography } from '@/constants/tokens';
import { Button } from './Button';

type EmptyStateProps = {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, body, actionLabel, onAction }: EmptyStateProps) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <EmptyIllustration colors={colors} />
      <Text style={[typography.subtitle, styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[typography.body, styles.body, { color: colors.textSecondary }]}>{body}</Text>
      {actionLabel && onAction && (
        <Button label={actionLabel} onPress={onAction} variant="primary" size="md" />
      )}
    </View>
  );
}

function EmptyIllustration({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.illustration, { backgroundColor: colors.surface, borderRadius: 48 }]}>
      <View style={[styles.innerCircle, { backgroundColor: colors.border, borderRadius: 36 }]}>
        <View style={[styles.dot, { backgroundColor: colors.primary }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space[8],
    gap: space[3],
  },
  illustration: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space[4],
  },
  innerCircle: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  title: {
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
  },
});
