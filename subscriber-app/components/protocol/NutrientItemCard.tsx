'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Minus, ScanLine, Info } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';
import type { StockItem } from '@/lib/mock';
import { NutrientDrawer } from './NutrientDrawer';

interface NutrientItemCardProps {
  item: StockItem;
}

export function NutrientItemCard({ item }: NutrientItemCardProps) {
  const { addPack, usePack } = useSubscriberStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const expiryDate = new Date(item.expiryISO);
  const expiryFormatted = expiryDate.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  const progressPercentage = Math.min((item.daysRemaining / 30) * 100, 100);

  return (
    <>
      <Card className="p-5 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {item.dosePerDay} per day · {item.instructions}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              ~{item.daysRemaining} days left
            </span>
            <span className="text-sm font-medium text-foreground">
              {item.qtyOnHand} {item.form}
              {item.qtyOnHand !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <Badge variant="outline" className="text-xs">
            Lot {item.lot}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Exp {expiryFormatted}
          </Badge>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => addPack(item.id)}
            className="flex-1"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add pack
          </Button>
          <Button
            variant="outline"
            size="sm"
            // eslint-disable-next-line react-hooks/rules-of-hooks
            onClick={() => usePack(item.id)}
            className="flex-1"
            disabled={item.qtyOnHand === 0}
          >
            <Minus className="w-4 h-4 mr-1" />
            Use pack
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Mock scan - just add 1 for now
              addPack(item.id, 1);
            }}
          >
            <ScanLine className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
            <Info className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      <NutrientDrawer item={item} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
