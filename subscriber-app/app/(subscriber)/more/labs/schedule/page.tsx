'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export default function LabSchedulePage() {
  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE_LABS}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Test Schedule</h1>
          <p className="text-sm text-muted-foreground">Upcoming lab tests</p>
        </div>
      </header>

      <div className="p-8 bg-muted rounded-lg text-center">
        <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">
          No upcoming tests scheduled.
          <br />
          Your counselor will notify you when tests are due.
        </p>
      </div>
    </div>
  );
}
