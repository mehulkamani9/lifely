import { create } from 'zustand';
import type { WeeklySummary, MonthlyReview } from '@/lib/mock';

interface EngagementState {
  weeklySummary: WeeklySummary | null;
  monthlyReview: MonthlyReview | null;

  // Actions
  approveWeekly: () => void;
  approveMonthly: () => void;
}

export const useEngagementStore = create<EngagementState>(() => ({
  weeklySummary: null,
  monthlyReview: null,

  approveWeekly: () => {
    console.log('Weekly summary approved');
  },

  approveMonthly: () => {
    console.log('Monthly review approved');
  },
}));
