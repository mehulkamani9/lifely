'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, Mountain, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    name: 'Today',
    href: '/home',
    icon: Home,
    label: 'Today\'s guidance',
  },
  {
    name: 'Meals',
    href: '/meals',
    icon: UtensilsCrossed,
    label: 'Meal tracking',
  },
  {
    name: 'Terrain',
    href: '/terrain',
    icon: Mountain,
    label: 'My terrain',
  },
  {
    name: 'More',
    href: '/more',
    icon: MoreHorizontal,
    label: 'Control hub',
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border shadow-lg"
      aria-label="Main navigation"
    >
      <div className="max-w-md mx-auto px-2 py-2">
        <ul className="flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.name} className="flex-1">
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors min-h-[60px]',
                    'hover:bg-secondary/50 active:bg-secondary',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-6 h-6',
                      isActive ? 'stroke-[2.5]' : 'stroke-2'
                    )}
                    aria-hidden="true"
                  />
                  <span className="text-xs">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
