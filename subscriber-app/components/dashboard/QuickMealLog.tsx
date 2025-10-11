'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, X, Edit } from 'lucide-react';
import { useMealsStore } from '@/lib/stores';
import type { MealTimeLabel } from '@/lib/mock';

interface QuickMealLogProps {
  mealId: string;
  mealName: string;
  plannedDescription?: string;
  timeLabel: MealTimeLabel;
}

export function QuickMealLog({ mealName, plannedDescription, timeLabel }: QuickMealLogProps) {
  const [isLogging, setIsLogging] = useState(false);
  const { logPlannedHad } = useMealsStore();

  const handleHadThis = () => {
    logPlannedHad(timeLabel);
    setIsLogging(false);
  };

  const handleSkipped = () => {
    // TODO: Implement meal skip logging
    setIsLogging(false);
  };

  if (!isLogging) {
    return (
      <div
        id="meal-log"
        className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-4"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-amber-900 dark:text-amber-100">
              {mealName}
            </h3>
            {plannedDescription && (
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                Planned: {plannedDescription}
              </p>
            )}
          </div>
        </div>
        <Button
          onClick={() => setIsLogging(true)}
          variant="default"
          className="w-full"
        >
          Log This Meal
        </Button>
      </div>
    );
  }

  return (
    <div
      id="meal-log"
      className="bg-card border-2 border-primary rounded-xl p-4 animate-in fade-in duration-200"
    >
      <h3 className="font-semibold mb-3">Did you have {mealName.toLowerCase()}?</h3>

      <div className="grid grid-cols-3 gap-2">
        <Button
          onClick={handleHadThis}
          variant="outline"
          className="flex flex-col items-center py-4 h-auto"
        >
          <Check className="w-5 h-5 mb-1 text-green-600" />
          <span className="text-xs">Had This</span>
        </Button>

        <Button
          onClick={() => {
            window.location.href = '/meals?action=log-different';
          }}
          variant="outline"
          className="flex flex-col items-center py-4 h-auto"
        >
          <Edit className="w-5 h-5 mb-1 text-blue-600" />
          <span className="text-xs">Different</span>
        </Button>

        <Button
          onClick={handleSkipped}
          variant="outline"
          className="flex flex-col items-center py-4 h-auto"
        >
          <X className="w-5 h-5 mb-1 text-red-600" />
          <span className="text-xs">Skipped</span>
        </Button>
      </div>

      <Button
        onClick={() => setIsLogging(false)}
        variant="ghost"
        size="sm"
        className="w-full mt-2"
      >
        Cancel
      </Button>
    </div>
  );
}
