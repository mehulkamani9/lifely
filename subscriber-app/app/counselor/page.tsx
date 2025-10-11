'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Users, Bell, FileText } from 'lucide-react';
import { ROUTES } from '@/lib/routes';

const counselorMenuItems = [
  {
    name: 'Approvals Queue',
    href: '/counselor/engagement/queue',
    icon: Users,
    description: 'Review pending summaries and nudges',
  },
  {
    name: 'Nudge Studio',
    href: '/counselor/engagement/nudges',
    icon: Bell,
    description: 'Manage automation rules and drafts',
  },
  {
    name: 'Script Library',
    href: '/counselor/engagement/scripts',
    icon: FileText,
    description: 'Ready responses for common scenarios',
  },
];

export default function CounselorPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Counselor Dashboard</h1>
        <p className="text-sm text-muted-foreground">Engagement & Coaching Tools</p>
      </div>

      <div className="grid gap-4">
        {counselorMenuItems.map((item) => {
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

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> This is the counselor interface. To view the subscriber experience,
          navigate to{' '}
          <Link href={ROUTES.DASHBOARD} className="underline font-medium">
            /
          </Link>
          .
        </p>
      </div>
    </>
  );
}
