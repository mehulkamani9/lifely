/**
 * @deprecated This component has been removed from the dashboard.
 * Replaced by mini widgets and notification banner in Phase 2.
 * Kept for reference during refactor. Will be deleted after Phase 2 completion.
 *
 * Previous usage: Horizontal scrollable navigation chips on dashboard
 * Badge data structure preserved in store for use in Phase 2 mini widgets
 */

'use client';

import { useRouter } from 'next/navigation';
import {
  Home,
  UtensilsCrossed,
  Mountain,
  MessageCircle,
  Pill,
  Archive,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Badges } from '@/lib/mock';
import { ROUTES } from '@/lib/routes';

interface SmartDockProps {
  badges: Badges;
}

const dockItems = [
  {
    name: 'Today',
    href: ROUTES.MORE_DAY_VIEW,
    icon: Home,
    badge: null,
  },
  {
    name: 'Meals',
    href: ROUTES.MEALS,
    icon: UtensilsCrossed,
    badge: 'mealsFAS' as const,
  },
  {
    name: 'Terrain',
    href: ROUTES.TERRAIN,
    icon: Mountain,
    badge: null,
  },
  {
    name: 'Messages',
    href: ROUTES.MESSAGES,
    icon: MessageCircle,
    badge: 'messagesUnread' as const,
  },
  {
    name: 'Protocol',
    href: ROUTES.PROTOCOL,
    icon: Pill,
    badge: 'protocol' as const,
  },
  {
    name: 'Leftovers',
    href: ROUTES.LEFTOVERS,
    icon: Archive,
    badge: 'leftoversCount' as const,
  },
];

export function SmartDock({ badges }: SmartDockProps) {
  const router = useRouter();

  const getBadgeContent = (badgeType: typeof dockItems[number]['badge']) => {
    if (!badgeType) return null;

    switch (badgeType) {
      case 'mealsFAS':
        return `FAS ${badges.mealsFAS}`;
      case 'messagesUnread':
        return badges.messagesUnread > 0 ? `${badges.messagesUnread} new` : null;
      case 'protocol':
        return `v${badges.protocol.version} · Day ${badges.protocol.day}`;
      case 'leftoversCount':
        return badges.leftoversCount > 0 ? `${badges.leftoversCount}` : null;
      default:
        return null;
    }
  };

  return (
    <div className="w-full mb-6">
      <div className="relative">
        {/* Horizontal scrollable container */}
        <div
          className="flex gap-2 overflow-x-auto pb-2 px-1 scrollbar-hide snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {dockItems.map((item) => {
            const Icon = item.icon;
            const badgeContent = getBadgeContent(item.badge);

            return (
              <Button
                key={item.name}
                variant="outline"
                size="sm"
                onClick={() => {
                  // For now, show a toast or navigate to placeholder
                  router.push(item.href);
                }}
                className={cn(
                  'flex-shrink-0 flex items-center gap-2 px-4 py-6 rounded-xl snap-start',
                  'bg-white border-border shadow-sm',
                  'hover:bg-secondary/50 hover:scale-105 active:scale-95',
                  'transition-all duration-200',
                  'focus-visible:ring-2 focus-visible:ring-ring',
                  'min-w-[120px]'
                )}
              >
                <Icon className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                <div className="flex flex-col items-start gap-1">
                  <span className="text-sm font-medium text-foreground">
                    {item.name}
                  </span>
                  {badgeContent && (
                    <Badge
                      variant="secondary"
                      className="text-xs bg-accent/20 text-accent-foreground border-accent/30"
                    >
                      {badgeContent}
                    </Badge>
                  )}
                </div>
              </Button>
            );
          })}
        </div>

        {/* Fade indicators on edges */}
        <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
