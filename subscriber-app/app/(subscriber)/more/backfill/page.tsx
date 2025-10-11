'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, Calendar } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useDayPlanStore } from '@/lib/stores';
import { useState } from 'react';
import { ItemCard } from '@/components/ItemCard';

export default function BackfillPage() {
  const { backfill, dayPlan, updateActionStatus } = useDayPlanStore();
  const [selectedDay, setSelectedDay] = useState<string | null>(
    backfill.hasBackfill ? backfill.days[0]?.dateISO : null
  );

  const selectedDayData = backfill.days.find(d => d.dateISO === selectedDay);

  const handleQuickBackfill = (dateISO: string) => {
    const day = backfill.days.find(d => d.dateISO === dateISO);
    if (!day) return;

    day.itemIds.forEach(itemId => {
      const item = dayPlan.items[itemId];
      if (item && item.status === 'pending') {
        updateActionStatus(itemId, 'taken', null);
      }
    });
  };

  const handleSkipAll = (dateISO: string) => {
    const day = backfill.days.find(d => d.dateISO === dateISO);
    if (!day) return;

    day.itemIds.forEach(itemId => {
      const item = dayPlan.items[itemId];
      if (item && item.status === 'pending') {
        updateActionStatus(itemId, 'skipped', 'Backfill - forgot to log');
      }
    });
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Backfill Logs</h1>
          <p className="text-sm text-muted-foreground">
            Log missed items from previous days
          </p>
        </div>
      </header>

      {backfill.hasBackfill ? (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Select Day</h2>
            <div className="space-y-2">
              {backfill.days.map((day) => {
                const isSelected = selectedDay === day.dateISO;
                const date = new Date(day.dateISO);
                const completedCount = day.itemIds.filter(
                  id => dayPlan.items[id]?.status === 'taken'
                ).length;

                return (
                  <button
                    key={day.dateISO}
                    onClick={() => setSelectedDay(day.dateISO)}
                    className={`w-full p-4 rounded-xl border transition-all text-left ${
                      isSelected
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-card hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <h3 className="font-semibold">
                            {date.toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {completedCount}/{day.itemIds.length} items completed
                          </p>
                        </div>
                      </div>
                      {completedCount < day.itemIds.length && (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleQuickBackfill(day.dateISO);
                          }}
                        >
                          Quick Fill
                        </Button>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDayData && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">
                Items for {new Date(selectedDayData.dateISO).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                })}
              </h2>

              <div className="space-y-3">
                {selectedDayData.itemIds.map((itemId) => {
                  const item = dayPlan.items[itemId];
                  if (!item) return null;

                  return (
                    <ItemCard key={itemId} item={item} />
                  );
                })}
              </div>

              <div className="flex gap-3">
                <Button
                  className="flex-1"
                  onClick={() => handleQuickBackfill(selectedDayData.dateISO)}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Mark All Complete
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleSkipAll(selectedDayData.dateISO)}
                >
                  <X className="w-4 h-4 mr-2" />
                  Skip All
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 bg-muted rounded-lg text-center">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground mb-2 font-semibold">
            All caught up!
          </p>
          <p className="text-sm text-muted-foreground">
            No pending backfills. Great job staying on track!
          </p>
        </div>
      )}
    </div>
  );
}
