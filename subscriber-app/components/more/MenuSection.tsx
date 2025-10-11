'use client';

import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number; // For unread counts, pending items, etc.
  external?: boolean; // For external links (opens in new tab)
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  className?: string;
}

export function MenuSection({ title, items, className }: MenuSectionProps) {
  return (
    <section className={cn('space-y-3', className)}>
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
        {title}
      </h2>
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm">
        {items.map((item, index) => {
          const Icon = item.icon;
          const isLast = index === items.length - 1;

          const content = (
            <>
              <div className="flex items-center gap-3 flex-1">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </>
          );

          const className = cn(
            'flex items-center justify-between p-4 transition-colors hover:bg-accent',
            !isLast && 'border-b border-border'
          );

          if (item.external) {
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            );
          }

          return (
            <Link key={item.href} href={item.href} className={className}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
