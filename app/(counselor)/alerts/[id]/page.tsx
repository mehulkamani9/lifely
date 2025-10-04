'use client';

import { useSubscriberStore } from '@/lib/store';
import { AlertDetailPanel } from '@/components/alerts/AlertDetailPanel';
import { ActionBar } from '@/components/alerts/ActionBar';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function AlertDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const alertId = params.id as string;

  const {
    alerts,
    alertLogs,
    acknowledgeAlert,
    sendAlertMessage,
    activateSimplifiedPlan,
    scheduleFollowup,
    escalateAlert,
    resolveAlert,
  } = useSubscriberStore();

  const alert = alerts.find((a) => a.id === alertId);

  if (!alert) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Alert not found</h1>
          <Button variant="outline" onClick={() => router.back()} className="mt-4">
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const handleAcknowledge = () => {
    acknowledgeAlert(alertId);
    toast({
      title: 'Alert acknowledged',
      description: 'The alert has been acknowledged and SLA timer stopped.',
    });
  };

  const handleMessage = (note: string) => {
    sendAlertMessage(alertId, note);
    toast({
      title: 'Message drafted',
      description: 'Your message has been prepared for the subscriber.',
    });
  };

  const handleSimplifiedPlan = (note: string) => {
    activateSimplifiedPlan(alertId, note || 'Simplified plan activated for 48h');
    toast({
      title: 'Simplified plan active (48h)',
      description: 'The subscriber has been moved to a simplified protocol.',
    });
  };

  const handleScheduleFollowup = (dateISO: string, note: string) => {
    scheduleFollowup(alertId, dateISO, note);
    toast({
      title: 'Follow-up scheduled',
      description: `Reminder set for ${new Date(dateISO).toLocaleDateString()}.`,
    });
  };

  const handleEscalate = (note: string) => {
    escalateAlert(alertId, note);
    toast({
      title: 'Escalated to analyst',
      description: 'This alert has been escalated for further review.',
    });
  };

  const handleResolve = (note: string) => {
    resolveAlert(alertId, note);
    toast({
      title: 'Resolved with note',
      description: 'The alert has been marked as resolved.',
    });
    setTimeout(() => {
      router.push('/alerts/queue');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with back button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Queue
          </Button>
        </div>
      </div>

      {/* Alert Detail */}
      <AlertDetailPanel alert={alert} logs={alertLogs} />

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-10">
        <ActionBar
          onAcknowledge={handleAcknowledge}
          onMessage={handleMessage}
          onSimplifiedPlan={handleSimplifiedPlan}
          onScheduleFollowup={handleScheduleFollowup}
          onEscalate={handleEscalate}
          onResolve={handleResolve}
        />
      </div>
    </div>
  );
}
