'use client';

import { SeverityIcon } from './SeverityIcon';
import { Button } from '@/components/ui/button';
import type { AlertData } from '@/lib/mock';
import { formatDistanceToNow } from 'date-fns';

interface AlertCardProps {
  alert: AlertData;
  onCtaClick?: () => void;
}

export function AlertCard({ alert, onCtaClick }: AlertCardProps) {
  const { severity, title, message, status, triggeredAtISO } = alert;

  const bgClass = 'bg-white';
  const borderClass =
    severity === 'info'
      ? 'border-teal-200'
      : severity === 'warning'
        ? 'border-amber-300'
        : 'border-amber-400';

  const statusColor =
    status === 'new'
      ? 'bg-blue-100 text-blue-800'
      : status === 'in_review'
        ? 'bg-yellow-100 text-yellow-800'
        : 'bg-green-100 text-green-800';

  const timeAgo = formatDistanceToNow(new Date(triggeredAtISO), { addSuffix: true });

  // Determine CTA based on alert type
  const getCtaLabel = () => {
    switch (alert.type) {
      case 'missed_dose':
        return 'Open Today';
      case 'stock_risk':
        return 'Review Stock';
      case 'diet_slump':
        return 'Log meals';
      case 'critical_pause':
      case 'red_flag':
        return 'Message counselor';
      default:
        return 'View';
    }
  };

  return (
    <div className={`rounded-2xl border-2 ${borderClass} ${bgClass} p-4 shadow-sm`}>
      <div className="flex items-start gap-3">
        <SeverityIcon severity={severity} className="w-5 h-5 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
            <span className="text-xs text-gray-500 whitespace-nowrap">{timeAgo}</span>
          </div>
          <p className="text-sm text-gray-700 mt-1">{message}</p>
          <div className="flex items-center gap-2 mt-3">
            {onCtaClick && (
              <Button variant="outline" size="sm" onClick={onCtaClick}>
                {getCtaLabel()}
              </Button>
            )}
            <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusColor}`}>
              {status === 'new' ? 'New' : status === 'in_review' ? 'In review' : 'Resolved'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
