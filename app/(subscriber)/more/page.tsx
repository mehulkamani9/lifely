'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Pill, Archive, Settings, User, Calendar, FileText } from 'lucide-react';

const menuItems = [
  {
    name: 'Protocol & Stock',
    href: '/protocol',
    icon: Pill,
    description: 'View your current protocol and manage stock',
  },
  {
    name: 'Leftovers',
    href: '/leftovers',
    icon: Archive,
    description: 'Manage changeover items',
  },
  {
    name: 'Weekly Summary',
    href: '/engagement/weekly',
    icon: Calendar,
    description: 'View your weekly wins and focus areas',
  },
  {
    name: 'Monthly Review',
    href: '/engagement/monthly',
    icon: FileText,
    description: 'See your monthly progress and insights',
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'App preferences and notifications',
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: User,
    description: 'Your health profile and history',
  },
];

export default function MorePage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">More</h1>
        <p className="text-sm text-muted-foreground">Control hub</p>
      </div>

      <div className="grid gap-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.name} href={item.href}>
              <Card className="p-5 hover:border-primary transition-colors active:scale-[0.98]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </>
  );
}
