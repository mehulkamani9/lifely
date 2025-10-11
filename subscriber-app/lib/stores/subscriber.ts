import { create } from 'zustand';
import {
  mockSubscriber,
  mockBadges,
  mockMode,
  type Subscriber,
  type Mode,
  type Badges,
} from '@/lib/mock';

interface SubscriberState {
  subscriber: Subscriber;
  mode: Mode;
  badges: Badges;
  explanationMode: 'simple' | 'detailed';

  // Actions
  setMode: (mode: Mode) => void;
  updateBadges: (updates: Partial<Badges>) => void;
  setExplanationMode: (mode: 'simple' | 'detailed') => void;
}

export const useSubscriberStore = create<SubscriberState>((set) => ({
  // Initial state from mock
  subscriber: mockSubscriber,
  mode: mockMode,
  badges: mockBadges,
  explanationMode: 'simple',

  // Actions
  setMode: (mode) =>
    set({ mode }),

  updateBadges: (updates) =>
    set((state) => ({
      badges: { ...state.badges, ...updates },
    })),

  setExplanationMode: (mode) =>
    set({ explanationMode: mode }),
}));
