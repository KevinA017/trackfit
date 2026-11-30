import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { useColors } from '@/hooks/use-colors';
import { space, typography } from '@/constants/tokens';
import { ActivityCard, type ActivityCardData } from '@/components/ui/ActivityCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorBanner } from '@/components/ui/ErrorBanner';

type Section = { title: string; data: ActivityCardData[] };

type DbActivity = {
  id: string;
  type: string;
  title: string | null;
  started_at: string;
  distance_m: number;
  duration_s: number;
  avg_speed_ms: number;
};

function groupByMonth(activities: ActivityCardData[]): Section[] {
  const map = new Map<string, ActivityCardData[]>();
  for (const a of activities) {
    const key = a.startedAt.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
    const capitalized = key.charAt(0).toUpperCase() + key.slice(1);
    if (!map.has(capitalized)) map.set(capitalized, []);
    map.get(capitalized)!.push(a);
  }
  return Array.from(map.entries()).map(([title, data]) => ({ title, data }));
}

export default function HistorialScreen() {
  const colors = useColors();
  const [activities, setActivities] = useState<ActivityCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const PAGE_SIZE = 20;

  async function fetchActivities(pageNum: number, append = false) {
    if (!append) setLoading(true);
    setError('');

    const { data, error: err } = await supabase
      .from('activities')
      .select('id, type, title, started_at, distance_m, duration_s, avg_speed_ms')
      .order('started_at', { ascending: false })
      .range(pageNum * PAGE_SIZE, (pageNum + 1) * PAGE_SIZE - 1);

    setLoading(false);
    setRefreshing(false);

    if (err) {
      setError('Algo salió mal. Inténtalo de nuevo.');
      return;
    }

    const mapped: ActivityCardData[] = (data as DbActivity[]).map((a) => ({
      id: a.id,
      type: a.type as ActivityCardData['type'],
      title: a.title,
      startedAt: new Date(a.started_at),
      distanceM: a.distance_m,
      durationS: a.duration_s,
      avgSpeedMs: a.avg_speed_ms,
    }));

    if (append) {
      setActivities((prev) => [...prev, ...mapped]);
    } else {
      setActivities(mapped);
    }
    setHasMore(mapped.length === PAGE_SIZE);
  }

  useEffect(() => {
    Promise.resolve().then(() => fetchActivities(0));
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(0);
    setHasMore(true);
    fetchActivities(0);
  }, []);

  function handleLoadMore() {
    if (!hasMore || loading) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchActivities(nextPage, true);
  }

  if (loading && activities.length === 0) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Historial</Text>
        </View>
        <View style={styles.list}>
          <Skeleton count={4} />
        </View>
      </SafeAreaView>
    );
  }

  if (!loading && activities.length === 0 && !error) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.title, { color: colors.text }]}>Historial</Text>
        </View>
        <EmptyState
          title="Aún no tienes actividades"
          body="Graba tu primera salida y aparecerá aquí."
          actionLabel="Grabar actividad"
          onAction={() => router.replace('/(tabs)/grabar' as any)}
        />
      </SafeAreaView>
    );
  }

  const sections = groupByMonth(activities);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[typography.title, { color: colors.text }]}>Historial</Text>
      </View>
      {error ? (
        <ErrorBanner message={error} onRetry={() => fetchActivities(0)} />
      ) : null}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={[typography.label, styles.sectionHeader, { color: colors.textSecondary, backgroundColor: colors.background }]}>
            {title}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ActivityCard
              activity={item}
              onPress={() => router.push(`/(tabs)/historial/${item.id}` as any)}
            />
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary as string}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: space[5],
    paddingTop: space[4],
    paddingBottom: space[2],
  },
  list: {
    paddingHorizontal: space[5],
    gap: space[2],
    paddingBottom: space[6],
  },
  sectionHeader: {
    paddingVertical: space[2],
    textTransform: 'capitalize',
  },
  cardWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: space[2],
  },
});
