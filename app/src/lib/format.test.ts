import {
  formatDistance,
  formatDuration,
  formatPace,
  formatSpeed,
  formatElevation,
  formatWeekLabel,
  formatMemberSince,
  defaultTitle,
  startOfWeek,
} from './format';

describe('formatDistance', () => {
  it('formats meters to km with 2 decimals', () => {
    expect(formatDistance(5120)).toBe('5.12 km');
    expect(formatDistance(3200)).toBe('3.20 km');
    expect(formatDistance(18400)).toBe('18.40 km');
  });
  it('handles zero', () => {
    expect(formatDistance(0)).toBe('0.00 km');
  });
});

describe('formatDuration', () => {
  it('formats < 1 h as mm:ss', () => {
    expect(formatDuration(31 * 60 + 12)).toBe('31:12');
    expect(formatDuration(5 * 60)).toBe('05:00');
  });
  it('formats ≥ 1 h as h:mm:ss', () => {
    expect(formatDuration(64 * 60 + 12)).toBe('01:04:12');
    expect(formatDuration(3600)).toBe('1:00:00');
  });
  it('rounds seconds', () => {
    expect(formatDuration(59.7)).toBe('01:00');
  });
});

describe('formatPace', () => {
  it('formats pace in min/km', () => {
    // 31m12s over 5.12 km → 6:06 /km
    expect(formatPace(31 * 60 + 12, 5120)).toBe('6:06 /km');
  });
  it('returns placeholder for zero distance', () => {
    expect(formatPace(100, 0)).toBe('–:– /km');
  });
});

describe('formatSpeed', () => {
  it('converts m/s to km/h with 1 decimal', () => {
    // 18.4km in 52m40s → 21.0 km/h → speed ≈ 5.833 m/s
    expect(formatSpeed(5.8333)).toBe('21.0 km/h');
  });
});

describe('formatElevation', () => {
  it('rounds to integer meters', () => {
    expect(formatElevation(34)).toBe('34 m');
    expect(formatElevation(34.7)).toBe('35 m');
  });
});

describe('startOfWeek', () => {
  it('returns Monday for a Thursday', () => {
    // Nov 28, 2026 is a Saturday
    const date = new Date('2026-11-28T10:00:00');
    const mon = startOfWeek(date);
    expect(mon.getDay()).toBe(1); // Monday
  });
  it('returns Monday for a Sunday', () => {
    const sun = new Date('2026-11-29T00:00:00'); // Sunday
    const mon = startOfWeek(sun);
    expect(mon.getDay()).toBe(1);
    expect(mon.getDate()).toBe(23); // Nov 23
  });
});

describe('formatWeekLabel', () => {
  it('returns "Semana del X mes"', () => {
    const result = formatWeekLabel(new Date('2026-11-28'));
    expect(result).toMatch(/^Semana del /);
  });
});

describe('formatMemberSince', () => {
  it('returns month and year in Spanish', () => {
    const result = formatMemberSince(new Date('2026-11-01'));
    expect(result).toMatch(/noviembre/i);
    expect(result).toContain('2026');
  });
});

describe('defaultTitle', () => {
  it('morning run', () => {
    expect(defaultTitle('run', new Date('2026-11-28T07:15:00'))).toBe('Carrera de la mañana');
  });
  it('afternoon walk', () => {
    expect(defaultTitle('walk', new Date('2026-11-28T14:00:00'))).toBe('Caminata de la tarde');
  });
  it('night bike', () => {
    expect(defaultTitle('bike', new Date('2026-11-28T21:00:00'))).toBe('Paseo en bici de la noche');
  });
});
