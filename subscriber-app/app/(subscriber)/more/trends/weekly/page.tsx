'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useAnalyticsStore } from '@/lib/stores';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

export default function WeeklyTrendsPage() {
  const { weeklyData } = useAnalyticsStore();

  // Format data for chart
  const chartData = [...weeklyData].reverse().map((week) => ({
    week: format(new Date(week.weekStart), 'MMM dd'),
    fullWeek: `${format(new Date(week.weekStart), 'MMM dd')} - ${format(new Date(week.weekEnd), 'MMM dd')}`,
    adherence: week.adherence,
    hms: week.hms,
    fas: week.fas,
  }));

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE_TRENDS}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Weekly Trends</h1>
          <p className="text-sm text-muted-foreground">
            Last 4 weeks
          </p>
        </div>
      </header>

      {/* Adherence Chart */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-4">Adherence Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="week"
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelFormatter={(label, payload) => payload[0]?.payload?.fullWeek || label}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="adherence"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--primary))', r: 4 }}
              name="Adherence %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* HMS/FAS Chart */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-4">Scores Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="week"
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelFormatter={(label, payload) => payload[0]?.payload?.fullWeek || label}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="hms"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--primary))', r: 4 }}
              name="HMS"
            />
            <Line
              type="monotone"
              dataKey="fas"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 4 }}
              name="FAS"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Breakdown */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Weekly Breakdown</h3>
        {weeklyData.map((week, index) => (
          <WeekCard key={index} week={week} isLatest={index === 0} />
        ))}
      </div>
    </div>
  );
}

function WeekCard({ week, isLatest }: any) {
  const weekStart = format(new Date(week.weekStart), 'MMM dd');
  const weekEnd = format(new Date(week.weekEnd), 'MMM dd');

  return (
    <div className={`bg-card rounded-xl p-4 border ${isLatest ? 'border-primary' : 'border-border'}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold">{weekStart} - {weekEnd}</h4>
          {isLatest && (
            <span className="text-xs text-primary font-medium">This Week</span>
          )}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{week.adherence}%</div>
          <div className="text-xs text-muted-foreground">Adherence</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 text-center">
        <div>
          <div className="text-lg font-bold">{week.hms}</div>
          <div className="text-xs text-muted-foreground">HMS</div>
        </div>
        <div>
          <div className="text-lg font-bold">{week.fas}</div>
          <div className="text-xs text-muted-foreground">FAS</div>
        </div>
        <div>
          <div className="text-lg font-bold">{week.mealsLogged}</div>
          <div className="text-xs text-muted-foreground">Meals</div>
        </div>
        <div>
          <div className="text-lg font-bold">{week.hydrationAvg.toFixed(1)}</div>
          <div className="text-xs text-muted-foreground">Hydration</div>
        </div>
      </div>
    </div>
  );
}
