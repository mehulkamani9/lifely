'use client';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { MealLog } from '@/lib/mock';

interface WeeklyHighlightsProps {
  mealLogs: MealLog[];
}

export function WeeklyHighlights({ mealLogs }: WeeklyHighlightsProps) {
  // Calculate highlights from last 7 days
  const sevenDaysAgo = Date.now() - 7 * 86400000;
  const recentLogs = mealLogs.filter(
    (log) => new Date(log.dateISO).getTime() >= sevenDaysAgo
  );

  const earlyDinners = recentLogs.filter(
    (log) => log.timeLabel === 'dinner' && !log.tags.includes('late')
  ).length;

  const lateDinners = recentLogs.filter(
    (log) => log.timeLabel === 'dinner' && log.tags.includes('late')
  ).length;

  const outsideMeals = recentLogs.filter((log) => log.tags.includes('outside')).length;

  const homeCookedMeals = recentLogs.filter((log) => log.tags.includes('home')).length;

  const highlights: Array<{ text: string; type: 'positive' | 'neutral' | 'attention' }> = [];

  if (earlyDinners >= 3) {
    highlights.push({
      text: `${earlyDinners} early dinners 👍`,
      type: 'positive',
    });
  }

  if (homeCookedMeals >= 5) {
    highlights.push({
      text: `${homeCookedMeals} home-cooked meals 🏠`,
      type: 'positive',
    });
  }

  if (lateDinners > 0) {
    highlights.push({
      text: `Late dinners ×${lateDinners}`,
      type: 'attention',
    });
  }

  if (outsideMeals > 0) {
    highlights.push({
      text: `Outside meals ×${outsideMeals}`,
      type: 'neutral',
    });
  }

  if (highlights.length === 0) {
    return null;
  }

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-6">
      <h3 className="text-base font-semibold text-foreground mb-3">This Week</h3>
      <div className="flex flex-wrap gap-2">
        {highlights.slice(0, 3).map((highlight, index) => (
          <Badge
            key={index}
            variant="outline"
            className={
              highlight.type === 'positive'
                ? 'bg-green-50 text-green-800 border-green-300'
                : highlight.type === 'attention'
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-blue-50 text-blue-800 border-blue-300'
            }
          >
            {highlight.text}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
