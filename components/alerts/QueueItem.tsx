'use client';

import { SeverityIcon } from './SeverityIcon';
import { SLAChip } from './SLAChip';
import { Button } from '@/components/ui/button';
import type { AlertData } from '@/lib/mock';
import { formatDistanceToNow } from 'date-fns';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface QueueItemProps {
  alert: AlertData;
  onOpen: () => void;
  onResolve: () => void;
  onMessage: () => void;
}

export function QueueItem({ alert, onOpen, onResolve, onMessage }: QueueItemProps) {
  const { severity, type, title, triggeredAtISO, dueAtISO, context } = alert;

  const severityColorBar =
    severity === 'critical'
      ? 'bg-amber-600'
      : severity === 'warning'
        ? 'bg-amber-400'
        : 'bg-teal-500';

  const typeLabel = {
    missed_dose: 'Missed Dose',
    critical_pause: 'Critical Pause',
    stock_risk: 'Stock Risk',
    diet_slump: 'Diet Slump',
    red_flag: 'Red Flag',
  }[type];

  const timeAgo = formatDistanceToNow(new Date(triggeredAtISO), { addSuffix: true });

  // Mini stats
  const adherence7d = context.adherence7d
    ? Math.round(context.adherence7d.reduce((a, b) => a + b, 0) / context.adherence7d.length)
    : null;
  const fas = context.fas;
  const hmsTrend = context.hmsTrend;

  const TrendIcon = hmsTrend === 'up' ? ArrowUp : hmsTrend === 'down' ? ArrowDown : Minus;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      {/* Severity color bar */}
      <div className={`h-1 ${severityColorBar} rounded-t-xl`} />

      <div className="p-4">
        <div className="flex items-start gap-3">
          <SeverityIcon severity={severity} className="w-5 h-5 mt-1" />
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className="text-base font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-600">Subscriber: Alex Kumar</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded ${
                  severity === 'critical'
                    ? 'bg-red-100 text-red-800'
                    : severity === 'warning'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-teal-100 text-teal-800'
                }`}
              >
                {typeLabel}
              </span>
            </div>

            {/* Mini stats */}
            <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
              {adherence7d !== null && (
                <span>
                  Adherence 7d: <span className="font-medium">{adherence7d}%</span>
                </span>
              )}
              {fas !== undefined && (
                <span>
                  FAS: <span className="font-medium">{fas}</span>
                </span>
              )}
              {hmsTrend && (
                <span className="flex items-center gap-1">
                  HMS:
                  <TrendIcon className="w-3 h-3" />
                </span>
              )}
            </div>

            {/* Timestamp and SLA */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs text-gray-500">Detected {timeAgo}</span>
              {dueAtISO && <SLAChip dueAtISO={dueAtISO} />}
            </div>

            {/* Quick actions */}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={onOpen}>
                Open
              </Button>
              <Button variant="outline" size="sm" onClick={onResolve}>
                Resolve
              </Button>
              <Button variant="outline" size="sm" onClick={onMessage}>
                Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
