export type ActivityType = 'run' | 'walk' | 'bike';

/** "5.12 km" */
export function formatDistance(meters: number): string {
  return `${(meters / 1000).toFixed(2)} km`;
}

/** "31:12" (< 1 h) or "1:04:12" (≥ 1 h) */
export function formatDuration(seconds: number): string {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  if (h > 0) return `${h}:${mm}:${ss}`;
  return `${mm}:${ss}`;
}

/** "6:06 /km" — para Correr y Caminar */
export function formatPace(durationSeconds: number, distanceMeters: number): string {
  if (distanceMeters <= 0) return '–:– /km';
  const paceSecondsPerKm = (durationSeconds / distanceMeters) * 1000;
  const m = Math.floor(paceSecondsPerKm / 60);
  const s = Math.round(paceSecondsPerKm % 60);
  return `${m}:${String(s).padStart(2, '0')} /km`;
}

/** "21.0 km/h" — solo para Bici */
export function formatSpeed(speedMs: number): string {
  return `${(speedMs * 3.6).toFixed(1)} km/h`;
}

/** "34 m" */
export function formatElevation(meters: number): string {
  return `${Math.round(meters)} m`;
}

/** "sáb 28 nov 2026, 7:15 a. m." */
export function formatActivityDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('es-MX', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/** "Semana del 24 nov" — lunes de la semana */
export function formatWeekLabel(date: Date): string {
  const monday = startOfWeek(date);
  return `Semana del ${monday.toLocaleString('es-MX', { day: 'numeric', month: 'short' })}`;
}

/** Lunes de la semana que contiene `date` */
export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sun
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** "noviembre 2026" */
export function formatMemberSince(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('es-MX', { month: 'long', year: 'numeric' });
}

/** "28 nov 2026" */
export function formatConsentDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
}

const TYPE_LABEL: Record<ActivityType, string> = {
  run: 'Correr',
  walk: 'Caminar',
  bike: 'Bici',
};

const BASE_TITLE: Record<ActivityType, string> = {
  run: 'Carrera',
  walk: 'Caminata',
  bike: 'Paseo en bici',
};

function timeOfDay(hour: number): string {
  if (hour >= 5 && hour < 12) return 'de la mañana';
  if (hour >= 12 && hour < 19) return 'de la tarde';
  return 'de la noche';
}

/** "Carrera de la mañana" según el tipo y la hora de inicio */
export function defaultTitle(type: ActivityType, startedAt: Date | string): string {
  const d = typeof startedAt === 'string' ? new Date(startedAt) : startedAt;
  return `${BASE_TITLE[type]} ${timeOfDay(d.getHours())}`;
}

/** "Correr", "Caminar", "Bici" */
export function typeLabel(type: ActivityType): string {
  return TYPE_LABEL[type];
}

/** Ritmo o velocidad según el tipo */
export function formatPaceOrSpeed(
  durationSeconds: number,
  distanceMeters: number,
  avgSpeedMs: number,
  type: ActivityType
): string {
  if (type === 'bike') return formatSpeed(avgSpeedMs);
  return formatPace(durationSeconds, distanceMeters);
}
