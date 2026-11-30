import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { radius, space, typography } from '@/constants/tokens';
import { SegmentedControl, type Period } from '@/components/ui/SegmentedControl';
import { ActivityTypeSelector } from '@/components/ui/ActivityTypeSelector';
import { MetricCard } from '@/components/ui/MetricCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import {
  formatDistance,
  formatDuration,
  formatPace,
  formatSpeed,
  formatElevation,
  formatWeekLabel,
  startOfWeek,
  type ActivityType,
} from '@/lib/format';

type FilterType = ActivityType | 'all';

type DbActivity = {
  id: string;
  type: string;
  started_at: string;
  distance_m: number;
  duration_s: number;
  avg_speed_ms: number;
  elevation_gain_m: number;
};

type PersonalRecord = {
  type: string;
  longest_distance_m: number;
  longest_duration_s: number;
  best_avg_speed_ms: number;
  max_elevation_gain_m: number;
};

type WeekData = { weekLabel: string; distanceM: number; isCurrent: boolean };

function getWeekStart(d: Date): Date {
  return startOfWeek(d);
}

function isSameWeek(a: Date, b: Date): boolean {
  return getWeekStart(a).getTime() === getWeekStart(b).getTime();
}

function filterByPeriod(activities: DbActivity[], period: Period, type: FilterType): DbActivity[] {
  const now = new Date();
  let result = activities;

  if (type !== 'all') {
    result = result.filter((a) => a.type === type);
  }

  if (period === 'week') {
    const weekStart = getWeekStart(now);
    result = result.filter((a) => new Date(a.started_at) >= weekStart);
  } else if (period === 'month') {
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    result = result.filter((a) => new Date(a.started_at) >= monthStart);
  }

  return result;
}

function buildWeeklyBars(activities: DbActivity[], type: FilterType): WeekData[] {
  const now = new Date();
  const weeks: WeekData[] = [];

  for (let i = 7; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i * 7);
    const ws = getWeekStart(d);
    const we = new Date(ws);
    we.setDate(we.getDate() + 7);

    const weekActivities = activities.filter((a) => {
      const ad = new Date(a.started_at);
      return ad >= ws && ad < we && (type === 'all' || a.type === type);
    });

    const distanceM = weekActivities.reduce((sum, a) => sum + a.distance_m, 0);
    weeks.push({ weekLabel: formatWeekLabel(ws), distanceM, isCurrent: isSameWeek(ws, now) });
  }

  return weeks;
}

function BarChart({ weeks, colors }: { weeks: WeekData[]; colors: ReturnType<typeof useColors> }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const maxDist = Math.max(...weeks.map((w) => w.distanceM), 1);
  const barWidth = 28;
  const chartH = 120;
  const gap = 8;
  const totalW = weeks.length * (barWidth + gap);

  return (
    <View style={barStyles.container} accessible accessibilityLabel="Gráfica de barras de distancia por semana">
      <Svg width={totalW} height={chartH + 20}>
        {weeks.map((w, i) => {
          const h = Math.max((w.distanceM / maxDist) * chartH, 2);
          const x = i * (barWidth + gap);
          const y = chartH - h;
          const isSelected = selectedIdx === i;
          const barColor = w.isCurrent ? colors.primary : colors.border;

          return (
            <Rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={h}
              rx={4}
              fill={isSelected ? colors.primary : barColor}
              onPress={() => setSelectedIdx(isSelected ? null : i)}
              accessibilityLabel={`${w.weekLabel}: ${formatDistance(w.distanceM)}`}
            />
          );
        })}
        {selectedIdx !== null && (
          <SvgText
            x={selectedIdx * (barWidth + gap) + barWidth / 2}
            y={chartH - Math.max((weeks[selectedIdx].distanceM / maxDist) * chartH, 2) - 6}
            textAnchor="middle"
            fill={colors.text as string}
            fontSize="11"
          >
            {formatDistance(weeks[selectedIdx].distanceM)}
          </SvgText>
        )}
      </Svg>
    </View>
  );
}

const barStyles = StyleSheet.create({
  container: { paddingHorizontal: space[5] },
});

export default function EstadisticasScreen() {
  const colors = useColors();
  const [period, setPeriod] = useState<Period>('week');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [activities, setActivities] = useState<DbActivity[]>([]);
  const [records, setRecords] = useState<PersonalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');

    const eightWeeksAgo = new Date();
    eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56);

    const [actResult, recResult] = await Promise.all([
      supabase
        .from('activities')
        .select('id, type, started_at, distance_m, duration_s, avg_speed_ms, elevation_gain_m')
        .gte('started_at', eightWeeksAgo.toISOString())
        .order('started_at', { ascending: false }),
      supabase.from('personal_records').select('*'),
    ]);

    setLoading(false);

    if (actResult.error || recResult.error) {
      setError('Algo salió mal. Inténtalo de nuevo.');
      return;
    }

    setActivities(actResult.data as DbActivity[]);
    setRecords(recResult.data as PersonalRecord[]);
  }

  useEffect(() => {
    Promise.resolve().then(() => loadData());
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Estadísticas</Text>
        </View>
        <View style={styles.content}>
          <Skeleton count={4} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Estadísticas</Text>
        </View>
        <ErrorBanner message={error} onRetry={loadData} />
      </SafeAreaView>
    );
  }

  if (activities.length === 0) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Estadísticas</Text>
        </View>
        <EmptyState
          title="Todavía no hay datos"
          body="Cuando registres actividades verás aquí tu progreso."
        />
      </SafeAreaView>
    );
  }

  const filtered = filterByPeriod(activities, period, filterType);
  const totalDist = filtered.reduce((s, a) => s + a.distance_m, 0);
  const totalDur = filtered.reduce((s, a) => s + a.duration_s, 0);
  const totalElev = filtered.reduce((s, a) => s + a.elevation_gain_m, 0);

  const weeklyBars = buildWeeklyBars(activities, filterType);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Estadísticas</Text>
        </View>

        <View style={styles.controls}>
          <SegmentedControl value={period} onChange={setPeriod} />
          <ActivityTypeSelector value={filterType} onChange={(v) => setFilterType(v as FilterType)} showAll />
        </View>

        <View style={styles.summaryCards}>
          <View style={styles.metricsRow}>
            <MetricCard label="Distancia" value={formatDistance(totalDist).replace(' km', '')} unit="km" icon="location-outline" />
            <MetricCard label="Tiempo" value={formatDuration(totalDur)} icon="timer-outline" />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard label="Actividades" value={String(filtered.length)} icon="stats-chart-outline" />
            <MetricCard label="Desnivel" value={formatElevation(totalElev).replace(' m', '')} unit="m" icon="git-commit-outline" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Últimas 8 semanas</Text>
          <BarChart weeks={weeklyBars} colors={colors} />
        </View>

        {records.length > 0 && (
          <View style={styles.section}>
            <Text style={[typography.subtitle, { color: colors.text }]}>Récords personales</Text>
            {records
              .filter((r) => filterType === 'all' || r.type === filterType)
              .map((r) => (
                <RecordRow key={r.type} record={r} colors={colors} />
              ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function RecordRow({ record, colors }: { record: PersonalRecord; colors: ReturnType<typeof useColors> }) {
  const type = record.type as ActivityType;
  const pace = record.best_avg_speed_ms > 0 ? 1000 / record.best_avg_speed_ms : 0;

  return (
    <View style={[recStyles.row, { backgroundColor: colors.surface, borderRadius: radius.card }]}>
      <Text style={[typography.label, { color: colors.textSecondary, width: 72 }]}>
        {type === 'run' ? 'Correr' : type === 'walk' ? 'Caminar' : 'Bici'}
      </Text>
      <View style={recStyles.records}>
        <RecordItem label="Distancia" value={formatDistance(record.longest_distance_m)} colors={colors} />
        <RecordItem label="Tiempo" value={formatDuration(record.longest_duration_s)} colors={colors} />
        {type === 'bike'
          ? <RecordItem label="Velocidad" value={formatSpeed(record.best_avg_speed_ms)} colors={colors} />
          : <RecordItem label="Ritmo" value={formatPace(pace, 1000)} colors={colors} />
        }
        <RecordItem label="Desnivel" value={formatElevation(record.max_elevation_gain_m)} colors={colors} />
      </View>
    </View>
  );
}

function RecordItem({ label, value, colors }: { label: string; value: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View>
      <Text style={[typography.label, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[typography.metricCard, { color: colors.text, fontSize: 16 }]}>{value}</Text>
    </View>
  );
}

const recStyles = StyleSheet.create({
  row: { flexDirection: 'row', padding: space[4], gap: space[4], alignItems: 'flex-start' },
  records: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: space[4] },
});

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: space[5],
    paddingTop: space[4],
    paddingBottom: space[2],
  },
  content: { padding: space[5] },
  scroll: { gap: space[5], paddingBottom: space[8] },
  controls: { paddingHorizontal: space[5], gap: space[3] },
  summaryCards: { paddingHorizontal: space[5], gap: space[3] },
  metricsRow: { flexDirection: 'row', gap: space[3] },
  section: { paddingHorizontal: space[5], gap: space[3] },
});
