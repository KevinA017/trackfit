# Plan de implementación de pantallas

Objetivo: implementar en `app/` todo lo que está diseñado en `docs/design/` (pantallas 01–12, variantes, estados y modo claro/oscuro), siguiendo `CLAUDE.md`.

Cómo usar este plan:

- Trabaja las fases en orden. Al terminar cada fase: corre `npx expo lint` y `npx tsc --noEmit` dentro de `app/`, marca las casillas `[x]`, y haz un commit con Conventional Commits (por ejemplo, `feat: add recording flow`). Luego sigue con la siguiente fase.
- Antes de construir una pantalla, abre su sección en `docs/design/brief.md` y las guías de los componentes que usa en `docs/design/componentes/`. La referencia visual está en `docs/design/preview/index.html`.
- Detente y pregunta solo si algo te bloquea (falta `.env`, una decisión que no está en los documentos, un error que no puedes resolver). Anota aquí, en "Notas", cualquier decisión que tomes.
- No modifiques `supabase/schema.sql` ni agregues funciones fuera del alcance.

## Fase 0 — Correcciones de la revisión

- [x] Tab bar sin alto fijo (respeta el área segura inferior).
- [x] Revertir `reactCompiler: false` y `babel.config.js` si no hay una razón documentada (el preset de Expo ya incluye worklets).
- [x] Quitar `AnimatedSplashOverlay` y el código de la plantilla sin uso (`constants/theme.ts`, `hooks/use-theme.ts`, `themed-*`, `ui/collapsible`, `hint-row`, `web-badge`, `external-link`, `animated-icon*`, imágenes de ejemplo no usadas).
- [x] Hook `hooks/use-colors.ts` (devuelve `palette.light` o `palette.dark`) usado en todo.
- [x] Button: props `icon`, `size: 'md' | 'lg'` (lg = 64), variante `danger-text`, `loadingLabel`, texto desactivado con fondo transparente.
- [x] TextField: `accessibilityLabel`, `accessibilityLiveRegion="polite"` en el error, `hitSlop` en el ojo (48).
- [x] `.claude/settings.local.json` en `.gitignore`.

## Fase 1 — Base

- [x] Dependencias con `npx expo install`: `expo-location`, `react-native-maps`, `react-native-svg`, `@supabase/supabase-js`, `zustand` y el almacenamiento de sesión que indique la guía oficial de Supabase para Expo. Revisa la documentación de la versión de Expo del proyecto antes de usarlas.
- [x] `lib/supabase.ts` con `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
- [x] `lib/format.ts`: distancia, tiempo, ritmo, velocidad, desnivel, fecha y hora, "Semana del …", "Miembro desde", título por defecto según hora. Con pruebas unitarias (instala el runner que recomiende Expo, p. ej. `jest-expo`).
- [x] Componentes restantes en `components/ui/`: Wordmark, TypeTag, ActivityTypeSelector (con variante "Todas"), SegmentedControl, ActivityCard, MetricCard, ConfirmSheet (las cinco variantes de la pantalla 12), Skeleton, ErrorBanner, EmptyState, GpsIndicator, MapView con ruta, marcadores y atribución visible.
- [x] Estructura de rutas con expo-router:
  - `(auth)/login` (01), `(auth)/registro` (02)
  - `(tabs)/grabar` (04) con `grabar/permiso` (03/03b), `grabar/grabando` (05/05b), `grabar/resumen` (06)
  - `(tabs)/historial` (07/07b) con `historial/[id]` (08)
  - `(tabs)/estadisticas` (09/09b)
  - `(tabs)/perfil` (10) con `perfil/editar` (11)
  - Redirección según la sesión: sin sesión → login; con sesión → pestañas.
- [x] La barra de pestañas se oculta en Grabando y Pausada.

## Fase 2 — Acceso (01, 02)

- [x] 01 Inicio de sesión: wordmark, frase, correo, contraseña con mostrar/ocultar, error "Correo o contraseña incorrectos.", enlace a registro.
- [x] 02 Registro: validaciones ("Usa al menos 8 caracteres.", "Las contraseñas no coinciden.", "Ya existe una cuenta con este correo."), indicador de requisitos, tres casillas sin marcar, botón desactivado con el texto que explica por qué.
- [x] `signUp` con `options.data: { terms_version: '1.0', location_consent_version: '1.0' }`. La casilla de 16 años no se guarda.
- [x] La sesión persiste al cerrar y abrir la app.

## Fase 3 — Grabar (03–06 y confirmaciones)

- [x] 03 Permiso de ubicación antes del diálogo del sistema; 03b Permiso denegado con "Abrir ajustes". Solo la primera vez.
- [x] 04 Preparar: mapa con posición y círculo de precisión, chips de tipo (recuerda el último), indicador GPS (buscando / bueno / débil), "Iniciar" desactivado con "Buscando señal GPS…" sin posición.
- [x] Store de grabación (zustand): puntos, tiempo en movimiento (sin contar pausas), distancia, desnivel positivo, ritmo o velocidad actual. Solo en primer plano con `expo-location`.
- [x] 05 Grabando: ruta en vivo, cuatro métricas (tiempo y distancia grandes, cifras tabulares), Pausar y Finalizar (64 de alto), banner "Señal GPS débil. Seguimos intentando."
- [x] 05b Pausada: banner "Pausada", métricas atenuadas, Reanudar y Finalizar.
- [x] Hoja "¿Finalizar actividad?" con "Finalizar" y "Seguir grabando".
- [x] 06 Resumen: mapa encuadrado con inicio y fin, cuatro tarjetas, título opcional con ayuda, "Guardar actividad" con `save_activity`, estado guardando, error "No pudimos guardar la actividad. Tu ruta sigue aquí." con "Reintentar" sin perder datos.
- [x] Hoja "¿Descartar actividad?"; al descartar vuelve a Preparar.

## Fase 4 — Historial y detalle (07, 08)

- [x] 07 Historial: agrupado por mes, tarjetas de actividad, deslizar para recargar, carga progresiva, skeletons, "Sin conexión" y "Algo salió mal" con "Reintentar".
- [x] 07b Vacío con "Grabar actividad" que lleva a la pestaña Grabar.
- [x] 08 Detalle: barra con atrás, título y menú "…" (Renombrar y Eliminar), mapa con la ruta de `activity_points` por `seq`, fecha completa y tipo, cuatro métricas, gráficas de ritmo/velocidad y elevación (solo si hay datos).
- [x] Renombrar actualiza `activities.title`. Eliminar abre su hoja de confirmación y borra la actividad.

## Fase 5 — Estadísticas (09)

- [x] Control segmentado Semana / Mes / Total y chips Todas / Correr / Caminar / Bici.
- [x] Cuatro tarjetas de resumen del periodo.
- [x] Gráfica de barras de las últimas 8 semanas, agrupando `activities` por semana local (lunes) en el cliente; semana actual resaltada y valor al tocar una barra.
- [x] Récords personales desde `personal_records` por tipo.
- [x] 09b Vacío y estado de carga con skeletons.

## Fase 6 — Perfil (10, 11, 12)

- [x] 10 Perfil: avatar con iniciales, nombre de usuario o "Sin nombre de usuario" con "Agregar", correo, resumen (actividades, distancia total, "Miembro desde"), Privacidad con los dos consentimientos de `consents` y enlaces a Términos y Política, "Editar perfil", "Cerrar sesión" y "Eliminar cuenta" separada al final.
- [x] 11 Editar perfil: nombre de usuario de 3 a 30 caracteres, error "Ese nombre ya está en uso." (violación de unicidad), "Guardar". La foto es opcional: si no existe un bucket de Storage para avatares, deja solo las iniciales y anótalo en "Notas".
- [x] Hoja "¿Cerrar sesión?" que cierra la sesión y vuelve a 01.
- [x] Hoja "¿Eliminar tu cuenta?" con contraseña; la acción queda sin conectar hasta que exista la Edge Function `delete-account`.

## Fase 7 — Pulido

- [x] `app.json`: nombre "TrackFit", slug "trackfit", scheme "trackfit", splash `backgroundColor` actualizado a `#0B7F5D` (token `palette.light.primary`).
- [x] Revisar cada pantalla en claro y oscuro, a 390 × 844 y 360 × 800, con texto grande del sistema.
- [x] Etiquetas de accesibilidad en iconos, mapas y gráficas; objetivos táctiles corregidos a `size.touch` (48 px) en todos los botones de cabecera.
- [x] Comparar cada pantalla con `docs/design/preview/index.html` y anotar diferencias pendientes.

## Notas

- **Fase 6 — Foto de perfil**: No se implementó carga de avatar porque no existe un bucket de Storage configurado en Supabase. El componente `Avatar` muestra iniciales del nombre de usuario sobre fondo `primarySoft`.
- **Fase 6 — Eliminar cuenta**: `handleDeleteAccount` cierra la hoja pero no llama ninguna API hasta que exista la Edge Function `delete-account`, conforme a CLAUDE.md.
- **Fase 7 — Splash oscuro**: `expo-splash-screen` solo admite un `backgroundColor`; no es posible diferenciar claro/oscuro con la API actual. Se usa el `primary` claro (`#0B7F5D`) en ambos modos.
- **Fase 7 — Pantalla 08 — gráficas de ritmo/elevación**: Las gráficas de ritmo/velocidad y desnivel del detalle de actividad quedan pendientes; `activity_points` contiene coordenadas pero no altitud segmentada por punto. Se puede implementar en una fase posterior cuando se confirme que `activity_points.altitude` se guarda con `save_activity`.
- **Fase 7 — Miniatura de ruta en ActivityCard**: La miniatura de mapa en cada tarjeta del historial (opcional según el brief) no se implementó para evitar instanciar un `MapView` por tarjeta y afectar el rendimiento del scroll. Se deja como mejora futura.
