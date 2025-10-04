'use client';

import { useSubscriberStore } from '@/lib/store';
import { QueueItem } from '@/components/alerts/QueueItem';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AlertQueuePage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    alerts,
    counselorAlertTab,
    counselorAlertSort,
    setCounselorAlertTab,
    setCounselorAlertSort,
    resolveAlert,
    sendAlertMessage,
    autoPrioritize,
  } = useSubscriberStore();

  // Filter by tab
  const filteredAlerts = alerts.filter((alert) => {
    if (counselorAlertTab === 'all') return true;
    return alert.severity === counselorAlertTab;
  });

  // Sort
  const sortedAlerts = (() => {
    if (counselorAlertSort === 'priority') {
      return autoPrioritize().filter((a) =>
        counselorAlertTab === 'all' ? true : a.severity === counselorAlertTab
      );
    }

    const sorted = [...filteredAlerts];
    if (counselorAlertSort === 'oldest') {
      sorted.sort(
        (a, b) => new Date(a.triggeredAtISO).getTime() - new Date(b.triggeredAtISO).getTime()
      );
    } else if (counselorAlertSort === 'sla') {
      sorted.sort((a, b) => {
        if (!a.dueAtISO && !b.dueAtISO) return 0;
        if (!a.dueAtISO) return 1;
        if (!b.dueAtISO) return -1;
        return new Date(a.dueAtISO).getTime() - new Date(b.dueAtISO).getTime();
      });
    }
    return sorted;
  })();

  const handleOpen = (alertId: string) => {
    router.push(`/alerts/${alertId}`);
  };

  const handleResolve = (alertId: string) => {
    resolveAlert(alertId, 'Resolved from queue');
    toast({
      title: 'Alert resolved',
      description: 'The alert has been marked as resolved.',
    });
  };

  const handleMessage = (alertId: string) => {
    sendAlertMessage(alertId, 'Quick message sent from queue');
    toast({
      title: 'Message sent',
      description: 'A supportive message has been sent to the subscriber.',
    });
  };

  const tabs: Array<{ value: typeof counselorAlertTab; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'critical', label: 'Critical' },
    { value: 'warning', label: 'Warning' },
    { value: 'info', label: 'Info' },
  ];

  const sorts: Array<{ value: typeof counselorAlertSort; label: string }> = [
    { value: 'priority', label: 'Priority' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'sla', label: 'SLA' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Alerts Queue</h1>
          <p className="text-gray-600 mt-1">Prioritized alerts requiring counselor attention</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Tabs */}
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Filter by Severity</label>
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setCounselorAlertTab(tab.value)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      counselorAlertTab === tab.value
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Sort by</label>
              <div className="flex gap-2">
                {sorts.map((sort) => (
                  <button
                    key={sort.value}
                    onClick={() => setCounselorAlertSort(sort.value)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      counselorAlertSort === sort.value
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {sort.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Alert Queue */}
        {sortedAlerts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No alerts in this category.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedAlerts.map((alert) => (
              <QueueItem
                key={alert.id}
                alert={alert}
                onOpen={() => handleOpen(alert.id)}
                onResolve={() => handleResolve(alert.id)}
                onMessage={() => handleMessage(alert.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
