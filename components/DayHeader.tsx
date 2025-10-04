'use client';

import { Badge } from '@/components/ui/badge';
import type { Mode } from '@/lib/mock';

interface DayHeaderProps {
  subscriberName: string;
  todayFocus: string;
  mode: Mode;
  syncPending?: boolean;
}

export function DayHeader({
  subscriberName,
  todayFocus,
  mode,
  syncPending = false,
}: DayHeaderProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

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
      {/* Greeting and Date */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {getGreeting()}, {subscriberName}
          </h1>
          <p className="text-sm text-muted-foreground">{getFormattedDate()}</p>
        </div>
        {syncPending && (
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Sync pending</span>
          </div>
        )}
      </div>

      {/* Today's Focus */}
      <div className="mb-3">
        <p className="text-base font-medium text-primary">{todayFocus}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Your plan adapts to timing and modes automatically.
        </p>
      </div>

      {/* Active Modes */}
      {activeModes.length > 0 && (
        <div className="flex gap-2 flex-wrap">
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
    </div>
  );
}
