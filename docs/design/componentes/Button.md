# Button

Botón de ancho completo en cuatro variantes: primario, secundario, destructivo y de texto.

- **Primario** (`primary` / `on-primary`): una acción principal por pantalla: Iniciar, Guardar actividad, Iniciar sesión, Crear cuenta.
- **Secundario** (`surface` con borde `border`): Pausar, Cancelar, Seguir grabando.
- **Destructivo** (`danger` / `on-danger`): Finalizar, Descartar, Eliminar. Siempre abre una hoja de confirmación (ConfirmSheet).
- **Texto**: enlaces y acciones menores; en `danger` para Descartar.
- Alto `size-button` (56); Iniciar, Pausar, Finalizar y Reanudar usan 64 y van en la mitad inferior. Radio `radius-card`.
- **Desactivado**: relleno `border`, texto `text-secondary`, y siempre un texto cerca que diga por qué ("Completa los campos…", "Buscando señal GPS…").
- **Cargando**: spinner dentro del botón y texto "Guardando…"; no se bloquea la pantalla.
- Props: `label`, `variant`, `icon`, `disabled`, `loading`, `onPress`. En React Native: `Pressable` con `accessibilityRole="button"` y `accessibilityState={{ disabled, busy }}`.
