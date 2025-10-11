import { create } from 'zustand';
import type { DayPlan, Backfill } from '@/lib/mock';
import { mockDayPlan, mockBackfill } from '@/lib/mock';

interface DayPlanState {
  dayPlan: DayPlan;
  backfill: Backfill;

  // Actions
  updateActionStatus: (
    id: string,
    status: 'taken' | 'skipped' | 'paused',
    reason: string | null
  ) => void;
  pauseItem: (id: string, until: string) => void;
  resumeItem: (id: string) => void;
  dismissBackfill: () => void;
}

export const useDayPlanStore = create<DayPlanState>((set) => ({
  // Initial state
  dayPlan: mockDayPlan,
  backfill: mockBackfill,

  // Actions
  updateActionStatus: (id, status, reason) =>
    set((state) => {
      const updatedItems = { ...state.dayPlan.items };
      if (updatedItems[id]) {
        const item = updatedItems[id];
        updatedItems[id] = {
          ...item,
          status,
          ...(status === 'skipped' && reason ? { skipReason: reason } : {}),
          ...(status === 'paused' && reason ? { pauseNote: reason } : {}),
        };
      }

      // Remove from backfill if completed
      const updatedBackfill = { ...state.backfill };
      if (status === 'taken') {
        updatedBackfill.days = updatedBackfill.days
          .map((day) => ({
            ...day,
            itemIds: day.itemIds.filter((itemId) => itemId !== id),
          }))
          .filter((day) => day.itemIds.length > 0);

        updatedBackfill.hasBackfill = updatedBackfill.days.length > 0;
      }

      return {
        dayPlan: {
          ...state.dayPlan,
          items: updatedItems,
        },
        backfill: updatedBackfill,
      };
    }),

  pauseItem: (id, until) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        items: {
          ...state.dayPlan.items,
          [id]: {
            ...state.dayPlan.items[id],
            status: 'paused',
            pausedUntil: until,
          },
        },
      },
    })),

  resumeItem: (id) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        items: {
          ...state.dayPlan.items,
          [id]: {
            ...state.dayPlan.items[id],
            status: 'pending',
            pausedUntil: undefined,
          },
        },
      },
    })),

  dismissBackfill: () =>
    set(() => ({
      backfill: {
        hasBackfill: false,
        days: [],
      },
    })),
}));
