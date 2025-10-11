'use client';

import { useLabsStore, type LabResult } from '@/lib/stores';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MarkerComparisonProps {
  markerName: string;
  results: LabResult[];
}

interface ComparisonData {
  date: Date;
  testName: string;
  value: number;
  unit: string;
  status: 'normal' | 'low' | 'high' | 'critical';
  referenceRange: {
    min?: number;
    max?: number;
    normal?: string;
  };
}

export function MarkerComparison({ markerName, results }: MarkerComparisonProps) {
  // Sort results by date (newest first)
  const sortedResults = [...results].sort(
    (a, b) => new Date(b.testDate).getTime() - new Date(a.testDate).getTime()
  );

  // Get marker data from each result
  const comparisons: ComparisonData[] = sortedResults
    .map((result) => {
      const marker = result.markers.find((m) => m.name === markerName);
      if (!marker || typeof marker.value !== 'number') return null;

      return {
        date: new Date(result.testDate),
        testName: result.testName,
        value: marker.value,
        unit: marker.unit,
        status: marker.status,
        referenceRange: marker.referenceRange,
      };
    })
    .filter((c): c is ComparisonData => c !== null);

  if (comparisons.length === 0) {
    return (
      <div className="p-4 bg-muted rounded-lg text-center text-sm text-muted-foreground">
        No data available for {markerName}
      </div>
    );
  }

  // Calculate trend (compare latest to previous)
  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (comparisons.length >= 2) {
    const latest = comparisons[0].value;
    const previous = comparisons[1].value;
    const change = ((latest - previous) / previous) * 100;

    if (Math.abs(change) < 5) {
      trend = 'stable';
    } else if (change > 0) {
      trend = 'up';
    } else {
      trend = 'down';
    }
  }

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-muted-foreground';

  return (
    <div className="space-y-3">
      {/* Header with trend */}
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">{markerName}</h4>
        <div className={cn('flex items-center gap-1 text-sm', trendColor)}>
          <TrendIcon className="w-4 h-4" />
          <span className="capitalize">{trend}</span>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-2">
        {comparisons.map((comp, index) => (
          <div
            key={index}
            className={cn(
              'p-3 rounded-lg border',
              index === 0 ? 'border-primary bg-primary/5' : 'border-border bg-card'
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {comp.date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                <p className="text-xs text-muted-foreground">{comp.testName}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">
                  {comp.value} <span className="text-sm font-normal text-muted-foreground">{comp.unit}</span>
                </p>
                <p className={cn(
                  'text-xs',
                  comp.status === 'normal' ? 'text-green-600' : 'text-amber-600'
                )}>
                  {comp.status === 'normal' ? '✓ Normal' : '⚠ Abnormal'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
