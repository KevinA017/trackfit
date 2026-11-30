/**
 * TrackFit — tokens de diseño.
 * Generado desde docs/design/tokens.json. Si cambias un valor, cámbialo allí también.
 */

import type { TextStyle } from 'react-native';

export const palette = {
  light: {
    primary: '#0B7F5D',  // Botón Iniciar, ruta en el mapa, acciones principales, pestaña activa
    onPrimary: '#FFFFFF',  // Texto e iconos sobre un relleno `primary`
    primarySoft: '#ECF8F2',  // Fondo del chip de tipo seleccionado, del segmento activo y del círculo de precisión GPS
    danger: '#C9271B',  // Finalizar, Descartar, Eliminar, errores de campo
    onDanger: '#FFFFFF',  // Texto sobre un relleno `danger`
    dangerSoft: '#FEE4E2',  // Fondo del banner de error
    warning: '#A15C07',  // Texto e icono del aviso de señal GPS débil, sobre `warning-soft`
    warningSoft: '#FEF7C3',  // Fondo del banner de GPS débil y del indicador GPS débil
    background: '#FFFFFF',  // Fondo de pantalla
    surface: '#F4F6F8',  // Tarjetas, campos de texto, panel de métricas
    surfaceRaised: '#FFFFFF',  // Hojas inferiores y panel flotante sobre el mapa; en claro se separa con `shadow-sheet`
    text: '#111827',  // Texto principal y métricas, sobre `background`, `surface` y `surface-raised`
    textSecondary: '#5B6573',  // Etiquetas, unidades y datos secundarios, sobre `background`, `surface` y `border` (botón desactivado)
    border: '#E2E6EB',  // Separadores, bordes de tarjeta y relleno del botón desactivado
    borderStrong: '#8A94A3',  // Borde de campos, casillas y controles (≥3:1 sobre `background`)
    focus: '#0B7F5D',  // Anillo de foco de 2 px, separado 2 px del control
    scrim: 'rgba(11,15,20,0.48)',  // Velo detrás de las hojas de confirmación
    typeRun: '#B0390A',  // Icono y texto del tipo Correr, sobre `type-run-soft`
    typeRunSoft: '#FDEBDD',  // Fondo del chip e icono de Correr
    typeWalk: '#175CD3',  // Icono y texto del tipo Caminar, sobre `type-walk-soft`
    typeWalkSoft: '#E0EEFB',  // Fondo del chip e icono de Caminar
    typeBike: '#7A3EC8',  // Icono y texto del tipo Bici, sobre `type-bike-soft`
    typeBikeSoft: '#F1E8FB',  // Fondo del chip e icono de Bici
    mapLand: '#EEF1EC',  // Fondo del marcador de posición del mapa (estilo claro / oscuro de react-native-maps)
    mapRoad: '#FFFFFF',  // Calles del mapa de ejemplo
    mapPark: '#D7EBD9',  // Parques del mapa de ejemplo
    mapWater: '#CFE3F2',  // Agua del mapa de ejemplo
  },
  dark: {
    primary: '#34D399',
    onPrimary: '#0B0F14',
    primarySoft: '#0F2A21',
    danger: '#F97066',
    onDanger: '#0B0F14',
    dangerSoft: '#3A1513',
    warning: '#FDE272',
    warningSoft: '#3A2E0C',
    background: '#0B0F14',
    surface: '#151B23',
    surfaceRaised: '#1C2430',
    text: '#F3F4F6',
    textSecondary: '#9AA4B2',
    border: '#263040',
    borderStrong: '#6B7584',
    focus: '#34D399',
    scrim: 'rgba(0,0,0,0.64)',
    typeRun: '#FDB022',
    typeRunSoft: '#3A2414',
    typeWalk: '#84ADFF',
    typeWalkSoft: '#14273D',
    typeBike: '#C4A5F5',
    typeBikeSoft: '#2A1F3D',
    mapLand: '#121820',
    mapRoad: '#232C38',
    mapPark: '#17261F',
    mapWater: '#10202E',
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ColorName = keyof typeof palette.light;

/** Rejilla de 8. Margen lateral de pantalla: space[5]. */
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 12: 48 } as const;

export const radius = { field: 12, card: 16, sheet: 24, pill: 999 } as const;

/** button: alto de botones principales; touch: objetivo táctil mínimo. */
export const size = { button: 56, touch: 48, field: 52, tabbar: 64 } as const;

export const shadow = {
  light: {
    sheet: '0 -4px 24px rgba(17,24,39,0.12)',
    float: '0 2px 8px rgba(17,24,39,0.16)',
  },
  dark: {
    sheet: '0 -4px 24px rgba(0,0,0,0.5)',
    float: '0 2px 8px rgba(0,0,0,0.6)',
  },
} as const;

/** Fuente: Inter o la del sistema. Las métricas siempre en cifras tabulares. */
export const typography = {
  /** Tiempo y distancia mientras se graba. Siempre con `.tf-tnum` (cifras tabulares). */
  metric: { fontSize: 56, lineHeight: 60, fontWeight: '600', letterSpacing: -1, fontVariant: ['tabular-nums'] },
  /** Valor de las tarjetas de métrica, ritmo y desnivel al grabar. Cifras tabulares. Adición al brief: puente entre Métrica grande y Subtítulo. */
  metricCard: { fontSize: 24, lineHeight: 30, fontWeight: '600', fontVariant: ['tabular-nums'] },
  /** Título de pantalla. */
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  /** Secciones, títulos de tarjeta y de hoja. */
  subtitle: { fontSize: 20, lineHeight: 26, fontWeight: '600' },
  /** Texto general, campos y botones (botones en 600). */
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  /** Unidades, ayudas, etiquetas de métrica y pestañas. */
  label: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
} satisfies Record<string, TextStyle>;

/** Usar en cualquier número que cambie en pantalla (tiempo, distancia, ritmo). */
export const tabularNums: TextStyle = { fontVariant: ['tabular-nums'] };
