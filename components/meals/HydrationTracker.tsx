'use client';

import { Droplet } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useSubscriberStore } from '@/lib/store';

export function HydrationTracker() {
  const { hydration, setHydration } = useSubscriberStore();

  const today = new Date().toISOString().split('T')[0];
  const todayHydration = hydration[today] || { dateISO: today, goal: 8, completed: 0 };

  const { goal, completed } = todayHydration;

  const handleToggle = (index: number) => {
    const newCompleted = index + 1 === completed ? index : index + 1;
    setHydration(today, newCompleted);
  };

  const getNudgeText = () => {
    const pct = (completed / goal) * 100;
    const remaining = goal - completed;

    if (pct >= 100) {
      return 'Great hydration today!';
    }

    const hour = new Date().getHours();
    if (pct < 50 && hour >= 15) {
      return `${remaining} more ${remaining === 1 ? 'glass' : 'glasses'} for steady energy.`;
    }

    if (remaining > 0) {
      return `${remaining} more ${remaining === 1 ? 'glass' : 'glasses'} to go.`;
    }

    return '';
  };

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">Hydration today</h3>
        <span className="text-sm font-medium text-muted-foreground">
          {completed} / {goal}
        </span>
      </div>

      {/* Droplets/Glasses */}
      <div className="flex gap-2 mb-3 flex-wrap">
        {Array.from({ length: goal }, (_, index) => {
          const isFilled = index < completed;
          return (
            <button
              key={index}
              onClick={() => handleToggle(index)}
              className={cn(
                'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all',
                'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                'hover:scale-110 active:scale-95',
                isFilled
                  ? 'bg-blue-500 text-white'
                  : 'bg-secondary border-2 border-border text-muted-foreground hover:bg-secondary/70'
              )}
              aria-label={`Glass ${index + 1}${isFilled ? ' filled' : ' empty'}`}
            >
              <Droplet
                className={cn('w-5 h-5', isFilled && 'fill-current')}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Nudge Text */}
      {getNudgeText() && (
        <p className="text-sm text-muted-foreground text-center">
          {getNudgeText()}
        </p>
      )}
    </Card>
  );
}
