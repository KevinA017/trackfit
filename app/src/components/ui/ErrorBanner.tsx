import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';

export type BannerVariant = 'error' | 'warning';

type ErrorBannerProps = {
  variant?: BannerVariant;
  message: string;
  onRetry?: () => void;
};

export function ErrorBanner({ variant = 'error', message, onRetry }: ErrorBannerProps) {
  const colors = useColors();

  const bgColor = variant === 'error' ? colors.dangerSoft : colors.warningSoft;
  const fgColor = variant === 'error' ? colors.danger : colors.warning;
  const icon = variant === 'error' ? 'alert-circle-outline' : 'warning-outline';

  return (
    <View
      style={[styles.banner, { backgroundColor: bgColor, borderRadius: radius.field }]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <Ionicons name={icon} size={18} color={fgColor} accessibilityLabel="" />
      <Text style={[typography.label, styles.message, { color: fgColor }]}>{message}</Text>
      {onRetry && (
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel="Reintentar"
          style={({ pressed }) => [styles.retry, { opacity: pressed ? 0.7 : 1 }]}
        >
          <Text style={[typography.label, { color: fgColor, fontWeight: '600' }]}>Reintentar</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: space[3],
    gap: space[2],
  },
  message: {
    flex: 1,
  },
  retry: {
    paddingHorizontal: space[2],
  },
});
