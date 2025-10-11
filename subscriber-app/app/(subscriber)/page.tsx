'use client';

import { useState } from 'react';
import { MiniWidgets } from '@/components/dashboard/MiniWidgets';
import { NotificationBanner } from '@/components/dashboard/NotificationBanner';
import { TimeBlockCarousel } from '@/components/dashboard/TimeBlockCarousel';
import { HydrationTracker } from '@/components/dashboard/HydrationTracker';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { QuickMealLog } from '@/components/dashboard/QuickMealLog';
import { QuickSymptomLog } from '@/components/dashboard/QuickSymptomLog';
import { useSubscriberStore, useAlertsStore, useMealsStore } from '@/lib/stores';
import { getTopNotification } from '@/lib/utils/notifications';
import { getCurrentTimeBlock } from '@/lib/utils/timeBlocks';
import { ROUTES } from '@/lib/routes';
import Link from 'next/link';

export default function DashboardPage() {
  const { subscriber, badges } = useSubscriberStore();
  const { alerts } = useAlertsStore();
  const { plannedMeals } = useMealsStore();
  const [showSymptomLog, setShowSymptomLog] = useState(false);

  // Get highest priority notification
  const notification = getTopNotification(alerts, {
    unread: badges.messagesUnread,
    latest: badges.messagesUnread > 0 ? 'New message from your counselor' : undefined,
  });

  // Get current time block
  const currentBlock = getCurrentTimeBlock();

  // Check for pending meal
  const pendingMeal = plannedMeals[0];

  return (
    <div className="space-y-6 pb-24">
      {/* Welcome Header */}
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome, {subscriber.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* Notification Banner */}
      {notification && (
        <NotificationBanner
          type={notification.type}
          message={notification.message}
          id={notification.id}
          onDismiss={() => {
            // Notification dismissed - persisted in sessionStorage
          }}
        />
      )}

      {/* Mini Widgets */}
      <MiniWidgets />

      {/* Time Block Carousel */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Your Day</h2>
        <TimeBlockCarousel currentBlock={currentBlock} />
      </div>

      {/* Quick Meal Log (if pending meal exists) */}
      {pendingMeal && (
        <QuickMealLog
          mealId={pendingMeal.timeLabel}
          mealName={`${pendingMeal.timeLabel.charAt(0).toUpperCase()}${pendingMeal.timeLabel.slice(1)}`}
          plannedDescription={pendingMeal.title}
          timeLabel={pendingMeal.timeLabel}
        />
      )}

      {/* Quick Symptom Log (toggle) */}
      {showSymptomLog && (
        <QuickSymptomLog onClose={() => setShowSymptomLog(false)} />
      )}

      <HydrationTracker />

      {/* Quick Actions */}
      <QuickActions />

      {/* Link to full day view */}
      <Link href={ROUTES.MORE_DAY_VIEW}>
        <div className="text-center text-sm text-primary hover:underline py-2">
          See full day (vertical) →
        </div>
      </Link>
    </div>
  );
}
