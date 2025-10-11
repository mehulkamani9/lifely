'use client';

import { Plus, Minus, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useMealsStore } from '@/lib/stores';

export function HydrationTracker() {
  const todayISO = new Date().toISOString().split('T')[0];
  const hydration = useMealsStore((state) => state.hydration);
  const incrementHydration = useMealsStore((state) => state.incrementHydration);
  const decrementHydration = useMealsStore((state) => state.decrementHydration);

  const hydrationToday = hydration[todayISO] ?? {
    dateISO: todayISO,
    goal: 8,
    completed: 0,
  };

  const goal = hydrationToday.goal || 8;
  const completed = hydrationToday.completed || 0;
  const remaining = Math.max(goal - completed, 0);
  const overGoal = completed > goal;
  const reachedGoal = completed >= goal;

  const handleIncrement = () => incrementHydration(todayISO);
  const handleDecrement = () => decrementHydration(todayISO);

  const filledSegments = Math.min(completed, goal);
  const extraSegments = Math.max(completed - goal, 0);

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Droplets
            className={cn(
              'w-5 h-5',
              reachedGoal ? 'text-sky-500' : 'text-muted-foreground'
            )}
          />
          <h3 className="font-semibold text-sm">Hydration</h3>
        </div>
        <div className="text-sm">
          <span
            className={cn(
              'font-bold',
              overGoal && 'text-sky-500',
              reachedGoal && !overGoal && 'text-green-600 dark:text-green-400'
            )}
          >
            {completed}
          </span>
          <span className="text-muted-foreground">/{goal} glasses</span>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex gap-1">
          {Array.from({ length: goal }).map((_, index) => (
            <div
              key={`goal-${index}`}
              className={cn(
                'flex-1 h-2 rounded-full transition-colors duration-200',
                index < filledSegments ? 'bg-sky-500' : 'bg-muted'
              )}
            />
          ))}
        </div>
        {extraSegments > 0 && (
          <div className="flex gap-1">
            {Array.from({ length: extraSegments }).map((_, index) => (
              <div
                key={`extra-${index}`}
                className="flex-1 h-2 rounded-full bg-sky-300/60 dark:bg-sky-400/40"
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleDecrement}
          disabled={completed === 0}
          className="flex-1"
          aria-label="Decrease hydration count"
        >
          <Minus className="w-4 h-4" />
        </Button>

        <div className="flex-shrink-0 text-center min-w-[90px]">
          {reachedGoal ? (
            <span className="text-xs font-medium text-green-600 dark:text-green-400">
              Goal reached!
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">
              {remaining} more to go
            </span>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleIncrement}
          disabled={completed >= goal + 4}
          className="flex-1"
          aria-label="Increase hydration count"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {overGoal && (
        <div className="mt-3 text-xs text-center text-sky-600 dark:text-sky-400">
          Great job staying hydrated!
        </div>
      )}
    </div>
  );
}