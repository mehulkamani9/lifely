/**
 * Detailed HMS display with full insights and radial chart.
 * Used in Progress page (/progress) for deep-dive analytics.
 * Dashboard uses MiniWidgets for compact display.
 */

'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';
import type { TrendDirection } from '@/lib/mock';

interface HealingMomentumCardProps {
  score: number;
  trend: TrendDirection;
  focusLine: string;
}

export function HealingMomentumCard({
  score,
  trend,
  focusLine,
}: HealingMomentumCardProps) {
  const [showDetailed, setShowDetailed] = useState(false);

  // Create data for the dial chart
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  const COLORS = ['#C88C3A', '#E9E3D5']; // copper gold and earth beige

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-green-600" aria-label="Trending up" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-amber-600" aria-label="Trending down" />;
      case 'flat':
        return <Minus className="w-5 h-5 text-muted-foreground" aria-label="Steady" />;
    }
  };

  const getTrendText = () => {
    switch (trend) {
      case 'up':
        return 'Momentum is building — keep steady routines.';
      case 'down':
        return 'Momentum is softening — small steps bring balance.';
      case 'flat':
        return 'Momentum is steady — nice consistency this week.';
    }
  };

  return (
    <Card className="p-6 rounded-2xl shadow-md">
      <div className="flex flex-col items-center">
        {/* Dial Chart */}
        <div className="relative w-48 h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Score Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl font-bold text-primary">{score}</div>
            <div className="text-sm text-muted-foreground">HMS</div>
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center gap-2 mb-3">
          {getTrendIcon()}
          <span className="text-sm font-medium text-foreground">
            {focusLine}
          </span>
        </div>

        {/* Simple/Detailed Toggle */}
        <div className="w-full">
          <p className="text-sm text-center text-muted-foreground mb-3">
            {getTrendText()}
          </p>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetailed(!showDetailed)}
            className="w-full text-xs text-primary hover:text-primary/80 hover:bg-secondary/50"
            aria-expanded={showDetailed}
          >
            {showDetailed ? (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                What is HMS?
              </>
            )}
          </Button>

          {showDetailed && (
            <div
              className={cn(
                'mt-3 p-4 bg-secondary/30 rounded-lg text-sm text-foreground',
                'animate-in slide-in-from-top-2 duration-200'
              )}
            >
              <p className="leading-relaxed">
                <strong>Healing Momentum Score (HMS)</strong> is calculated from your
                dose adherence, meal patterns, symptom logs, and lifestyle entries over
                the last 7 days. It reflects how consistently you&apos;re supporting your
                healing journey across all six axes: Gut, Mito, Immune, Neuro, Detox,
                and Hormonal.
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
