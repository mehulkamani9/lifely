'use client';

import { Badge } from '@/components/ui/badge';
import type { AxisScore } from '@/lib/mock';

interface AxisTileProps {
  axis: AxisScore;
  onClick: () => void;
}

export function AxisTile({ axis, onClick }: AxisTileProps) {
  const statusVariant =
    axis.status === 'improving'
      ? 'default'
      : axis.status === 'stable'
      ? 'secondary'
      : 'destructive';

  const statusLabel =
    axis.status === 'improving'
      ? 'Improving'
      : axis.status === 'stable'
      ? 'Stable'
      : 'Needs attention';

  return (
    <button
      onClick={onClick}
      className="bg-card border border-border rounded-lg p-4 text-left hover:border-primary transition-colors active:scale-[0.98]"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-foreground">{axis.label}</h3>
        <Badge variant={statusVariant} className="text-xs">
          {statusLabel}
        </Badge>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <div className="text-2xl font-bold text-primary">{axis.score}</div>
        <div className="text-xs text-muted-foreground">/ 100</div>
      </div>

      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all"
          style={{ width: `${axis.score}%` }}
        />
      </div>
    </button>
  );
}
