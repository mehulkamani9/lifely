'use client';

import { MenuSection } from '@/components/more/MenuSection';
import { useSubscriberStore } from '@/lib/store';
import {
  Calendar,
  Utensils,
  Pill,
  FlaskConical,
  Bell,
  BookOpen,
  Settings,
  TrendingUp,
  Package,
  Truck,
  Archive,
  Upload,
  FileText,
  HelpCircle,
  User,
  ToggleLeft,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { ROUTES } from '@/lib/routes';

export default function MoreMenuPage() {
  const { backfill, alerts, subscriber, protocol } = useSubscriberStore();

  // Calculate dynamic badges
  const backfillCount = backfill.hasBackfill ? backfill.days.length : 0;
  const newAlertsCount = alerts.filter((a) => a.status === 'new').length;
  const leftoversCount = protocol.leftovers.hasLeftovers ? protocol.leftovers.items.length : 0;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">More</h1>
        <p className="text-sm text-muted-foreground">
          Access all features and settings
        </p>
      </header>

      {/* User Info Card */}
      <div className="bg-card rounded-2xl p-4 shadow-sm flex items-center gap-4">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-lg">{subscriber.name}</h2>
          <p className="text-sm text-muted-foreground">
            {subscriber.locale === 'en-IN' ? 'India' : subscriber.locale}
          </p>
        </div>
      </div>

      {/* Daily Tracking */}
      <MenuSection
        title="Daily Tracking"
        items={[
          {
            label: 'Full Day View',
            href: ROUTES.MORE_DAY_VIEW,
            icon: Calendar,
          },
          {
            label: "Yesterday's Backfill",
            href: ROUTES.MORE_BACKFILL,
            icon: Clock,
            badge: backfillCount > 0 ? backfillCount : undefined,
          },
          {
            label: 'Symptom Journal',
            href: ROUTES.MORE_SYMPTOMS,
            icon: FileText,
          },
        ]}
      />

      {/* Meals & Nutrition */}
      <MenuSection
        title="Meals & Nutrition"
        items={[
          {
            label: 'Log Meal',
            href: ROUTES.MEALS,
            icon: Utensils,
          },
          {
            label: 'Meal History',
            href: ROUTES.MEALS_HISTORY,
            icon: Calendar,
          },
          {
            label: 'Food Adherence (FAS)',
            href: ROUTES.MEALS, // Will add /meals/fas-details in future
            icon: TrendingUp,
          },
        ]}
      />

      {/* My Protocol */}
      <MenuSection
        title="My Protocol"
        items={[
          {
            label: 'Current Protocol',
            href: ROUTES.PROTOCOL,
            icon: Pill,
          },
          {
            label: 'Stock & Coverage',
            href: ROUTES.PROTOCOL_STOCK,
            icon: Package,
          },
          {
            label: 'Delivery Tracking',
            href: ROUTES.PROTOCOL_DELIVERY,
            icon: Truck,
          },
          {
            label: 'Leftover Manager',
            href: ROUTES.LEFTOVERS,
            icon: Archive,
            badge: leftoversCount > 0 ? leftoversCount : undefined,
          },
        ]}
      />

      {/* Lab Results */}
      <MenuSection
        title="Lab Results"
        items={[
          {
            label: 'Test Results',
            href: ROUTES.MORE_LABS,
            icon: FlaskConical,
          },
          {
            label: 'Upload Report',
            href: ROUTES.MORE_LABS_UPLOAD,
            icon: Upload,
          },
          {
            label: 'Test Schedule',
            href: ROUTES.MORE_LABS_SCHEDULE,
            icon: Calendar,
          },
        ]}
      />

      {/* Insights & Analysis */}
      <MenuSection
        title="Insights & Analysis"
        items={[
          {
            label: 'Trending Analysis',
            href: ROUTES.TRENDS,
            icon: TrendingUp,
          },
          {
            label: 'Alerts History',
            href: ROUTES.ALERTS,
            icon: Bell,
            badge: newAlertsCount > 0 ? newAlertsCount : undefined,
          },
        ]}
      />

      {/* Learn & Support */}
      <MenuSection
        title="Learn & Support"
        items={[
          {
            label: 'Knowledge Library',
            href: ROUTES.KNOWLEDGE,
            icon: BookOpen,
          },
          {
            label: 'Help & FAQs',
            href: ROUTES.MORE_SUPPORT_FAQ,
            icon: HelpCircle,
          },
          {
            label: 'Contact Counselor',
            href: ROUTES.MESSAGES,
            icon: MessageSquare,
          },
        ]}
      />

      {/* Settings */}
      <MenuSection
        title="Settings"
        items={[
          {
            label: 'Preferences',
            href: ROUTES.MORE_SETTINGS,
            icon: Settings,
          },
          {
            label: 'Modes & Adjustments',
            href: ROUTES.MORE_SETTINGS_MODES,
            icon: ToggleLeft,
          },
          {
            label: 'Account',
            href: ROUTES.MORE_SETTINGS_ACCOUNT,
            icon: User,
          },
        ]}
      />
    </div>
  );
}
