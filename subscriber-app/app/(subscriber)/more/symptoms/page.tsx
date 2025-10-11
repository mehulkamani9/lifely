'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Plus } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export default function SymptomsPage() {
  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Symptom Journal</h1>
          <p className="text-sm text-muted-foreground">Track how you feel</p>
        </div>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Entry
        </Button>
      </header>

      <div className="bg-card rounded-lg p-4 shadow-sm">
        <label className="block text-sm font-medium mb-2">
          How are you feeling today?
        </label>
        <Textarea
          placeholder="Note any symptoms, energy levels, or how your body feels..."
          rows={4}
        />
        <Button className="mt-3 w-full">Save Entry</Button>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Recent Entries</h2>
        <div className="p-6 bg-muted rounded-lg text-center text-sm text-muted-foreground">
          No entries yet. Start tracking your symptoms above.
        </div>
      </div>
    </div>
  );
}
