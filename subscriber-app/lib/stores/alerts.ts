import { create } from 'zustand';
import type { AlertData, CounselorActionLog } from '@/lib/mock';
import { mockAlerts, mockAlertLogs } from '@/lib/mock';

interface AlertsState {
  alerts: AlertData[];
  alertLogs: CounselorActionLog[];
  subscriberAlertFilter: 'all' | 'today' | 'info' | 'warning' | 'critical';

  // Actions
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  escalateAlert: (alertId: string) => void;
  setAlertFilter: (filter: 'all' | 'today' | 'info' | 'warning' | 'critical') => void;
}

export const useAlertsStore = create<AlertsState>((set) => ({
  // Initial state
  alerts: mockAlerts,
  alertLogs: mockAlertLogs,
  subscriberAlertFilter: 'all',

  // Actions
  acknowledgeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: 'acknowledged' as const }
          : alert
      ),
    })),

  resolveAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: 'resolved' as const }
          : alert
      ),
    })),

  escalateAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId
          ? { ...alert, severity: 'critical' as const }
          : alert
      ),
    })),

  setAlertFilter: (filter) =>
    set({ subscriberAlertFilter: filter }),
}));
