'use client';

import { AlertCircle } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';

export function RedFlagNotice() {
  const { redFlag } = useSubscriberStore();

  if (!redFlag) return null;

  return (
    <div className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-amber-900 mb-1">{redFlag.title}</h3>
          <p className="text-sm text-amber-800 leading-relaxed">
            {redFlag.message}
          </p>
          {redFlag.action && (
            <button className="mt-3 text-sm font-medium text-amber-900 underline">
              {redFlag.action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
