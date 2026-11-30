# TrackFit — Brief de diseño de pantallas

Nov 28, 2026 · @Kevin

## Prompt sugerido

Pega este texto al iniciar en Claude Design, junto con el resto de este documento, que contiene todo el detalle.

```text
Diseña las pantallas de TrackFit, una app móvil (iOS y Android) para registrar actividades al aire libre con GPS, similar a Strava pero con identidad propia. Usa este documento como fuente: define el alcance, la dirección visual, cada pantalla con sus datos, los estados, los textos en español y las restricciones técnicas. Entrega todas las pantallas en modo claro y oscuro a 390 × 844, más una página de sistema de diseño con colores, tipografía, espaciado y componentes. No agregues funciones que estén fuera del alcance.
```

## Contexto y alcance

TrackFit es una app móvil para registrar carreras, caminatas y paseos en bici con GPS, revisar el historial y medir el progreso.

- **Plataformas:** iOS y Android, con un solo diseño, construido con React Native (Expo).
- **Usuarios:** deportistas aficionados y estudiantes que usan la app al aire libre, a menudo con una mano y con sol directo en la pantalla.
- **Idioma:** español (México). Todos los textos de este documento son los definitivos.
- **Identidad:** el nombre es TrackFit y todavía no hay logotipo; propón un wordmark simple para la pantalla de acceso. No uses los colores ni el logotipo de Strava.

**Entra en el diseño**

- Registro e inicio de sesión.
- Grabar una actividad con mapa en tiempo real.
- Historial y detalle de cada actividad.
- Estadísticas y récords personales.
- Perfil del usuario.

**Queda fuera, no lo diseñes**

- Coach de IA, feed social, amigos, retos y segmentos.
- Conexión con relojes o sensores, y pagos.
- Notificaciones y grabación con la app cerrada.
- Fotos de actividad y recuperación de contraseña.

## Dirección visual y sistema de diseño

El estilo es deportivo, limpio y de alto contraste, con los números grandes como protagonistas y mucho espacio alrededor.

- **Tono:** enérgico pero sobrio. Tarjetas de esquinas redondeadas, sin ilustraciones recargadas.
- **Modo claro y oscuro:** diseña ambos para todas las pantallas. El mapa también cambia de estilo.
- **Iconos:** de trazo, estilo Ionicons o SF Symbols.
- **Tipografía:** la del sistema o Inter. Los números de las métricas van en cifras tabulares para que no salten al cambiar.
- **Espaciado:** rejilla de 8. Márgenes laterales de 20.
- **Radios:** 16 en tarjetas, 12 en campos de texto, botones principales con 56 de alto.
- **Tipos de actividad:** tres tonos suaves distintos para iconos y chips; nunca son el único indicador, siempre llevan icono y texto.

### Paleta sugerida

Puedes ajustarla, pero verifica contraste AA en ambos modos.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `color.primary` | #0B7F5D | #34D399 | Botón Iniciar, ruta en el mapa, acciones principales |
| `color.danger` | #D92D20 | #F97066 | Finalizar, descartar, eliminar |
| `color.background` | #FFFFFF | #0B0F14 | Fondo de pantalla |
| `color.surface` | #F4F6F8 | #151B23 | Tarjetas y hojas |
| `color.text` | #111827 | #F3F4F6 | Texto principal |
| `color.text-secondary` | #5B6573 | #9AA4B2 | Etiquetas y datos secundarios |
| `color.border` | #E2E6EB | #263040 | Separadores y bordes |

### Escala tipográfica

| Estilo | Tamaño | Uso |
| --- | --- | --- |
| Métrica grande | 56, semibold | Tiempo y distancia mientras se graba |
| Título | 28, bold | Título de pantalla |
| Subtítulo | 20, semibold | Secciones y tarjetas |
| Cuerpo | 16, regular | Texto general y campos |
| Etiqueta | 13, medium | Unidades, ayudas y pestañas |

### Componentes que deben existir

Botón primario, secundario, destructivo y de texto; campo de texto con etiqueta y mensaje de error; casilla; selector de tipo de actividad con tres chips; control segmentado; tarjeta de actividad; tarjeta de métrica; barra de pestañas de cuatro elementos; hoja inferior de confirmación; skeleton de carga; banner de error; estado vacío.

## Navegación y mapa de pantallas

Tras iniciar sesión o registrarse, el usuario entra a una barra de cuatro pestañas, y cada pestaña abre su propia pantalla principal.

&#91;embedded content: mapa de navegación · 12 pantallas\]

Grabar, resaltada, es la pestaña principal y tiene el recorrido más largo, de cuatro pasos; el permiso de ubicación aparece solo la primera vez. Las confirmaciones de la pantalla 12 se abren desde Grabando, Resumen, Detalle y Perfil.

## Pantallas de acceso y grabación

Son seis pantallas con sus variantes; el nombre numerado de cada una es el que deben llevar los frames.

### 01 Inicio de sesión

- Wordmark de TrackFit y una frase corta: "Registra tu ruta. Mide tu progreso."
- Campos de correo y contraseña, con botón para mostrar u ocultar la contraseña.
- Botón primario "Iniciar sesión" y enlace "¿No tienes cuenta? Crea una".
- Error visible bajo los campos cuando las credenciales fallan.
- Un fondo sutil con una ruta abstracta puede dar identidad, sin recargar.

### 02 Registro

- Campos: correo, contraseña (mínimo 8 caracteres, con indicador de requisitos) y confirmar contraseña.
- Tres casillas separadas, **sin marcar** al inicio: términos y privacidad (con enlaces), consentimiento de ubicación y actividad física, y mayoría de 16 años. Los textos exactos están en la sección de estados y textos.
- Botón "Crear cuenta" desactivado hasta completar los campos y marcar las tres casillas; debe verse claramente por qué está desactivado.
- Enlace "Ya tengo cuenta".

### 03 Permiso de ubicación

Se muestra la primera vez que el usuario toca Iniciar, antes del diálogo del sistema.

- Ilustración simple de un pin sobre una ruta.
- Título, explicación breve y dos botones: "Continuar" (abre el permiso del sistema) y "Ahora no".
- **03b Permiso denegado:** misma estructura, con el aviso de que sin ubicación no se puede grabar y el botón "Abrir ajustes".

### 04 Preparar actividad (pestaña Grabar)

- Mapa a pantalla casi completa con la posición actual y el círculo de precisión.
- Selector de tipo con tres chips (Correr, Caminar, Bici); recuerda el último elegido.
- Indicador del estado del GPS: buscando, bueno o débil, con texto.
- Botón grande "Iniciar" en la parte inferior, desactivado y con "Buscando señal GPS…" mientras no haya posición.

### 05 Grabando

- Mapa con la ruta trazada en vivo (línea de color primario) y el marcador de la posición actual.
- Panel inferior con cuatro métricas: tiempo y distancia en tamaño grande, más ritmo actual (velocidad para bici) y desnivel acumulado.
- Dos botones grandes: "Pausar" y "Finalizar" (en color de peligro, con confirmación).
- La barra de pestañas se oculta durante la grabación.
- **05b Pausada:** banner "Pausada", métricas atenuadas, y los botones "Reanudar" (primario) y "Finalizar".
- Banner de aviso si la señal GPS se debilita.

### 06 Resumen de la actividad

- Mapa con la ruta completa encuadrada, con marcadores de inicio y fin.
- Tarjetas de métricas: distancia, tiempo, ritmo medio (velocidad media para bici) y desnivel.
- Campo opcional de título, con un texto de ayuda como "Carrera de la mañana".
- Botón primario "Guardar actividad" y botón de texto "Descartar" en color de peligro, con confirmación.
- Estados: guardando (indicador dentro del botón) y error al guardar con "Reintentar"; los datos no se pierden.

## Pantallas de historial, estadísticas y perfil

Son seis pantallas más, que consultan datos ya guardados; cada una indica de qué tabla sale lo que muestra.

### 07 Historial (pestaña Historial)

Datos: `activities`, ordenadas por `started_at` de la más reciente a la más antigua.

- Título "Historial" y lista de tarjetas agrupadas por mes, por ejemplo "Noviembre 2026".
- Cada tarjeta muestra icono del tipo, título, fecha y hora, distancia, duración y ritmo medio (velocidad media para bici). Una miniatura de la ruta es opcional.
- Deslizar hacia abajo para recargar, y carga progresiva al llegar al final.
- **07b Vacío:** ilustración, "Aún no tienes actividades" y botón "Grabar actividad" que lleva a la pestaña Grabar.
- Carga con skeletons de tarjetas y error con banner y "Reintentar".

### 08 Detalle de actividad

Datos: una fila de `activities` y sus puntos de `activity_points` ordenados por `seq`.

- Barra superior con botón atrás, título y menú "..." con "Renombrar" y "Eliminar".
- Mapa con la ruta completa en la parte superior, con marcadores de inicio y fin.
- Fecha y hora completas, y el tipo de actividad.
- Métricas en cuadrícula: distancia, tiempo, ritmo medio (velocidad media para bici) y desnivel positivo.
- Dos gráficas bajo las métricas: ritmo o velocidad a lo largo de la ruta y perfil de elevación. Solo se muestran si hay datos.
- Eliminar abre una hoja de confirmación.

### 09 Estadísticas (pestaña Estadísticas)

Datos: las vistas `weekly_stats` y `personal_records`.

- Control segmentado "Semana", "Mes" y "Total", y chips para filtrar por tipo: Todas, Correr, Caminar y Bici.
- Cuatro tarjetas de resumen del periodo: distancia total, tiempo total, número de actividades y desnivel.
- Gráfica de barras con la distancia por semana de las últimas 8 semanas; la semana actual resaltada y el valor visible al tocar una barra.
- Sección "Récords personales" con mayor distancia, mayor duración, mejor ritmo o velocidad y mayor desnivel, por tipo de actividad.
- **09b Vacío:** "Todavía no hay datos" con un texto que invita a registrar una actividad.

### 10 Perfil (pestaña Perfil)

Datos: `profiles`, `consents` y el correo de la cuenta.

- Avatar con las iniciales por defecto y foto opcional, nombre de usuario (o "Sin nombre de usuario" con botón "Agregar") y correo.
- Resumen: actividades totales, distancia total y "Miembro desde".
- Sección "Privacidad": los consentimientos aceptados con su versión y fecha, y enlaces a Términos y Política de Privacidad.
- Acciones: "Editar perfil" y "Cerrar sesión".
- "Eliminar cuenta" al final, separada y en color de peligro. Diséñala aunque se implemente después.

### 11 Editar perfil

- Avatar con "Cambiar foto" y "Quitar foto", ambas opcionales.
- Campo de nombre de usuario, de 3 a 30 caracteres, con error si ya está en uso.
- Botón "Guardar".

### 12 Confirmaciones

Cinco hojas inferiores con el mismo diseño y distinto contenido: finalizar actividad, descartar actividad, eliminar actividad, cerrar sesión y eliminar cuenta. La de eliminar cuenta pide la contraseña. Los textos están en la sección de estados y textos.

## Datos y formato de valores

Cada valor que muestra la app sale de una columna de la base de datos y se presenta siempre con el mismo formato.

| Valor | Origen | Formato |
| --- | --- | --- |
| Tipo de actividad | `activities.type` | `run` = Correr, `walk` = Caminar, `bike` = Bici, siempre con icono |
| Título | `activities.title` | Si está vacío, "Carrera", "Caminata" o "Paseo en bici" más "de la mañana", "de la tarde" o "de la noche" según la hora de inicio |
| Fecha y hora | `activities.started_at` | Hora local del teléfono, por ejemplo "sáb 28 nov 2026, 7:15 a. m." |
| Distancia | `activities.distance_m` | Kilómetros con 2 decimales: "5.12 km" |
| Tiempo | `activities.duration_s` | "mm:ss" si dura menos de una hora y "h:mm:ss" si dura más |
| Ritmo (correr y caminar) | `duration_s` entre la distancia en km | Minutos por kilómetro: "6:06 /km" |
| Velocidad (bici) | `activities.avg_speed_ms` × 3.6 | Kilómetros por hora con 1 decimal: "21.0 km/h" |
| Desnivel | `activities.elevation_gain_m` | Metros enteros: "34 m" |
| Ruta | `activity_points.lat` y `lng`, por `seq` | Línea en el mapa |
| Perfil de elevación | `activity_points.altitude_m` | Gráfica de área |
| Ritmo a lo largo de la ruta | `activity_points.speed_ms` | Gráfica de línea, en min/km o km/h según el tipo |
| Estadísticas por semana | `weekly_stats` | "Semana del 24 nov", con distancia, tiempo, número de actividades y desnivel |
| Récords | `personal_records` | Mayor distancia (km), mayor duración (tiempo), mejor ritmo o velocidad, mayor desnivel (m) |
| Nombre de usuario | `profiles.username` | Texto simple; si no existe, "Sin nombre de usuario" |
| Miembro desde | `profiles.created_at` | "noviembre 2026" |
| Consentimientos | `consents.kind`, `version`, `accepted_at` | "Términos y Política de Privacidad · v1.0 · 28 nov 2026" |

### Datos de ejemplo para las maquetas

Usa estas actividades, con una ruta de ejemplo en una ciudad genérica:

- **Correr:** 5.12 km, 31:12, 6:06 /km, desnivel de 34 m.
- **Caminar:** 3.20 km, 38:40, 12:05 /km, desnivel de 12 m.
- **Bici:** 18.40 km, 52:40, 21.0 km/h, desnivel de 96 m.

## Estados y textos

Estos son los textos definitivos en español para cada situación; úsalos tal cual en las maquetas.

### Textos de consentimiento (pantalla 02)

1. "Acepto los Términos de uso y la Política de Privacidad."
2. "Acepto que TrackFit use mi ubicación mientras grabo una actividad y guarde mis datos de actividad física para mostrar mi historial y mis estadísticas."
3. "Tengo 16 años o más."

### Pantalla previa al permiso de ubicación (pantalla 03)

- **Título:** "TrackFit necesita tu ubicación".
- **Texto:** "La usamos solo mientras grabas una actividad, con la app abierta, para dibujar tu ruta y calcular distancia y ritmo. Los mapas los muestran Apple Maps (iPhone) o Google Maps (Android), que reciben la zona del mapa que estás viendo."
- **Botones:** "Continuar" y "Ahora no".

### Estados de las pantallas

| Situación | Dónde | Texto o comportamiento |
| --- | --- | --- |
| Cargando | Historial y Estadísticas | Skeletons con la forma del contenido, sin spinner a pantalla completa |
| Sin actividades | Historial | "Aún no tienes actividades" / "Graba tu primera salida y aparecerá aquí." / botón "Grabar actividad" |
| Sin estadísticas | Estadísticas | "Todavía no hay datos" / "Cuando registres actividades verás aquí tu progreso." |
| Sin conexión | Pantallas con datos | "Sin conexión. Revisa tu internet e inténtalo de nuevo." / botón "Reintentar" |
| Error genérico | Cualquiera | "Algo salió mal. Inténtalo de nuevo." / botón "Reintentar" |
| Credenciales incorrectas | Inicio de sesión | "Correo o contraseña incorrectos." |
| Correo ya registrado | Registro | "Ya existe una cuenta con este correo." |
| Contraseña corta | Registro | "Usa al menos 8 caracteres." |
| Contraseñas distintas | Registro | "Las contraseñas no coinciden." |
| Permiso denegado | Grabar | "Sin acceso a tu ubicación" / "Actívalo en Ajustes para poder grabar tus actividades." / botón "Abrir ajustes" |
| Buscando GPS | Preparar actividad | "Buscando señal GPS…" |
| Señal GPS débil | Grabando | Banner: "Señal GPS débil. Seguimos intentando." |
| Error al guardar | Resumen | "No pudimos guardar la actividad. Tu ruta sigue aquí." / botón "Reintentar" |
| Nombre en uso | Editar perfil | "Ese nombre ya está en uso." |

### Hojas de confirmación (pantalla 12)

| Acción | Título | Texto | Botones |
| --- | --- | --- | --- |
| Finalizar | "¿Finalizar actividad?" | "Podrás revisarla antes de guardarla." | "Finalizar" (peligro) y "Seguir grabando" |
| Descartar | "¿Descartar actividad?" | "Se perderá la ruta grabada." | "Descartar" (peligro) y "Cancelar" |
| Eliminar actividad | "¿Eliminar actividad?" | "Se borrará también su ruta. No se puede deshacer." | "Eliminar" (peligro) y "Cancelar" |
| Cerrar sesión | "¿Cerrar sesión?" | "Tendrás que iniciar sesión de nuevo." | "Cerrar sesión" y "Cancelar" |
| Eliminar cuenta | "¿Eliminar tu cuenta?" | "Se borrarán para siempre tu perfil, tus actividades y tus rutas. Escribe tu contraseña para confirmar." | "Eliminar cuenta" (peligro) y "Cancelar" |

## Reglas de UX, privacidad y accesibilidad

Estas reglas no son opcionales: vienen del análisis de privacidad del proyecto y del uso de la app al aire libre.

**Privacidad**

- Las casillas de consentimiento empiezan sin marcar y son tres, separadas; el registro no se activa sin las tres.
- Antes del permiso de ubicación del sistema, siempre aparece la pantalla 03 que explica para qué se usa.
- No pidas edad, sexo, estatura, fecha de nacimiento ni peso en ningún formulario.
- El nombre de usuario y la foto son opcionales y no deben verse como obligatorios.
- Deja visible el espacio de atribución del proveedor del mapa (Apple Maps o Google Maps).

**Uso al aire libre**

- Los botones Iniciar, Pausar y Finalizar miden al menos 56 de alto y quedan en la mitad inferior de la pantalla, para usarse con una mano.
- Las métricas se leen de un vistazo: alto contraste y tamaño grande.
- Finalizar requiere confirmación para evitar toques accidentales.

**Consistencia y accesibilidad**

- Las acciones destructivas van en color de peligro, siempre con confirmación, y "Eliminar cuenta" queda separada al final del perfil.
- Mismas unidades en toda la app: kilómetros, minutos por kilómetro y kilómetros por hora solo para bici.
- Contraste AA en modo claro y oscuro, objetivos táctiles de al menos 48 y texto que escale con el tamaño de fuente del sistema.
- El color nunca es el único indicador: los tipos de actividad y los estados llevan icono y texto.
- Etiquetas descriptivas en iconos, mapas y gráficas para lectores de pantalla.

## Restricciones técnicas y entregables

El diseño se programará después con Claude Code en React Native, así que debe poder implementarse con componentes móviles estándar.

### Restricciones

- **Plataforma:** React Native con Expo y expo-router. Solo móvil: nada de hover, cursores ni diseños de escritorio.
- **Mapas:** se usarán con react-native-maps. Dibuja las áreas de mapa como marcadores de posición con una ruta de ejemplo; no diseñes un mapa personalizado complejo.
- **Iconos e ilustraciones:** de una librería estándar (Ionicons o SF Symbols) e ilustraciones vectoriales simples, sin imágenes pesadas.
- **Áreas seguras:** respeta el notch y la barra de gestos. La barra de pestañas tiene cuatro elementos: Grabar, Historial, Estadísticas y Perfil, con icono y etiqueta.
- **Tamaños:** diseña a 390 × 844 y verifica que funcione en 360 × 800.
- **Tokens:** define colores, espaciado, radios y tipografía con nombres semánticos (`color.primary`, `space.4`, `radius.card`) para pasarlos al código.
- **Fuente:** la del sistema o Inter, para evitar licencias.

### Qué debe entregar Claude Design

1. Una página de sistema de diseño con paleta, tipografía, espaciado, radios y todos los componentes.
2. Las pantallas 01 a 12, con los nombres numerados de este documento, en modo claro y oscuro.
3. Las variantes 03b, 05b, 07b y 09b.
4. Un prototipo navegable con este recorrido: Inicio de sesión, Registro, Grabar, Grabando, Resumen, Historial, Detalle, Estadísticas y Perfil.
5. Datos de ejemplo realistas, los de la sección de datos.
