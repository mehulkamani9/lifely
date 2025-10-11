'use client';

import { Badge } from '@/components/ui/badge';
import type { Mode } from '@/lib/mock';

interface MealsHeaderProps {
  mode: Mode;
}

export function MealsHeader({ mode }: MealsHeaderProps) {
  const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const activeModes = Object.entries(mode)
    .filter(([, active]) => active)
    .map(([modeName]) => modeName);

  return (
    <div className="mb-6">
      {/* Title and Date */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meals</h1>
          <p className="text-sm text-muted-foreground">{getFormattedDate()}</p>
        </div>
      </div>

      {/* Active Modes */}
      {activeModes.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-3">
          {activeModes.map((modeName) => (
            <Badge
              key={modeName}
              variant="secondary"
              className="text-xs capitalize bg-secondary/80 text-foreground border border-border"
            >
              {modeName === 'farali' ? 'Farali Mode' : `${modeName} Mode`}
            </Badge>
          ))}
        </div>
      )}

      {/* Instruction */}
      <p className="text-sm text-muted-foreground">
        Log planned or different meals in seconds.
      </p>
    </div>
  );
}
