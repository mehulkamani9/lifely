'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils';
import { useTerrainStore, useMealsStore } from '@/lib/stores';

export function MiniWidgets() {
  const { hms } = useTerrainStore();
  const { fas } = useMealsStore();
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* HMS Widget - Clickable */}
      <Link href={ROUTES.PROGRESS}>
        <MiniWidget
          label="HMS"
          score={hms.score}
          trend={hms.trend}
          color="primary"
        />
      </Link>

      {/* FAS Widget - Clickable */}
      <Link href={ROUTES.MEALS}>
        <MiniWidget
          label="FAS"
          score={fas.score}
          trend={fas.trend}
          color="success"
        />
      </Link>
    </div>
  );
}

interface MiniWidgetProps {
  label: string;
  score: number;
  trend: 'up' | 'flat' | 'down';
  color: 'primary' | 'success';
}

function MiniWidget({ label, score, trend, color }: MiniWidgetProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-green-500/10 text-green-600 dark:text-green-400',
  };

  const trendColorClasses = {
    up: 'text-green-600 dark:text-green-400',
    flat: 'text-muted-foreground',
    down: 'text-amber-600 dark:text-amber-400',
  };

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm border border-border hover:border-primary transition-colors cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
        <TrendIcon className={cn('w-4 h-4', trendColorClasses[trend])} />
      </div>
      <div className={cn('text-3xl font-bold', colorClasses[color])}>
        {score}
      </div>
    </div>
  );
}
