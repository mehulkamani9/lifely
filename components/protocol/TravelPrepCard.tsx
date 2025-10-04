'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useSubscriberStore } from '@/lib/store';
import { Minus, Plus } from 'lucide-react';

export function TravelPrepCard() {
  const { travelPrep, setTravelDays, markTravelPrepared, stock } = useSubscriberStore();

  const totalPacksAvailable = stock
    .filter((item) => item.form === 'pack')
    .reduce((sum, item) => sum + item.qtyOnHand, 0);

  const shortage = Math.max(0, travelPrep.totalNeeded - totalPacksAvailable);

  return (
    <Card className="p-6 mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Travel Prep</h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">
            Trip length (days)
          </label>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTravelDays(Math.max(1, travelPrep.tripDays - 1))}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="text-2xl font-bold text-foreground w-16 text-center">
              {travelPrep.tripDays}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTravelDays(travelPrep.tripDays + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm text-foreground">
            You&apos;ll need {travelPrep.totalNeeded} packs.
            {shortage > 0 && (
              <span className="text-amber-600 font-medium">
                {' '}
                Short by {shortage} packs.
              </span>
            )}
            {shortage === 0 && <span className="text-green-600"> You have enough!</span>}
          </p>
        </div>

        <Button
          onClick={() => markTravelPrepared(!travelPrep.prepared)}
          variant={travelPrep.prepared ? 'secondary' : 'default'}
          className="w-full"
        >
          {travelPrep.prepared ? 'Prepared ✓' : 'Mark prepared'}
        </Button>
      </div>
    </Card>
  );
}
