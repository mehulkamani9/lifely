'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, TrendingUp, Calendar, Award, Target } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useAnalyticsStore } from '@/lib/stores';
import { cn } from '@/lib/utils';

export default function TrendsPage() {
  const { weeklyData, monthlyData, insights } = useAnalyticsStore();

  const currentWeek = weeklyData[0];
  const currentMonth = monthlyData[0];

  // Calculate trends
  const weeklyTrend = weeklyData.length >= 2
    ? weeklyData[0].adherence - weeklyData[1].adherence
    : 0;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Trending Analysis</h1>
          <p className="text-sm text-muted-foreground">
            Your progress over time
          </p>
        </div>
      </header>

      {/* Current Period Summary */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h2 className="font-semibold">This Week</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-3xl font-bold text-primary">
              {currentWeek.adherence}%
            </div>
            <div className="text-sm text-muted-foreground">Adherence</div>
            {weeklyTrend !== 0 && (
              <div className={cn(
                'text-xs mt-1 flex items-center gap-1',
                weeklyTrend > 0 ? 'text-green-600' : 'text-red-600'
              )}>
                {weeklyTrend > 0 ? '↗' : '↘'} {Math.abs(weeklyTrend)}% vs last week
              </div>
            )}
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">
              {currentWeek.itemsCompleted}
            </div>
            <div className="text-sm text-muted-foreground">
              of {currentWeek.totalItems} items
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={Award}
          label="HMS"
          value={currentWeek.hms}
          trend={weeklyData.length >= 2 ? currentWeek.hms - weeklyData[1].hms : 0}
        />
        <StatCard
          icon={Target}
          label="FAS"
          value={currentWeek.fas}
          trend={weeklyData.length >= 2 ? currentWeek.fas - weeklyData[1].fas : 0}
        />
        <StatCard
          icon={TrendingUp}
          label="Meals"
          value={`${currentWeek.mealsLogged}/${currentWeek.totalMeals}`}
          trend={weeklyData.length >= 2 ? currentWeek.mealsLogged - weeklyData[1].mealsLogged : 0}
        />
      </div>

      {/* Insights */}
      {insights.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Insights</h3>
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}

      {/* View Options */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Detailed Views</h3>
        <div className="grid gap-3">
          <Link href={ROUTES.MORE_TRENDS_WEEKLY}>
            <ViewCard
              title="Weekly Trends"
              description="4-week adherence and score patterns"
              icon={Calendar}
            />
          </Link>
          <Link href={ROUTES.MORE_TRENDS_MONTHLY}>
            <ViewCard
              title="Monthly Summary"
              description="Month-over-month progress"
              icon={TrendingUp}
            />
          </Link>
          <Link href={ROUTES.MORE_TRENDS_SCORES}>
            <ViewCard
              title="Score History"
              description="HMS and FAS tracking"
              icon={Award}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function StatCard({ icon: Icon, label, value, trend }: any) {
  const hasTrend = trend !== 0 && trend !== undefined;

  return (
    <div className="bg-card rounded-xl p-3 border border-border">
      <Icon className="w-5 h-5 mb-2 text-primary" />
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
      {hasTrend && (
        <div className={cn(
          'text-xs mt-1',
          trend > 0 ? 'text-green-600' : 'text-red-600'
        )}>
          {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}
        </div>
      )}
    </div>
  );
}

function InsightCard({ insight }: { insight: any }) {
  const bgColors: Record<string, string> = {
    positive: 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800',
    neutral: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800',
    concern: 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800',
  };

  const textColors: Record<string, string> = {
    positive: 'text-green-900 dark:text-green-100',
    neutral: 'text-blue-900 dark:text-blue-100',
    concern: 'text-amber-900 dark:text-amber-100',
  };

  return (
    <div className={cn('rounded-xl p-4 border', bgColors[insight.type])}>
      <p className={cn('font-medium mb-1', textColors[insight.type])}>
        {insight.message}
      </p>
      {insight.recommendation && (
        <p className={cn('text-sm mt-2', textColors[insight.type])}>
          💡 {insight.recommendation}
        </p>
      )}
    </div>
  );
}

function ViewCard({ title, description, icon: Icon }: any) {
  return (
    <div className="bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}
