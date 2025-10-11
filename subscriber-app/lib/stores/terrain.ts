import { create } from 'zustand';
import {
  mockHMS,
  mockHMSTerrain,
  mockAxes,
  mockTerrainInsights,
  mockRedFlag,
  type HMS,
  type HMSTerrain,
  type AxisScore,
  type RedFlag,
} from '@/lib/mock';
import { calculateHMS, calculateAxes } from '@/lib/terrainCalculator';

interface TerrainState {
  hms: HMS;
  hmsTerrain: HMSTerrain;
  axes: AxisScore[];
  terrainInsights: string[];
  redFlag: RedFlag | null;
  simpleDetailedPrefs: Record<string, 'simple' | 'detailed'>;

  // Actions
  recalcHMS: () => void;
  recalcAxes: () => void;
  setSimpleDetailedPref: (key: string, pref: 'simple' | 'detailed') => void;
}

export const useTerrainStore = create<TerrainState>((set) => ({
  // Initial state from mock
  hms: mockHMS,
  hmsTerrain: mockHMSTerrain,
  axes: mockAxes,
  terrainInsights: mockTerrainInsights,
  redFlag: mockRedFlag,
  simpleDetailedPrefs: {
    fas: 'simple',
    hms: 'simple',
    terrain: 'simple',
  },

  // Actions
  recalcHMS: () =>
    set((state) => {
      // In a real app, this would use actual factors
      const factors = {
        adherencePct: 85,
        fas: state.hms.score,
        symptomsDelta: 0,
        lifestyleScore: 80,
      };
      const newHMSTerrain = calculateHMS(factors, state.hms.score);
      return {
        hms: {
          score: newHMSTerrain.score,
          trend: newHMSTerrain.trend,
          focusLine: newHMSTerrain.focusLine || state.hms.focusLine,
        },
        hmsTerrain: newHMSTerrain,
      };
    }),

  recalcAxes: () =>
    set((state) => {
      // In a real app, this would calculate based on actual data
      const newAxes = calculateAxes(state.hms.score, state.axes, state.axes);
      return { axes: newAxes };
    }),

  setSimpleDetailedPref: (key, pref) =>
    set((state) => ({
      simpleDetailedPrefs: {
        ...state.simpleDetailedPrefs,
        [key]: pref,
      },
    })),
}));
