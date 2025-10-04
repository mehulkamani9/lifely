'use client';

import { HealingMomentumCard } from '@/components/HealingMomentumCard';
import { SmartDock } from '@/components/SmartDock';
import { NextActionsList } from '@/components/NextActionsList';
import { AlertBanner } from '@/components/AlertBanner';
import { useSubscriberStore } from '@/lib/store';

export default function HomePage() {
  const { subscriber, hms, todayPlan, badges, alert, dismissAlert } =
    useSubscriberStore();

  return (
    <div className="space-y-6">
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

      {/* Alert Banner (conditional) */}
      {alert && (
        <AlertBanner
          type={alert.type}
          message={alert.message}
          onDismiss={dismissAlert}
        />
      )}

      {/* Healing Momentum Card */}
      <HealingMomentumCard
        score={hms.score}
        trend={hms.trend}
        focusLine={hms.focusLine}
      />

      {/* Smart Dock */}
      <SmartDock badges={badges} />

      {/* Next 2 Actions */}
      <NextActionsList actions={todayPlan} />

      {/* Footer spacing for bottom nav */}
      <div className="h-4" />
    </div>
  );
}
