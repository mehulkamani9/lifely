import { create } from 'zustand';
import {
  mockPlannedMeals,
  mockMealLogs,
  mockHydration,
  mockMacroInsights,
  mockMicroInsights,
  mockFAS,
  type PlannedMeal,
  type MealLog,
  type HydrationDay,
  type MacroInsights,
  type MicroInsights,
  type FAS,
  type MealTimeLabel,
  type PlateScore,
  type MealTag,
} from '@/lib/mock';
import { calculateFAS } from '@/lib/fasCalculator';

interface MealsState {
  plannedMeals: PlannedMeal[];
  mealLogs: MealLog[];
  hydration: Record<string, HydrationDay>;
  macroInsights: MacroInsights;
  microInsights: MicroInsights;
  fas: FAS;

  // Actions
  logPlannedHad: (timeLabel: MealTimeLabel) => void;
  logUnplanned: (
    timeLabel: MealTimeLabel,
    plateScore: PlateScore,
    tags: MealTag[]
  ) => void;
  logSkipped: (timeLabel: MealTimeLabel, reason?: string) => void;
  incrementHydration: (dateISO: string) => void;
  decrementHydration: (dateISO: string) => void;
  setHydration: (dateISO: string, completed: number) => void;
  recalcFAS: () => void;
}

export const useMealsStore = create<MealsState>((set) => ({
  // Initial state from mock
  plannedMeals: mockPlannedMeals,
  mealLogs: mockMealLogs,
  hydration: mockHydration,
  macroInsights: mockMacroInsights,
  microInsights: mockMicroInsights,
  fas: mockFAS,

  // Actions
  logPlannedHad: (timeLabel) =>
    set((state) => {
      const newLog: MealLog = {
        id: `log_${Date.now()}`,
        dateISO: new Date().toISOString().split('T')[0],
        timeLabel,
        planned: true,
        plate: 'balanced',
        tags: [],
      };

      const updatedLogs = [newLog, ...state.mealLogs];
      const newFAS = calculateFAS(updatedLogs, state.hydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        mealLogs: updatedLogs,
        fas: newFAS,
      };
    }),

  logUnplanned: (timeLabel, plateScore, tags) =>
    set((state) => {
      const newLog: MealLog = {
        id: `log_${Date.now()}`,
        dateISO: new Date().toISOString().split('T')[0],
        timeLabel,
        planned: false,
        plate: plateScore,
        tags,
      };

      const updatedLogs = [newLog, ...state.mealLogs];
      const newFAS = calculateFAS(updatedLogs, state.hydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        mealLogs: updatedLogs,
        fas: newFAS,
      };
    }),

  logSkipped: (timeLabel) =>
    set((state) => {
      const newLog: MealLog = {
        id: `log_${Date.now()}`,
        dateISO: new Date().toISOString().split('T')[0],
        timeLabel,
        planned: false,
        plate: 'light',
        tags: [],
      };

      const updatedLogs = [newLog, ...state.mealLogs];
      const newFAS = calculateFAS(updatedLogs, state.hydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        mealLogs: updatedLogs,
        fas: newFAS,
      };
    }),

  incrementHydration: (dateISO) =>
    set((state) => {
      const currentHydration = state.hydration[dateISO] || { dateISO, goal: 8, completed: 0 };
      const updatedHydration = {
        ...state.hydration,
        [dateISO]: {
          ...currentHydration,
          completed: Math.min(currentHydration.completed + 1, currentHydration.goal + 4),
        },
      };

      const newFAS = calculateFAS(state.mealLogs, updatedHydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
      };
    }),

  decrementHydration: (dateISO) =>
    set((state) => {
      const currentHydration = state.hydration[dateISO] || { dateISO, goal: 8, completed: 0 };
      const updatedHydration = {
        ...state.hydration,
        [dateISO]: {
          ...currentHydration,
          completed: Math.max(currentHydration.completed - 1, 0),
        },
      };

      const newFAS = calculateFAS(state.mealLogs, updatedHydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
      };
    }),

  setHydration: (dateISO, completed) =>
    set((state) => {
      const currentHydration = state.hydration[dateISO] || { dateISO, goal: 8, completed: 0 };
      const updatedHydration = {
        ...state.hydration,
        [dateISO]: {
          ...currentHydration,
          completed,
        },
      };

      const newFAS = calculateFAS(state.mealLogs, updatedHydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
      };
    }),

  recalcFAS: () =>
    set((state) => {
      const newFAS = calculateFAS(state.mealLogs, state.hydration, { farali: false, travel: false, flare: false, festival: false }, state.fas.score);
      return { fas: newFAS };
    }),
}));
