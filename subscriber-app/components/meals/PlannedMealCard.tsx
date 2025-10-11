'use client';

import { useState } from 'react';
import { Check, Edit3 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useSubscriberStore } from '@/lib/store';
import { QuickLogCard } from './QuickLogCard';
import type { PlannedMeal } from '@/lib/mock';

interface PlannedMealCardProps {
  plannedMeal: PlannedMeal;
}

export function PlannedMealCard({ plannedMeal }: PlannedMealCardProps) {
  const [showQuickLog, setShowQuickLog] = useState(false);
  const { logPlannedHad } = useSubscriberStore();

  const handleHadThis = () => {
    logPlannedHad(plannedMeal.timeLabel);
    // Show success feedback
    const event = new CustomEvent('meal-logged', {
      detail: { message: 'Meal logged.' },
    });
    window.dispatchEvent(event);
  };

  if (showQuickLog) {
    return (
      <QuickLogCard
        title="Log different meal"
        onClose={() => setShowQuickLog(false)}
      />
    );
  }

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-6 bg-gradient-to-br from-white to-secondary/20">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground mb-2 capitalize">
          {plannedMeal.title}
        </h2>
        <ul className="space-y-1">
          {plannedMeal.items.map((item, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleHadThis}
          className="min-h-[48px] bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Check className="w-5 h-5 mr-2" />
          Had this
        </Button>
        <Button
          onClick={() => setShowQuickLog(true)}
          variant="outline"
          className="min-h-[48px] border-2"
        >
          <Edit3 className="w-5 h-5 mr-2" />
          Log different
        </Button>
      </div>
    </Card>
  );
}
