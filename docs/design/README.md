TrackFit registra carreras, caminatas y paseos en bici con GPS. El estilo es deportivo, limpio y de alto contraste: los números grandes son los protagonistas, con mucho aire alrededor. Se usa al aire libre, con una mano y con sol directo en la pantalla, así que cada decisión favorece la lectura de un vistazo.

Las pantallas 01 a 12 están en el grupo **Pantallas** (claro y oscuro a 390 × 844, con sus estados) y el recorrido completo en **Prototipo**. Los componentes que las forman están en los demás grupos.

## Contenido y tono

- Escribe en español de México, en segunda persona de tú: "Graba tu primera salida y aparecerá aquí."
- Tono enérgico pero sobrio. Frases cortas, sin exclamaciones ni emojis.
- Mayúscula solo al inicio: "Guardar actividad", "Récords personales". Los meses van en minúscula dentro de una frase ("Miembro desde septiembre 2026") y con mayúscula como encabezado de grupo ("Noviembre 2026").
- Los textos de estados, consentimientos y confirmaciones son definitivos; cópialos tal cual del brief (están en las pantallas 02, 03, 07, 09, 12).
- Los botones dicen la acción: "Finalizar", "Descartar", "Abrir ajustes". Nunca "Aceptar" u "OK".

## Formato de valores

Cada valor tiene un solo formato en toda la app. Las métricas siempre usan cifras tabulares (`.tf-tnum`, `fontVariant: ['tabular-nums']`).

| Valor | Formato |
| --- | --- |
| Distancia | "5.12 km", 2 decimales |
| Tiempo | "31:12" bajo una hora, "1:04:12" desde una hora |
| Ritmo (correr y caminar) | "6:06 /km" |
| Velocidad (solo bici) | "21.0 km/h", 1 decimal |
| Desnivel | "34 m", enteros |
| Fecha y hora | "sáb 28 nov 2026, 7:15 a. m." |
| Semana | "Semana del 23 nov" (lunes de la semana) |
| Título vacío | "Carrera / Caminata / Paseo en bici" + "de la mañana / de la tarde / de la noche" |

## Color

- Fondo de pantalla `background`; tarjetas, campos y panel de métricas `surface`; hojas y elementos que flotan sobre el mapa `surface-raised`.
- Texto principal `text`, etiquetas y unidades `text-secondary`. Ambos pasan AA sobre `background`, `surface` y `surface-raised` en los dos modos.
- `primary` es la acción principal (Iniciar, Guardar), la ruta del mapa y la pestaña activa. Una acción `primary` por pantalla. Texto sobre `primary`: `on-primary` (blanco en claro, tinta oscura en oscuro, porque el verde se aclara).
- `danger` solo para Finalizar, Descartar, Eliminar y errores; siempre con confirmación. Se ajustó de #D92D20 a #C9271B en claro para pasar AA sobre `surface`.
- `warning` / `warning-soft` solo para GPS débil.
- Tipos de actividad: Correr `type-run`, Caminar `type-walk`, Bici `type-bike`, cada uno sobre su `-soft`. Nunca son el único indicador: siempre van con icono y texto.
- Mapa: `map-land`, `map-road`, `map-park`, `map-water` solo describen el marcador de posición; en la app manda el estilo claro u oscuro del proveedor.
- Foco: anillo sólido de 2 px `focus` separado 2 px del control.

En código, los nombres pasan a objetos semánticos: `color.primary`, `space[4]`, `radius.card` (el token `radius-card`), `size.button`.

## Tipografía

Inter o la fuente del sistema (SF Pro en iOS, Roboto en Android); no hay archivos de fuente que licenciar.

- `metric` (56 / 600) solo para tiempo y distancia mientras se graba.
- `metric-card` (24 / 600) para valores en tarjetas de métrica y ritmo o desnivel al grabar.
- `title` (28 / 700) para el título de pantalla; `subtitle` (20 / 600) para secciones, tarjetas y hojas.
- `body` (16 / 400) para texto y campos; los botones usan 16 / 600.
- `label` (13 / 500) para unidades, ayudas, etiquetas y pestañas.
- Todo el texto escala con el tamaño de fuente del sistema; deja que las tarjetas crezcan en alto.

## Espacio, forma y elevación

- Rejilla de 8. Márgenes laterales `space-5` (20). Relleno de tarjetas `space-4`, hueco entre tarjetas `space-3`, entre secciones `space-6`.
- Radios: `radius-card` (16) en tarjetas y botones, `radius-field` (12) en campos, banners y control segmentado, `radius-sheet` (24) en hojas, `radius-pill` en chips y avatar.
- Botones principales de `size-button` (56); Iniciar, Pausar, Finalizar y Reanudar de 64, en la mitad inferior. Objetivo táctil mínimo `size-touch` (48).
- Las tarjetas no llevan sombra; se separan por `surface` sobre `background`. Solo flota lo que está sobre el mapa o es modal: `shadow-float` y `shadow-sheet`.

## Iconografía e ilustración

- Iconos de trazo estilo Ionicons outline (`@expo/vector-icons`) o SF Symbols, a 22 en botones y pestañas, 18 en chips, 16 en etiquetas. Ver la tarjeta Icons para el equivalente de cada uno.
- Ilustraciones vectoriales de una o dos formas (pin, ruta, barras) en `surface`, `border-strong` y `primary`. Sin imágenes pesadas ni personajes.
- No hay logotipo definitivo: usa el Wordmark solo en Inicio de sesión. No uses los colores ni el logotipo de Strava.

## Navegación

- Tras iniciar sesión o registrarse se entra a cuatro pestañas: Grabar, Historial, Estadísticas y Perfil (TabBar). Grabar es la principal.
- Grabar: 03 Permiso (solo la primera vez, siempre antes del diálogo del sistema) → 04 Preparar → 05 Grabando ⇄ 05b Pausada → 12 Finalizar → 06 Resumen → Historial.
- Historial → 08 Detalle (atrás, menú Renombrar / Eliminar). Perfil → 11 Editar perfil.
- La barra de pestañas se oculta durante la grabación.

## Reglas de privacidad

- Las tres casillas de consentimiento del registro empiezan sin marcar y "Crear cuenta" no se activa sin las tres; un texto junto al botón dice por qué está desactivado.
- Solo dos casillas se guardan como consentimiento en la tabla `consents`: términos y política (`terms`) y ubicación y actividad física (`location_activity`). "Tengo 16 años o más" es un requisito para registrarse, no un consentimiento guardado; por eso Perfil > Privacidad muestra dos filas.
- No pidas edad, sexo, estatura, fecha de nacimiento ni peso.
- Nombre de usuario y foto son opcionales y se marcan "(opcional)".
- Deja visible la atribución del proveedor del mapa; nada se coloca encima.
- "Eliminar cuenta" va al final del perfil, separada y en `danger`, y pide contraseña.

## Estados

- Carga: skeletons con la forma del contenido (Skeleton), nunca un spinner a pantalla completa.
- Errores: ErrorBanner arriba del contenido con "Reintentar"; los datos no se pierden.
- Vacío: EmptyState con ilustración, título, texto y acción si aplica.
- Guardando: spinner dentro del botón.

## Implementación

React Native con Expo y expo-router; solo móvil, sin hover ni cursores. Mapas con react-native-maps (`MapView` + `Polyline` en `color.primary`, ancho 5). Respeta notch y barra de gestos con `SafeAreaView`. Diseñado a 390 × 844 y verificado a 360 × 800 (tarjeta "Verificación a 360 × 800"). Cada icono, mapa y gráfica lleva `accessibilityLabel` descriptivo.
