'use client';

import { SeverityIcon } from './SeverityIcon';
import { SLAChip } from './SLAChip';
import type { AlertData, CounselorActionLog } from '@/lib/mock';
import { formatDistanceToNow } from 'date-fns';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface AlertDetailPanelProps {
  alert: AlertData;
  logs: CounselorActionLog[];
}

export function AlertDetailPanel({ alert, logs }: AlertDetailPanelProps) {
  const { severity, type, title, message, triggeredAtISO, dueAtISO, context, status } = alert;

  const typeLabel = {
    missed_dose: 'Missed Dose',
    critical_pause: 'Critical Pause',
    stock_risk: 'Stock Risk',
    diet_slump: 'Diet Slump',
    red_flag: 'Red Flag',
  }[type];

  const timeAgo = formatDistanceToNow(new Date(triggeredAtISO), { addSuffix: true });

  const TrendIcon =
    context.hmsTrend === 'up' ? TrendingUp : context.hmsTrend === 'down' ? TrendingDown : Minus;

  const alertLogs = logs.filter((log) => log.alertId === alert.id);

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-start gap-4 mb-4">
          <SeverityIcon severity={severity} className="w-6 h-6 mt-1" />
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                <p className="text-gray-600 mt-1">Subscriber: Alex Kumar</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    severity === 'critical'
                      ? 'bg-red-100 text-red-800'
                      : severity === 'warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  {typeLabel}
                </span>
                {dueAtISO && <SLAChip dueAtISO={dueAtISO} />}
              </div>
            </div>
            <p className="text-gray-700">{message}</p>
            <p className="text-sm text-gray-500 mt-2">Detected {timeAgo}</p>
          </div>
        </div>

        {/* Status */}
        <div className="pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-600">
            Status:{' '}
            <span className="font-medium capitalize">
              {status === 'in_review' ? 'In Review' : status}
            </span>
          </span>
        </div>
      </div>

      {/* Context Panel */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Context</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Adherence */}
          {context.adherence7d && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Recent Adherence (7d)</h3>
              <div className="flex items-end gap-1 h-20">
                {context.adherence7d.map((pct, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end">
                    <div
                      className="bg-teal-500 rounded-t"
                      style={{ height: `${pct}%` }}
                      title={`Day ${i + 1}: ${pct}%`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>7d ago</span>
                <span>Today</span>
              </div>
            </div>
          )}

          {/* FAS & HMS */}
          <div className="space-y-3">
            {context.fas !== undefined && (
              <div>
                <h3 className="text-sm font-medium text-gray-700">Food Adherence Score</h3>
                <p className="text-2xl font-bold text-gray-900">{context.fas}</p>
              </div>
            )}
            {context.hmsTrend && (
              <div>
                <h3 className="text-sm font-medium text-gray-700">HMS Trend</h3>
                <div className="flex items-center gap-2">
                  <TrendIcon className="w-5 h-5 text-gray-700" />
                  <span className="text-lg font-semibold capitalize">{context.hmsTrend}</span>
                </div>
              </div>
            )}
          </div>

          {/* Paused Items */}
          {context.pausedItems && context.pausedItems.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Paused Items</h3>
              <div className="space-y-1">
                {context.pausedItems.map((item, i) => (
                  <span key={i} className="inline-block px-2 py-1 bg-amber-100 text-amber-800 text-sm rounded mr-2">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stock Info */}
          {context.stockRunwayDays !== undefined && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Stock Coverage</h3>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">{context.stockRunwayDays} days</span> remaining
              </p>
              {context.nextChangeoverETA && (
                <p className="text-sm text-gray-600">
                  Next changeover in <span className="font-semibold">{context.nextChangeoverETA} days</span>
                </p>
              )}
            </div>
          )}

          {/* Recent Meal Tags */}
          {context.mealTagsRecent && context.mealTagsRecent.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Recent Meal Tags</h3>
              <div className="flex flex-wrap gap-1">
                {context.mealTagsRecent.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Red Flag Note */}
          {context.redFlagNote && (
            <div className="col-span-full">
              <h3 className="text-sm font-medium text-red-700 mb-2">Red Flag Note</h3>
              <p className="text-sm text-red-900 bg-red-50 p-3 rounded">{context.redFlagNote}</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Logs */}
      {alertLogs.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Action History</h2>
          <div className="space-y-3">
            {alertLogs.map((log) => (
              <div key={log.id} className="border-l-2 border-teal-500 pl-4 py-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 capitalize">
                      {log.action.replace(/_/g, ' ')}
                    </p>
                    {log.note && <p className="text-sm text-gray-600 mt-1">{log.note}</p>}
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(log.timestampISO), { addSuffix: true })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
