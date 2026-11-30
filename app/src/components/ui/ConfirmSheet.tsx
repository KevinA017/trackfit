import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';
import { Button } from './Button';
import { TextField } from './TextField';
import { useState } from 'react';

export type ConfirmSheetVariant =
  | 'finish'
  | 'discard'
  | 'delete-activity'
  | 'sign-out'
  | 'delete-account';

type ConfirmSheetProps = {
  variant: ConfirmSheetVariant;
  visible: boolean;
  onConfirm: (password?: string) => void;
  onCancel: () => void;
  loading?: boolean;
};

const CONTENT: Record<
  ConfirmSheetVariant,
  {
    icon: React.ComponentProps<typeof Ionicons>['name'];
    title: string;
    body: string;
    confirmLabel: string;
    cancelLabel: string;
    destructive: boolean;
  }
> = {
  finish: {
    icon: 'stop-circle-outline',
    title: '¿Finalizar actividad?',
    body: 'Podrás revisarla antes de guardarla.',
    confirmLabel: 'Finalizar',
    cancelLabel: 'Seguir grabando',
    destructive: true,
  },
  discard: {
    icon: 'trash-outline',
    title: '¿Descartar actividad?',
    body: 'Se perderá la ruta grabada.',
    confirmLabel: 'Descartar',
    cancelLabel: 'Cancelar',
    destructive: true,
  },
  'delete-activity': {
    icon: 'trash-outline',
    title: '¿Eliminar actividad?',
    body: 'Se borrará también su ruta. No se puede deshacer.',
    confirmLabel: 'Eliminar',
    cancelLabel: 'Cancelar',
    destructive: true,
  },
  'sign-out': {
    icon: 'log-out-outline',
    title: '¿Cerrar sesión?',
    body: 'Tendrás que iniciar sesión de nuevo.',
    confirmLabel: 'Cerrar sesión',
    cancelLabel: 'Cancelar',
    destructive: false,
  },
  'delete-account': {
    icon: 'shield-checkmark-outline',
    title: '¿Eliminar tu cuenta?',
    body: 'Se borrarán para siempre tu perfil, tus actividades y tus rutas. Escribe tu contraseña para confirmar.',
    confirmLabel: 'Eliminar cuenta',
    cancelLabel: 'Cancelar',
    destructive: true,
  },
};

export function ConfirmSheet({ variant, visible, onConfirm, onCancel, loading }: ConfirmSheetProps) {
  const colors = useColors();
  const content = CONTENT[variant];
  const [password, setPassword] = useState('');

  const needsPassword = variant === 'delete-account';
  const confirmDisabled = needsPassword && password.length === 0;

  const iconBg = content.destructive ? colors.dangerSoft : colors.primarySoft;
  const iconColor = content.destructive ? colors.danger : colors.primary;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <Pressable
        style={[styles.scrim, { backgroundColor: colors.scrim }]}
        onPress={onCancel}
        accessibilityLabel="Cancelar"
      />
      <View style={[styles.sheet, { backgroundColor: colors.surfaceRaised }]}>
        <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
          <Ionicons name={content.icon} size={28} color={iconColor} accessibilityLabel="" />
        </View>
        <Text style={[typography.subtitle, styles.title, { color: colors.text }]}>
          {content.title}
        </Text>
        <Text style={[typography.body, styles.body, { color: colors.textSecondary }]}>
          {content.body}
        </Text>
        {needsPassword && (
          <TextField
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        )}
        <View style={styles.actions}>
          <Button
            label={content.confirmLabel}
            variant={content.destructive ? 'destructive' : 'primary'}
            size="lg"
            onPress={() => onConfirm(needsPassword ? password : undefined)}
            disabled={confirmDisabled}
            loading={loading}
            loadingLabel="Procesando…"
          />
          <Button
            label={content.cancelLabel}
            variant="text"
            size="md"
            onPress={onCancel}
            disabled={loading}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    padding: space[6],
    paddingBottom: space[8],
    gap: space[3],
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space[1],
  },
  title: {
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: space[2],
    marginTop: space[2],
  },
});
