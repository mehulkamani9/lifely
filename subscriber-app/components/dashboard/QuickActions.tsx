'use client';

import { Button } from '@/components/ui/button';
import { Utensils, FileText, Pill, AlertCircle, MessageSquare, Calendar } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { getCurrentTimeBlock } from '@/lib/utils/timeBlocks';
import { useDayPlanStore, useAlertsStore, useMealsStore } from '@/lib/stores';

export function QuickActions() {
  const currentBlock = getCurrentTimeBlock();
  const { dayPlan } = useDayPlanStore();
  const { alerts } = useAlertsStore();
  const { plannedMeals } = useMealsStore();

  const blockItems = dayPlan.blocks[currentBlock]?.itemIds?.map(id => dayPlan.items[id]) || [];
  const hasPendingMeal = plannedMeals.length > 0;
  const pendingDose = blockItems.find(item =>
    item.type === 'nutrient' && item.status === 'pending'
  );

  const criticalAlerts = alerts.filter(a =>
    a.status === 'new' && a.severity === 'critical'
  ).length;

  const actions = getContextualActions(
    currentBlock,
    hasPendingMeal,
    !!pendingDose,
    criticalAlerts
  );

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <ActionButton key={action.label} {...action} />
        ))}
      </div>
    </div>
  );
}

interface Action {
  label: string;
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
  variant?: 'default' | 'outline' | 'destructive';
  badge?: number;
}

function getContextualActions(
  timeBlock: string,
  hasPendingMeal: boolean,
  hasPendingDose: boolean,
  criticalAlerts: number
): Action[] {
  const actions: Action[] = [];

  if (criticalAlerts > 0) {
    actions.push({
      label: 'View Alerts',
      icon: AlertCircle,
      href: ROUTES.ALERTS,
      variant: 'destructive',
      badge: criticalAlerts,
    });
  }

  if (hasPendingMeal) {
    actions.push({
      label: 'Log Meal',
      icon: Utensils,
      onClick: () => {
        const element = document.getElementById('meal-log');
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
      variant: 'default',
    });
  } else {
    actions.push({
      label: 'Log Meal',
      icon: Utensils,
      href: ROUTES.MEALS,
      variant: 'outline',
    });
  }

  if (hasPendingDose) {
    actions.push({
      label: 'Mark Dose',
      icon: Pill,
      onClick: () => {
        const element = document.getElementById('current-block');
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
      variant: 'default',
    });
  }

  actions.push({
    label: 'Add Note',
    icon: FileText,
    href: ROUTES.MORE_SYMPTOMS,
    variant: 'outline',
  });

  if (actions.length < 4) {
    actions.push({
      label: 'Message',
      icon: MessageSquare,
      href: ROUTES.MESSAGES,
      variant: 'outline',
    });
  }

  if (actions.length < 4) {
    actions.push({
      label: 'Full Day',
      icon: Calendar,
      href: ROUTES.MORE_DAY_VIEW,
      variant: 'outline',
    });
  }

  return actions.slice(0, 4);
}

function ActionButton({ label, icon: Icon, href, onClick, variant = 'outline', badge }: Action) {
  const content = (
    <div className="relative w-full h-full">
      <div className="flex flex-col items-center justify-center gap-2 py-4">
        <Icon className="w-6 h-6" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && badge > 0 && (
        <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        <Button variant={variant} className="w-full h-auto p-0">
          {content}
        </Button>
      </Link>
    );
  }

  return (
    <Button variant={variant} className="w-full h-auto p-0" onClick={onClick}>
      {content}
    </Button>
  );
}
