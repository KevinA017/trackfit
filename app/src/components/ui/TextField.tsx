import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useColors } from '@/hooks/use-colors';
import { radius, size, space, typography } from '@/constants/tokens';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  help?: string;
  optional?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  error,
  help,
  optional,
  keyboardType,
  autoCapitalize,
  autoComplete,
}: TextFieldProps) {
  const colors = useColors();
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const borderColor = error ? colors.danger : focused ? colors.primary : colors.borderStrong;
  const borderWidth = focused || error ? 2 : 1;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>
        {label}
        {optional ? <Text style={{ color: colors.textSecondary }}> (opcional)</Text> : null}
      </Text>
      <View
        style={[
          styles.inputWrapper,
          { backgroundColor: colors.surface, borderColor, borderWidth },
        ]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={label}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          style={[styles.input, { color: colors.text }]}
        />
        {secureTextEntry ? (
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
            style={styles.eyeButton}>
            <SymbolView
              name={
                showPassword
                  ? { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }
                  : { ios: 'eye', android: 'visibility', web: 'visibility' }
              }
              tintColor={colors.textSecondary}
              size={20}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <View
          style={styles.errorRow}
          accessibilityLiveRegion="polite">
          <SymbolView
            name={{ ios: 'exclamationmark.circle', android: 'error', web: 'error' }}
            tintColor={colors.danger}
            size={16}
          />
          <Text style={[styles.hint, { color: colors.danger }]}>{error}</Text>
        </View>
      ) : help ? (
        <Text style={[styles.hint, { color: colors.textSecondary }]}>{help}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space[1],
  },
  label: {
    fontSize: typography.label.fontSize,
    lineHeight: typography.label.lineHeight,
    fontWeight: typography.label.fontWeight,
  },
  inputWrapper: {
    height: size.field,
    borderRadius: radius.field,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space[4],
  },
  input: {
    flex: 1,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
  },
  eyeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
  },
  hint: {
    fontSize: typography.label.fontSize,
    lineHeight: typography.label.lineHeight,
    fontWeight: typography.label.fontWeight,
  },
});
