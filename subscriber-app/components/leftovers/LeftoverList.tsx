'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';

export function LeftoverList() {
  const { leftovers, stock, markLeftoverAction } = useSubscriberStore();

  if (leftovers.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No leftover items to manage.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {leftovers.map((plan) => {
        const item = stock.find((s) => s.id === plan.itemId);
        if (!item) return null;

        return (
          <Card key={plan.itemId} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <Badge
                  variant={
                    plan.action === 'carry'
                      ? 'default'
                      : plan.action === 'retire'
                      ? 'destructive'
                      : 'secondary'
                  }
                  className="mt-2"
                >
                  {plan.action === 'carry'
                    ? 'Carry Over'
                    : plan.action === 'retire'
                    ? 'Retire'
                    : 'Swap'}
                </Badge>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{plan.note}</p>

            <Button
              onClick={() => markLeftoverAction(plan.itemId)}
              variant={plan.acknowledged ? 'secondary' : 'default'}
              className="w-full"
              disabled={plan.acknowledged}
            >
              {plan.acknowledged ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Acknowledged
                </>
              ) : plan.action === 'carry' ? (
                'Acknowledge'
              ) : plan.action === 'retire' && !item.opened ? (
                'Mark returned'
              ) : plan.action === 'retire' ? (
                'Mark discarded'
              ) : (
                'Got it'
              )}
            </Button>
          </Card>
        );
      })}

      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <p className="text-sm text-muted-foreground text-center">
          This prevents waste and keeps your plan safe.
        </p>
      </div>
    </div>
  );
}
