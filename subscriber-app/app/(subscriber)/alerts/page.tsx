'use client';

import { useSubscriberStore } from '@/lib/store';
import { AlertCard } from '@/components/alerts/AlertCard';
import { useRouter } from 'next/navigation';
import { Bell } from 'lucide-react';
import { ROUTES } from '@/lib/routes';

export default function AlertsPage() {
  const router = useRouter();
  const { alerts, subscriberAlertFilter, setSubAlertFilter } = useSubscriberStore();

  // Filter alerts for current subscriber (in real app, filter by subscriberId)
  const subscriberId = 'sub-001';
  const myAlerts = alerts.filter((a) => a.subscriberId === subscriberId);

  // Apply filter
  const filteredAlerts = myAlerts.filter((alert) => {
    if (subscriberAlertFilter === 'all') return true;
    if (subscriberAlertFilter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      const alertDate = alert.triggeredAtISO.split('T')[0];
      return alertDate === today;
    }
    return alert.severity === subscriberAlertFilter;
  });

  // Sort newest to oldest
  const sortedAlerts = [...filteredAlerts].sort(
    (a, b) => new Date(b.triggeredAtISO).getTime() - new Date(a.triggeredAtISO).getTime()
  );

  const handleCtaClick = (alert: typeof alerts[0]) => {
    switch (alert.type) {
      case 'missed_dose':
        router.push(ROUTES.MORE_DAY_VIEW);
        break;
      case 'stock_risk':
        router.push(ROUTES.PROTOCOL);
        break;
      case 'diet_slump':
        router.push(ROUTES.MEALS);
        break;
      case 'critical_pause':
      case 'red_flag':
        // In real app, navigate to messages
        window.alert('Message counselor feature coming soon');
        break;
    }
  };

  const filters: Array<{ value: typeof subscriberAlertFilter; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'today', label: 'Today' },
    { value: 'info', label: 'Info' },
    { value: 'warning', label: 'Warning' },
    { value: 'critical', label: 'Critical' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Alerts & Guidance</h1>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSubAlertFilter(filter.value)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                subscriberAlertFilter === filter.value
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Alert list */}
        {sortedAlerts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">All clear. We&apos;ll let you know if anything needs attention.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} onCtaClick={() => handleCtaClick(alert)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
