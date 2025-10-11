'use client';

import { Card } from '@/components/ui/card';
import { useSubscriberStore } from '@/lib/store';
import { useEffect } from 'react';

export function CoverageCard() {
  const { stock, protocolMeta, safetyRisk, computeCoverage } = useSubscriberStore();

  useEffect(() => {
    computeCoverage();
  }, [stock, computeCoverage]);

  const runwayDays = Math.min(...stock.map((item) => item.daysRemaining));
  const coveragePercentage = Math.min((runwayDays / protocolMeta.nextChangeoverETA) * 100, 100);

  return (
    <Card className="p-6 mb-6">
      <div className="text-lg font-semibold text-foreground mb-4">
        You&apos;re covered for ~{runwayDays} days.
      </div>

      <div className="w-full bg-muted rounded-full h-3 mb-2">
        <div
          className={`h-3 rounded-full transition-all ${
            safetyRisk ? 'bg-amber-500' : 'bg-primary'
          }`}
          style={{ width: `${coveragePercentage}%` }}
        />
      </div>

      <div className="text-sm text-muted-foreground">
        Next changeover in ~{protocolMeta.nextChangeoverETA} days
      </div>

      {safetyRisk && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-900">
            Items may end before the next update - let&apos;s review together.
          </p>
        </div>
      )}
    </Card>
  );
}
