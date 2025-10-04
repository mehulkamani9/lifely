'use client';

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSubscriberStore } from '@/lib/store';
import type { StockItem } from '@/lib/mock';

interface NutrientDrawerProps {
  item: StockItem;
  open: boolean;
  onClose: () => void;
}

export function NutrientDrawer({ item, open, onClose }: NutrientDrawerProps) {
  const { simpleDetailedPrefs, setSimpleDetailedPref } = useSubscriberStore();
  const view = simpleDetailedPrefs[`nutrient-${item.id}`] || 'simple';

  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="h-[85vh] overflow-y-auto">
        <DrawerHeader>
          <DrawerTitle className="text-2xl">{item.name}</DrawerTitle>
        </DrawerHeader>

        <div className="px-6 pb-6 space-y-6">
          {/* Simple/Detailed Toggle */}
          <div className="flex gap-2">
            <Button
              variant={view === 'simple' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref(`nutrient-${item.id}`, 'simple')}
            >
              Overview
            </Button>
            <Button
              variant={view === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref(`nutrient-${item.id}`, 'detailed')}
            >
              Deep Dive
            </Button>
          </div>

          {/* What it supports */}
          <div>
            <h3 className="font-semibold text-foreground mb-2">What it supports</h3>
            <div className="flex flex-wrap gap-2">
              {item.axisTags.map((axis) => (
                <Badge key={axis} variant="secondary">
                  {axis}
                </Badge>
              ))}
            </div>
          </div>

          {/* Main explanation */}
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-foreground leading-relaxed">
              {view === 'simple' ? item.knowledge.simple : item.knowledge.detailed}
            </p>
          </div>

          {/* How to take */}
          <div>
            <h3 className="font-semibold text-foreground mb-2">How to take</h3>
            <p className="text-sm text-muted-foreground">
              {item.dosePerDay} {item.form}
              {item.dosePerDay > 1 ? 's' : ''} per day, {item.instructions}.
            </p>
          </div>

          {/* Origin/Quality */}
          {item.knowledge.origin && view === 'detailed' && (
            <div>
              <h3 className="font-semibold text-foreground mb-2">Origin & Quality</h3>
              <p className="text-sm text-muted-foreground">{item.knowledge.origin}</p>
            </div>
          )}

          {/* Why in your plan now */}
          {item.counselorWhyNow && (
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <div className="text-xs font-semibold text-accent mb-1">
                WHY IN YOUR PLAN NOW
              </div>
              <p className="text-sm text-foreground">{item.counselorWhyNow}</p>
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
