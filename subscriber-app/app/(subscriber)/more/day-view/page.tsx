'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCheck } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { DayHeader } from '@/components/DayHeader';
import { TimeBlock } from '@/components/TimeBlock';
import { BackfillBar } from '@/components/BackfillBar';
import { useSubscriberStore, useDayPlanStore } from '@/lib/stores';
import { useState } from 'react';
import type { TimeBlockKey, DayPlan } from '@/lib/mock';

export default function DayViewPage() {
  const { subscriber, mode } = useSubscriberStore();
  const { dayPlan, backfill, updateActionStatus, dismissBackfill } = useDayPlanStore();
  const [expandedBlock, setExpandedBlock] = useState<string | null>('morning');

  const blocks: Array<{ key: TimeBlockKey; title: string }> = [
    { key: 'morning', title: 'Morning' },
    { key: 'afternoon', title: 'Afternoon' },
    { key: 'evening', title: 'Evening' },
    { key: 'bedtime', title: 'Bedtime' },
  ];

  const handleCompleteBlock = (blockKey: TimeBlockKey) => {
    const block = dayPlan.blocks[blockKey];
    const items = block.itemIds.map((id) => dayPlan.items[id]);

    items.forEach((item) => {
      if (item.status === 'pending') {
        updateActionStatus(item.id, 'taken', null);
      }
    });
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon" aria-label="Back to More menu">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">Full Day View</h1>
          <p className="text-xs text-muted-foreground">All time blocks</p>
        </div>
      </header>

      <DayHeader
        subscriberName={subscriber.name}
        todayFocus={dayPlan.todayFocus}
        mode={mode}
        syncPending={false}
      />

      <DailySummary dayPlan={dayPlan} />

      <div className="space-y-4">
        {blocks.map(({ key, title }) => {
          const block = dayPlan.blocks[key];
          const items = block.itemIds.map((id) => dayPlan.items[id]);
          const completedCount = items.filter(i => i.status === 'taken').length;
          const pendingCount = items.filter(i => i.status === 'pending').length;
          const isExpanded = expandedBlock === key;

          return (
            <div key={key} className="bg-card rounded-2xl border border-border overflow-hidden">
              <button
                onClick={() => setExpandedBlock(isExpanded ? null : key)}
                className="w-full p-4 flex items-center justify-between hover:bg-accent transition-colors"
              >
                <div className="text-left">
                  <h3 className="font-semibold capitalize text-lg">{title}</h3>
                  <p className="text-xs text-muted-foreground">{block.windowLabel}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm">
                    <span className="font-medium">{completedCount}</span>
                    <span className="text-muted-foreground">/{items.length}</span>
                  </div>
                  {pendingCount > 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCompleteBlock(key);
                      }}
                    >
                      <CheckCheck className="w-4 h-4 mr-2" />
                      Complete All
                    </Button>
                  )}
                  <span className="text-muted-foreground">
                    {isExpanded ? '▲' : '▼'}
                  </span>
                </div>
              </button>

              {isExpanded && (
                <div className="p-4 pt-0 border-t border-border">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${(completedCount / items.length) * 100}%` }}
                    />
                  </div>

                  <TimeBlock
                    blockKey={key}
                    title=""
                    windowLabel=""
                    items={items}
                    isCurrentBlock={false}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <BackfillBar backfill={backfill} onDismiss={dismissBackfill} />
    </div>
  );
}

function DailySummary({ dayPlan }: { dayPlan: DayPlan }) {
  const allItems = Object.values(dayPlan.blocks).flatMap((block) =>
    block.itemIds.map((id: string) => dayPlan.items[id])
  );

  const total = allItems.length;
  const completed = allItems.filter((item) => item.status === 'taken').length;
  const pending = allItems.filter((item) => item.status === 'pending').length;

  const adherence = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-4 border border-primary/20">
      <h3 className="font-semibold mb-3">Today&apos;s Progress</h3>
      <div className="grid grid-cols-4 gap-3">
        <StatBox label="Total" value={total} />
        <StatBox label="Done" value={completed} color="text-green-600" />
        <StatBox label="Pending" value={pending} color="text-amber-600" />
        <StatBox label="Adherence" value={`${adherence}%`} color="text-primary" />
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: string | number; color?: string }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${color || ''}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
