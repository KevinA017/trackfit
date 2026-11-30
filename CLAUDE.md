# TrackFit

App móvil (iOS y Android) para registrar carreras, caminatas y paseos en bici con GPS, revisar el historial y medir el progreso. Proyecto universitario con Expo (React Native) y Supabase.

@app/AGENTS.md

## Dónde está cada cosa

- `app/` — proyecto Expo. Rutas en `app/src/app/`, componentes en `app/src/components/`.
- `docs/ESPECIFICACION.md` — especificación general y roadmap.
- `docs/DATABASE.md` y `supabase/schema.sql` — base de datos, RLS, `save_activity`, vistas `weekly_stats` y `personal_records`.
- `docs/design/` — **fuente de verdad del diseño**:
  - `brief.md`: alcance, pantallas 01–12, textos definitivos en español, formatos de valores y reglas de privacidad y accesibilidad.
  - `README.md`: guía del sistema de diseño (color, tipografía, espaciado, estados, navegación).
  - `tokens.json`: tokens. Su versión para código es `app/src/constants/tokens.ts`.
  - `componentes/*.md`: guía de cada componente.
  - `preview/index.html`: todas las pantallas en claro y oscuro y el prototipo. Es solo referencia visual (HTML), no código para copiar.

## Reglas de diseño al programar

- Lee `docs/design/brief.md` y la guía del componente antes de construir una pantalla o un componente.
- Usa solo los tokens de `app/src/constants/tokens.ts` (`palette`, `space`, `radius`, `size`, `typography`, `shadow`). No escribas colores, tamaños ni radios sueltos.
- Modo claro y oscuro en todo: elige `palette.light` o `palette.dark` según `useColorScheme()`.
- Copia los textos del brief tal cual (español de México). No inventes textos de error ni de confirmación.
- Formatos: distancia "5.12 km", tiempo "31:12" o "1:04:12", ritmo "6:06 /km" (correr y caminar), velocidad "21.0 km/h" (solo bici), desnivel "34 m". Centraliza el formateo en un solo módulo (`app/src/lib/format.ts`) con pruebas.
- Números de métricas con `fontVariant: ['tabular-nums']`.
- Botones principales de `size.button` (56); Iniciar, Pausar, Finalizar y Reanudar en la mitad inferior. Objetivos táctiles de al menos `size.touch` (48).
- Toda acción destructiva usa `danger` y abre una hoja de confirmación.
- `accessibilityLabel` en iconos, mapas y gráficas; el color nunca es el único indicador.
- Iconos: `@expo/vector-icons` (Ionicons outline) o `expo-symbols` en iOS. Equivalencias en `docs/design/componentes/Icons.md`.
- Mapas con `react-native-maps` y el estilo claro u oscuro del proveedor; ruta como `Polyline` en `palette.*.primary`, ancho 5. Deja visible la atribución del mapa.

## Alcance actual

Entra: registro e inicio de sesión, grabar actividad con mapa, historial y detalle, estadísticas y récords, perfil.

Fuera por ahora (aunque el README y la especificación lo mencionen): coach de IA y servidor MCP, feed social, retos, relojes y sensores, pagos, notificaciones, grabación en segundo plano, fotos de actividad y recuperación de contraseña. No los implementes sin que se pida.

## Privacidad (no opcional)

- Registro con tres casillas separadas, sin marcar; "Crear cuenta" desactivado hasta marcar las tres y con un texto que diga por qué.
- La pantalla 03 (permiso de ubicación) aparece siempre antes del diálogo del sistema.
- No pidas edad, sexo, estatura, fecha de nacimiento ni peso.
- Nombre de usuario y foto son opcionales.
- Los puntos GPS se suben solo al terminar, con `save_activity`.
- Nunca uses la clave `service_role` en la app.

## La base de datos no se modifica

`supabase/schema.sql` es fijo: no cambies tablas, vistas, funciones ni triggers. La app se adapta a él:

- **Consentimientos:** la tabla `consents` solo acepta `terms` y `location_activity`. En `signUp` manda `options.data: { terms_version: '1.0', location_consent_version: '1.0' }`. La casilla "Tengo 16 años o más" es obligatoria para activar "Crear cuenta", pero no se guarda en ningún lado. Perfil > Privacidad muestra solo las dos filas de `consents`:
  - `terms` → "Términos y Política de Privacidad · v1.0 · 28 nov 2026"
  - `location_activity` → "Ubicación y actividad física · v1.0 · 28 nov 2026"
- **Estadísticas por semana:** `weekly_stats` agrupa por semana en UTC, y en México (UTC−7) una actividad del domingo por la tarde caería en la semana siguiente. Para la pantalla 09, consulta `activities` del periodo (`started_at`, `type`, `distance_m`, `duration_s`, `elevation_gain_m`) y agrupa por semana local (lunes) en el cliente. `weekly_stats` puede usarse para "Total".
- **Récords:** usa `personal_records` tal cual. El mejor ritmo de correr y caminar se calcula como `1000 / best_avg_speed_ms` segundos por km; la velocidad de bici como `best_avg_speed_ms × 3.6`.
- **Perfil:** "Actividades" y "Distancia total" salen de `activities` (conteo y suma de `distance_m`); "Miembro desde" de `profiles.created_at`.
- **Eliminar cuenta:** la app no puede borrar el usuario de `auth.users`. Construye la opción y su hoja de confirmación, pero no conectes la acción hasta que exista la Edge Function `delete-account`, y nunca simules que la cuenta se borró.
- **Guardar actividad:** siempre con `supabase.rpc('save_activity', …)`, nunca insertando en `activities` y `activity_points` por separado.

## Flujo de trabajo

- Rama desde `develop` (`feat/...`), Conventional Commits, PR hacia `develop`.
- Antes de dar algo por terminado: `cd app && npx expo lint && npx tsc --noEmit`.
- Avanza por partes y prueba en Expo Go cada pantalla antes de seguir.
