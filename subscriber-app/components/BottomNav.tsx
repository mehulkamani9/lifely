'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, TrendingUp, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROUTES, isActiveRoute } from '@/lib/routes';

const navItems = [
  {
    label: 'Dashboard',
    href: ROUTES.DASHBOARD,
    icon: Home,
  },
  {
    label: 'Messages',
    href: ROUTES.MESSAGES,
    icon: MessageSquare,
  },
  {
    label: 'Progress',
    href: ROUTES.PROGRESS,
    icon: TrendingUp,
  },
  {
    label: 'More',
    href: ROUTES.MORE,
    icon: Menu,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = isActiveRoute(pathname, item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors',
                  'hover:text-primary',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
