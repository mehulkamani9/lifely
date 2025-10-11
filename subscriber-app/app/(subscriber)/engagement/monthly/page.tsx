'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { useSubscriberStore } from '@/lib/store';

export default function MonthlyReviewPage() {
  const { monthlyReview, engagementViewPref, setEngagementView } = useSubscriberStore();

  const TrendIcon =
    monthlyReview.hms.trend === 'up'
      ? TrendingUp
      : monthlyReview.hms.trend === 'down'
      ? TrendingDown
      : Minus;

  const adherenceData = monthlyReview.adherenceWeekly.map((value, idx) => ({
    week: `W${idx + 1}`,
    value,
  }));

  const fasData = monthlyReview.fasSeries.map((value, idx) => ({
    day: idx + 1,
    value,
  }));

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-1">Monthly Review</h1>
        <p className="text-sm text-muted-foreground">{monthlyReview.monthLabel}</p>
      </div>

      {monthlyReview.draftBySystem && !monthlyReview.approvedAtISO && (
        <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            Your counselor is reviewing this; you&apos;re seeing a preview.
          </p>
        </div>
      )}

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Healing Momentum Score
        </h2>
        <div className="flex items-center gap-4 mb-3">
          <div className="text-4xl font-bold text-primary">{monthlyReview.hms.score}</div>
          <TrendIcon className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">{monthlyReview.hms.focusLine}</p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Adherence Trend</h2>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={adherenceData}>
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Food Score (FAS)</h2>
        <ResponsiveContainer width="100%" height={100}>
          <LineChart data={fasData}>
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Symptom & Lifestyle Highlights
        </h2>
        <div className="flex flex-wrap gap-2">
          {monthlyReview.symptomLifestyle.map((item, idx) => (
            <Badge key={idx} variant="secondary" className="text-sm py-2 px-3">
              {item}
            </Badge>
          ))}
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Axes Snapshot</h2>
        <div className="grid grid-cols-2 gap-3">
          {monthlyReview.axes.map((axis) => (
            <div
              key={axis.key}
              className="p-3 rounded-lg border border-border bg-card"
            >
              <div className="text-sm font-semibold text-foreground mb-1">{axis.key}</div>
              <Badge
                variant={
                  axis.status === 'improving'
                    ? 'default'
                    : axis.status === 'stable'
                    ? 'secondary'
                    : 'destructive'
                }
                className="text-xs"
              >
                {axis.status === 'improving'
                  ? 'Improving'
                  : axis.status === 'stable'
                  ? 'Stable'
                  : 'Attention'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Next Steps</h2>
        <ul className="space-y-2">
          {monthlyReview.counselorNextSteps.map((step, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span className="text-sm text-foreground">{step}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming</h2>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>Next changeover in ~{monthlyReview.nextChangeoverETA} days</p>
          {monthlyReview.nextLabETA && (
            <p>Next lab window ~Day {monthlyReview.nextLabETA}</p>
          )}
        </div>
      </Card>

      <div className="flex gap-2">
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

      <div className="mt-4 bg-muted/50 rounded-lg p-4">
        <p className="text-sm text-foreground leading-relaxed">
          {engagementViewPref === 'simple'
            ? 'Momentum steady this month. Two small tweaks will lift energy further.'
            : 'HMS 74 (flat). Adherence avg 83%; FAS improved to 72; sleep irregular on 5 nights slowed Hormone axis.'}
        </p>
      </div>
    </>
  );
}
