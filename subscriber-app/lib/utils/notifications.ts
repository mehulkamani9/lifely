import { AlertData } from '@/lib/mock';

interface Notification {
  type: 'counselor' | 'critical' | 'warning' | 'info';
  message: string;
  id: string;
}

/**
 * Get the highest priority notification to display
 * Priority: Counselor messages > Critical alerts > Warning alerts > Info alerts
 */
export function getTopNotification(
  alerts: AlertData[],
  counselorMessages?: { unread: number; latest?: string }
): Notification | null {
  // Priority 1: Unread counselor messages
  if (counselorMessages?.unread && counselorMessages.latest) {
    return {
      type: 'counselor',
      message: counselorMessages.latest,
      id: 'counselor-latest',
    };
  }

  // Priority 2: Critical alerts
  const criticalAlert = alerts.find(
    (a) => a.status === 'new' && a.severity === 'critical'
  );
  if (criticalAlert) {
    return {
      type: 'critical',
      message: criticalAlert.message,
      id: criticalAlert.id,
    };
  }

  // Priority 3: Warning alerts
  const warningAlert = alerts.find(
    (a) => a.status === 'new' && a.severity === 'warning'
  );
  if (warningAlert) {
    return {
      type: 'warning',
      message: warningAlert.message,
      id: warningAlert.id,
    };
  }

  // Priority 4: Info alerts
  const infoAlert = alerts.find(
    (a) => a.status === 'new' && a.severity === 'info'
  );
  if (infoAlert) {
    return {
      type: 'info',
      message: infoAlert.message,
      id: infoAlert.id,
    };
  }

  return null;
}
