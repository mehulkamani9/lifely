'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, MessageCircle } from 'lucide-react';
import { MetricMini } from '@/components/engagement/MetricMini';
import { useSubscriberStore } from '@/lib/store';

export default function WeeklySummaryPage() {
  const { weeklySummary, engagementViewPref, setEngagementView } = useSubscriberStore();

  const weekDate = new Date(weeklySummary.weekOfISO);
  const formattedDate = weekDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const TrendIcon =
    weeklySummary.hms.trend === 'up'
      ? TrendingUp
      : weeklySummary.hms.trend === 'down'
      ? TrendingDown
      : Minus;

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-1">
          Weekly Wins & Focus
        </h1>
        <p className="text-sm text-muted-foreground">{formattedDate}</p>
      </div>

      {weeklySummary.draftBySystem && !weeklySummary.approvedAtISO && (
        <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            Your counselor is reviewing this; you&apos;re seeing a preview.
          </p>
        </div>
      )}

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Wins</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {weeklySummary.wins.map((win, idx) => (
            <Badge key={idx} variant="secondary" className="text-sm py-2 px-3">
              {win}
            </Badge>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-foreground mb-4">Focus This Week</h2>
        <div className="flex flex-wrap gap-2">
          {weeklySummary.focuses.map((focus, idx) => (
            <Badge key={idx} className="text-sm py-2 px-3 bg-accent">
              {focus}
            </Badge>
          ))}
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">This Week&apos;s Metrics</h2>
        <div className="flex gap-4">
          <MetricMini label="Adherence" value={weeklySummary.adherencePct} />
          <MetricMini label="FAS" value={weeklySummary.fas} />
          <div className="flex-1">
            <div className="text-xs text-muted-foreground mb-1">HMS</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">
                {weeklySummary.hms.score}
              </span>
              <TrendIcon className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>
        </div>
      </Card>

      {weeklySummary.counselorNote && (
        <Card className="p-6 mb-6 bg-accent/10 border-accent/30">
          <div className="text-xs font-semibold text-accent mb-2">FROM YOUR COUNSELOR</div>
          <p className="text-sm text-foreground">{weeklySummary.counselorNote}</p>
        </Card>
      )}

      <Card className="p-6 mb-6">
        <div className="flex gap-2 mb-4">
          <Button
            variant={engagementViewPref === 'simple' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setEngagementView('simple')}
          >
            Simple
          </Button>
          <Button
            variant={engagementViewPref === 'detailed' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setEngagementView('detailed')}
          >
            Detailed
          </Button>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm text-foreground leading-relaxed">
            {engagementViewPref === 'simple'
              ? 'Great flow - 5-day morning streak. Let&apos;s aim for 2 earlier dinners this week.'
              : 'Adherence 86%; FAS 68 (late dinners lowered score). Hydration avg 6/8 supported steady mornings.'}
          </p>
        </div>
      </Card>

      <div className="flex gap-3">
        <Link href="/messages" className="flex-1">
          <Button variant="outline" className="w-full">
            <MessageCircle className="w-4 h-4 mr-2" />
            Message counselor
          </Button>
        </Link>
        <Link href="/engagement/monthly" className="flex-1">
          <Button className="w-full">See Monthly Review</Button>
        </Link>
      </div>
    </>
  );
}
