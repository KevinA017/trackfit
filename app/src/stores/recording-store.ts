import { create } from 'zustand';
import type { ActivityType } from '@/lib/format';

export type RecordingStatus = 'idle' | 'recording' | 'paused';

export type GpsPoint = {
  latitude: number;
  longitude: number;
  altitude: number | null;
  timestamp: number;
  accuracy: number | null;
};

type RecordingState = {
  status: RecordingStatus;
  activityType: ActivityType;
  startedAt: Date | null;
  points: GpsPoint[];
  elapsedSeconds: number;
  distanceMeters: number;
  elevationGainMeters: number;
  currentSpeedMs: number;
  currentAccuracyMeters: number | null;

  setActivityType: (type: ActivityType) => void;
  startRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;
  addPoint: (point: GpsPoint) => void;
  tick: () => void;
  reset: () => void;
};

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const useRecordingStore = create<RecordingState>((set, get) => ({
  status: 'idle',
  activityType: 'run',
  startedAt: null,
  points: [],
  elapsedSeconds: 0,
  distanceMeters: 0,
  elevationGainMeters: 0,
  currentSpeedMs: 0,
  currentAccuracyMeters: null,

  setActivityType: (type) => set({ activityType: type }),

  startRecording: () =>
    set({ status: 'recording', startedAt: new Date(), points: [], elapsedSeconds: 0, distanceMeters: 0, elevationGainMeters: 0 }),

  pauseRecording: () => set({ status: 'paused' }),

  resumeRecording: () => set({ status: 'recording' }),

  addPoint: (point) => {
    const { points, status } = get();
    if (status !== 'recording') return;

    const prev = points.length > 0 ? points[points.length - 1] : null;
    let additionalDistance = 0;
    let additionalElevation = 0;

    if (prev) {
      additionalDistance = haversineMeters(prev.latitude, prev.longitude, point.latitude, point.longitude);
      if (point.altitude !== null && prev.altitude !== null && point.altitude > prev.altitude) {
        additionalElevation = point.altitude - prev.altitude;
      }
    }

    const speedMs = prev
      ? additionalDistance / Math.max((point.timestamp - prev.timestamp) / 1000, 1)
      : 0;

    set((s) => ({
      points: [...s.points, point],
      distanceMeters: s.distanceMeters + additionalDistance,
      elevationGainMeters: s.elevationGainMeters + additionalElevation,
      currentSpeedMs: speedMs,
      currentAccuracyMeters: point.accuracy,
    }));
  },

  tick: () => {
    if (get().status === 'recording') {
      set((s) => ({ elapsedSeconds: s.elapsedSeconds + 1 }));
    }
  },

  reset: () =>
    set({
      status: 'idle',
      startedAt: null,
      points: [],
      elapsedSeconds: 0,
      distanceMeters: 0,
      elevationGainMeters: 0,
      currentSpeedMs: 0,
      currentAccuracyMeters: null,
    }),
}));
