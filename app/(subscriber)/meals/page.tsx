'use client';

import { useEffect } from 'react';
import { History, BookOpen, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSubscriberStore } from '@/lib/store';
import { AlertBanner } from '@/components/alerts/AlertBanner';
import { MealsHeader } from '@/components/meals/MealsHeader';
import { PlannedMealCard } from '@/components/meals/PlannedMealCard';
import { QuickLogCard } from '@/components/meals/QuickLogCard';
import { HydrationTracker } from '@/components/meals/HydrationTracker';
import { FASPanel } from '@/components/meals/FASPanel';
import { WeeklyHighlights } from '@/components/meals/WeeklyHighlights';

export default function MealsPage() {
  const {
    mode,
    plannedMeals,
    mealLogs,
    fas,
    macroInsights,
    microInsights,
    alerts,
  } = useSubscriberStore();

  // Toast handler for meal logged events
  useEffect(() => {
    const handleMealLogged = (event: Event) => {
      const customEvent = event as CustomEvent<{ message: string }>;
      // In a real app, this would show a toast notification
      console.log('✓', customEvent.detail.message);
    };

    window.addEventListener('meal-logged', handleMealLogged);
    return () => window.removeEventListener('meal-logged', handleMealLogged);
  }, []);

  // Get next planned meal (if any)
  const nextPlannedMeal = plannedMeals[0];

  // Get relevant alerts for Meals page
  const subscriberId = 'sub-001';
  const mealsAlerts = alerts.filter(
    (a) =>
      a.subscriberId === subscriberId &&
      a.type === 'diet_slump' &&
      a.status !== 'resolved'
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <MealsHeader mode={mode} />

      {/* Inline Alert Banners */}
      {mealsAlerts.length > 0 && (
        <div className="space-y-3 px-4">
          {mealsAlerts.map((alert) => (
            <AlertBanner
              key={alert.id}
              severity={alert.severity}
              title={alert.title}
              message={alert.message}
              cta={{
                label: 'Log meals',
                onClick: () => {
                  // Scroll to quick log or trigger log modal
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                },
              }}
            />
          ))}
        </div>
      )}

      {/* Planned Meal Card (if available) */}
      {nextPlannedMeal && <PlannedMealCard plannedMeal={nextPlannedMeal} />}

      {/* Quick Log Card (always show if no planned meal) */}
      {!nextPlannedMeal && <QuickLogCard />}

      {/* Hydration Tracker */}
      <HydrationTracker />

      {/* Weekly Highlights */}
      <WeeklyHighlights mealLogs={mealLogs} />

      {/* FAS Panel with Insights */}
      <FASPanel
        fas={fas}
        macroInsights={macroInsights}
        microInsights={microInsights}
      />

      {/* Links Row */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          variant="outline"
          className="min-h-[56px] flex flex-col items-center justify-center gap-1"
          onClick={() => (window.location.href = '/meals/history')}
        >
          <History className="w-5 h-5" />
          <span className="text-xs">History</span>
        </Button>
        <Button
          variant="outline"
          className="min-h-[56px] flex flex-col items-center justify-center gap-1"
          onClick={() => (window.location.href = '/meals/presets')}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-xs">Presets</span>
        </Button>
        <Button
          variant="outline"
          className="min-h-[56px] flex flex-col items-center justify-center gap-1"
          disabled
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="text-xs">Shopping</span>
        </Button>
      </div>

      {/* Extra spacing for bottom nav */}
      <div className="h-4" />
    </div>
  );
}
