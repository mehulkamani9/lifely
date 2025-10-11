'use client';

import { useDayPlanStore } from '@/lib/stores';
import { ItemCard } from '@/components/ItemCard';
import { cn } from '@/lib/utils';
import { TimeBlockKey } from '@/lib/utils/timeBlocks';

interface TimeBlockViewProps {
  blockKey: TimeBlockKey;
  isActive?: boolean;
  status?: 'past' | 'current' | 'future';
}

export function TimeBlockView({ blockKey, isActive = false, status = 'current' }: TimeBlockViewProps) {
  const { dayPlan } = useDayPlanStore();

  const block = dayPlan.blocks[blockKey];
  const items = block.itemIds.map((id) => dayPlan.items[id]);

  const completedCount = items.filter((item) => item.status === 'taken').length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div
      className={cn(
        'bg-card rounded-2xl p-4 shadow-sm transition-all',
        isActive && 'border-2 border-primary',
        !isActive && 'border border-border',
        status === 'past' && 'opacity-60',
        status === 'future' && 'opacity-80'
      )}
    >
      {/* Block Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold capitalize text-lg">
            {blockKey}
            {isActive && (
              <span className="ml-2 text-xs font-normal text-primary">• Now</span>
            )}
          </h3>
          <p className="text-xs text-muted-foreground">{block.windowLabel}</p>
        </div>
        <div className="text-sm">
          <span className="font-medium">{completedCount}</span>
          <span className="text-muted-foreground">/{totalCount}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Items */}
      <div className="space-y-3">
        {items.length > 0 ? (
          items.map((item) => <ItemCard key={item.id} item={item} />)
        ) : (
          <div className="text-center py-4 text-sm text-muted-foreground">
            No items for this time block
          </div>
        )}
      </div>
    </div>
  );
}
