# MapPlaceholder

Marcador de posición del mapa: calles, parques y agua de ejemplo, con la ruta en `primary`.

- En código es `react-native-maps` (`MapView` con `Polyline` de color `color.primary`, ancho 5). No diseñes un estilo de mapa personalizado: usa el estilo claro u oscuro del proveedor.
- Inicio: círculo `primary`; fin: cuadrado `text`, ambos con borde `background` de 3.
- Posición actual: punto `primary` con círculo de precisión al 16 %.
- Deja visible la atribución del proveedor ("Maps" y "Legal" en las maquetas); no pongas paneles ni botones encima.
- `accessibilityLabel` que describa el mapa: "Mapa con la ruta completa, inicio y fin".
