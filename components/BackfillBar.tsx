'use client';

import { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { useSubscriberStore } from '@/lib/store';
import type { Backfill } from '@/lib/mock';

interface BackfillBarProps {
  backfill: Backfill;
  onDismiss: () => void;
}

export function BackfillBar({ backfill, onDismiss }: BackfillBarProps) {
  const [showSheet, setShowSheet] = useState(false);
  const { backfillItem, dayPlan } = useSubscriberStore();

  if (!backfill.hasBackfill) return null;

  const handleBackfillItem = (itemId: string, dateISO: string) => {
    backfillItem(itemId, dateISO);
  };

  const handleDismiss = () => {
    onDismiss();
  };

  return (
    <>
      {/* Sticky Footer Bar */}
      <div className="fixed bottom-20 left-0 right-0 z-40 px-4 animate-in slide-in-from-bottom duration-300">
        <div className="max-w-md mx-auto">
          <div className="bg-blue-600 text-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
            <Calendar className="w-5 h-5 flex-shrink-0" />
            <p className="flex-1 text-sm font-medium">
              Missed logging? Quick backfill for yesterday.
            </p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setShowSheet(true)}
              className="bg-white text-blue-600 hover:bg-white/90 flex-shrink-0"
            >
              Backfill
            </Button>
            <button
              onClick={handleDismiss}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Dismiss backfill"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Backfill Sheet */}
      <Sheet open={showSheet} onOpenChange={setShowSheet}>
        <SheetContent side="bottom" className="rounded-t-2xl">
          <SheetHeader className="mb-6">
            <SheetTitle className="text-xl font-semibold">Quick Backfill</SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              Log items you missed tracking recently
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 mb-6 max-h-[60vh] overflow-y-auto">
            {backfill.days.map((day) => {
              const date = new Date(day.dateISO);
              const formattedDate = date.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
              });

              return (
                <div key={day.dateISO} className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">
                    {formattedDate}
                  </Label>
                  <div className="space-y-2">
                    {day.itemIds.map((itemId) => {
                      const item = dayPlan.items[itemId];
                      if (!item) return null;

                      return (
                        <Button
                          key={itemId}
                          variant="outline"
                          className="w-full min-h-[56px] justify-start text-left flex items-center gap-3"
                          onClick={() => {
                            handleBackfillItem(itemId, day.dateISO);
                          }}
                        >
                          <div className="flex-1">
                            <div className="font-medium text-sm">{item.title}</div>
                            {item.instruction && (
                              <div className="text-xs text-muted-foreground">
                                {item.instruction}
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {item.axis} Axis
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowSheet(false)}
              className="flex-1 min-h-[48px]"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowSheet(false);
                handleDismiss();
              }}
              className="flex-1 min-h-[48px] bg-primary"
            >
              Done
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
