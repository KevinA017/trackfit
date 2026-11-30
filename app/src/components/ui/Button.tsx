import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { useColors } from '@/hooks/use-colors';
import { radius, size, space, typography } from '@/constants/tokens';

type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'text' | 'danger-text';
type ButtonSize = 'md' | 'lg';

type ButtonProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  onPress?: () => void;
};

export function Button({
  label,
  variant = 'primary',
  size: btnSize = 'md',
  icon,
  disabled,
  loading,
  loadingLabel = 'Guardando…',
  onPress,
}: ButtonProps) {
  const colors = useColors();
  const isDisabled = disabled || loading;
  const isTextVariant = variant === 'text' || variant === 'danger-text';

  const bgColor = (() => {
    if (isTextVariant) return 'transparent';
    if (isDisabled) return colors.border;
    if (variant === 'primary') return colors.primary;
    if (variant === 'secondary') return colors.surface;
    if (variant === 'destructive') return colors.danger;
    return 'transparent';
  })();

  const textColor = (() => {
    if (isDisabled) return colors.textSecondary;
    if (variant === 'primary') return colors.onPrimary;
    if (variant === 'destructive') return colors.onDanger;
    if (variant === 'danger-text') return colors.danger;
    if (variant === 'text') return colors.primary;
    return colors.text;
  })();

  const height = btnSize === 'lg' ? 64 : size.button;

  return (
    <Pressable
      onPress={isDisabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
      style={({ pressed }) => [
        styles.button,
        {
          height,
          backgroundColor: bgColor,
          borderColor: variant === 'secondary' ? colors.border : undefined,
          borderWidth: variant === 'secondary' ? 1 : 0,
        },
        pressed && !isDisabled && styles.pressed,
      ]}>
      {loading ? <ActivityIndicator color={textColor} /> : icon ?? null}
      <Text style={[styles.label, { color: textColor }]}>
        {loading ? loadingLabel : label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.card,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space[2],
    paddingHorizontal: space[5],
  },
  label: {
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
