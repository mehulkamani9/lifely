'use client';

import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';

export function WeeklyInsights() {
  const { terrainInsights } = useSubscriberStore();

  if (terrainInsights.length === 0) return null;

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent" />
        This Week&apos;s Insights
      </h2>
      <div className="space-y-3">
        {terrainInsights.map((insight, idx) => (
          <Card key={idx} className="p-4 bg-accent/5 border-accent/20">
            <p className="text-sm text-foreground leading-relaxed">{insight}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
