'use client';

import { DayHeader } from '@/components/DayHeader';
import { TimeBlock } from '@/components/TimeBlock';
import { BackfillBar } from '@/components/BackfillBar';
import { AlertBanner } from '@/components/alerts/AlertBanner';
import { useSubscriberStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import type { TimeBlockKey } from '@/lib/mock';

export default function TodayPage() {
  const router = useRouter();
  const {
    subscriber,
    mode,
    dayPlan,
    backfill,
    syncPending,
    alerts,
    recordChangeoverResponse,
    dismissBackfill,
  } = useSubscriberStore();

  // Determine current time block based on hour
  const getCurrentBlock = (): TimeBlockKey => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'bedtime';
  };

  const currentBlock = getCurrentBlock();

  // Time block configuration
  const timeBlocks: Array<{
    key: TimeBlockKey;
    title: string;
  }> = [
    { key: 'morning', title: 'Morning' },
    { key: 'afternoon', title: 'Afternoon' },
    { key: 'evening', title: 'Evening' },
    { key: 'bedtime', title: 'Bedtime' },
  ];

  // Get relevant alerts for Today page
  const subscriberId = 'sub-001';
  const todayAlerts = alerts.filter(
    (a) =>
      a.subscriberId === subscriberId &&
      (a.type === 'missed_dose' || a.type === 'critical_pause' || a.type === 'red_flag') &&
      a.status !== 'resolved'
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Day Header */}
      <DayHeader
        subscriberName={subscriber.name}
        todayFocus={dayPlan.todayFocus}
        mode={mode}
        syncPending={syncPending}
      />

      {/* Inline Alert Banners */}
      {todayAlerts.length > 0 && (
        <div className="space-y-3 px-4">
          {todayAlerts.map((alert) => (
            <AlertBanner
              key={alert.id}
              severity={alert.severity}
              title={alert.title}
              message={alert.message}
              cta={{
                label:
                  alert.type === 'red_flag' || alert.type === 'critical_pause'
                    ? 'Message counselor'
                    : 'View alerts',
                onClick: () => router.push('/alerts'),
              }}
            />
          ))}
        </div>
      )}

      {/* Time Blocks */}
      <div className="space-y-4">
        {timeBlocks.map(({ key, title }) => {
          const block = dayPlan.blocks[key];
          const items = block.itemIds
            .map((itemId) => dayPlan.items[itemId])
            .filter(Boolean);

          // Show changeover banner only on first block and if in changeover window
          const showChangeoverBanner =
            key === 'morning' &&
            dayPlan.guardrails.changeoverWindow &&
            !dayPlan.guardrails.changeoverResponse;

          return (
            <TimeBlock
              key={key}
              blockKey={key}
              title={title}
              windowLabel={block.windowLabel}
              items={items}
              isCurrentBlock={key === currentBlock}
              showChangeoverBanner={showChangeoverBanner}
              onChangeoverResponse={recordChangeoverResponse}
            />
          );
        })}
      </div>

      {/* Backfill Bar */}
      <BackfillBar backfill={backfill} onDismiss={dismissBackfill} />

      {/* Extra spacing for bottom nav + backfill bar */}
      <div className="h-24" />
    </div>
  );
}
