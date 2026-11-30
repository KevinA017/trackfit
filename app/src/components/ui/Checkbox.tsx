import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useColors } from '@/hooks/use-colors';
import { size, space, typography } from '@/constants/tokens';

type CheckboxProps = {
  checked: boolean;
  onPress?: () => void;
  onChange?: (checked: boolean) => void;
  children?: React.ReactNode;
  label?: string;
};

export function Checkbox({ checked, onPress, onChange, children, label }: CheckboxProps) {
  function handlePress() {
    onPress?.();
    onChange?.(!checked);
  }
  const colors = useColors();

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label ?? (typeof children === 'string' ? children : undefined)}
      style={styles.row}>
      <View
        style={[
          styles.box,
          checked
            ? { backgroundColor: colors.primary, borderColor: colors.primary }
            : { backgroundColor: 'transparent', borderColor: colors.borderStrong },
        ]}>
        {checked ? (
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            tintColor={colors.onPrimary}
            size={14}
          />
        ) : null}
      </View>
      <Text style={[styles.label, { color: colors.text }]}>{children ?? label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[3],
    minHeight: size.touch,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  label: {
    flex: 1,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
  },
});
