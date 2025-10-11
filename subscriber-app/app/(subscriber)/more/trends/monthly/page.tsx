'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Award, TrendingUp, Target, Calendar } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useAnalyticsStore } from '@/lib/stores';
import { cn } from '@/lib/utils';

export default function MonthlyTrendsPage() {
  const { monthlyData } = useAnalyticsStore();

  const currentMonth = monthlyData[0];
  const previousMonth = monthlyData[1];

  // Calculate month-over-month changes
  const adherenceChange = currentMonth && previousMonth
    ? currentMonth.adherence - previousMonth.adherence
    : 0;
  const hmsChange = currentMonth && previousMonth
    ? currentMonth.hmsAvg - previousMonth.hmsAvg
    : 0;
  const fasChange = currentMonth && previousMonth
    ? currentMonth.fasAvg - previousMonth.fasAvg
    : 0;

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
          <h1 className="text-2xl font-bold text-foreground">Monthly Summary</h1>
          <p className="text-sm text-muted-foreground">
            Month-over-month progress
          </p>
        </div>
      </header>

      {/* Current Month Hero */}
      {currentMonth && (
        <div className="bg-gradient-to-br from-primary/15 to-primary/5 rounded-2xl p-6 border border-primary/30">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">{currentMonth.monthName}</h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-4xl font-bold text-primary mb-1">
                {currentMonth.adherence}%
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                Average Adherence
              </div>
              {adherenceChange !== 0 && (
                <ChangeIndicator change={adherenceChange} suffix="%" />
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Weeks in Protocol</span>
                <span className="font-bold">{currentMonth.weeksInProtocol}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Items Completed</span>
                <span className="font-bold">{currentMonth.totalItemsCompleted}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Meals Logged</span>
                <span className="font-bold">{currentMonth.totalMealsLogged}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Score Comparison */}
      {currentMonth && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Score Averages</h3>

          <div className="grid gap-3">
            {/* HMS */}
            <ScoreComparisonCard
              label="HMS"
              icon={Award}
              current={currentMonth.hmsAvg}
              previous={previousMonth?.hmsAvg}
              change={hmsChange}
              color="primary"
            />

            {/* FAS */}
            <ScoreComparisonCard
              label="FAS"
              icon={Target}
              current={currentMonth.fasAvg}
              previous={previousMonth?.fasAvg}
              change={fasChange}
              color="green"
            />
          </div>
        </div>
      )}

      {/* Monthly History */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Monthly History</h3>
        {monthlyData.map((month, index) => (
          <MonthCard key={month.month} month={month} isLatest={index === 0} />
        ))}
      </div>

      {/* Achievements */}
      {currentMonth && (
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-3">This Month's Highlights</h3>
          <div className="space-y-2">
            {currentMonth.adherence >= 80 && (
              <Achievement
                emoji="🎯"
                text="Maintained 80%+ adherence"
                type="success"
              />
            )}
            {hmsChange > 0 && (
              <Achievement
                emoji="📈"
                text={`HMS improved by ${hmsChange} points`}
                type="success"
              />
            )}
            {fasChange > 0 && (
              <Achievement
                emoji="🍽️"
                text={`FAS improved by ${fasChange} points`}
                type="success"
              />
            )}
            {currentMonth.totalMealsLogged >= 70 && (
              <Achievement
                emoji="✅"
                text={`Logged ${currentMonth.totalMealsLogged} meals`}
                type="success"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Helper Components
function ChangeIndicator({ change, suffix = '' }: { change: number; suffix?: string }) {
  return (
    <div className={cn(
      'text-sm font-medium flex items-center gap-1',
      change > 0 ? 'text-green-600' : change < 0 ? 'text-red-600' : 'text-muted-foreground'
    )}>
      {change > 0 ? '↗' : change < 0 ? '↘' : '→'}
      {Math.abs(change)}{suffix} vs last month
    </div>
  );
}

function ScoreComparisonCard({ label, icon: Icon, current, previous, change, color }: any) {
  const colorClasses: Record<string, string> = {
    primary: 'text-primary',
    green: 'text-green-600',
  };

  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className={cn('w-5 h-5', colorClasses[color])} />
          </div>
          <div>
            <h4 className="font-semibold">{label}</h4>
            <div className="text-2xl font-bold mt-1">{current}</div>
            {previous !== undefined && change !== 0 && (
              <ChangeIndicator change={change} />
            )}
          </div>
        </div>
        {previous !== undefined && (
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Previous</div>
            <div className="text-lg font-medium text-muted-foreground">{previous}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function MonthCard({ month, isLatest }: any) {
  return (
    <div className={cn(
      'bg-card rounded-xl p-4 border',
      isLatest ? 'border-primary' : 'border-border'
    )}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold">{month.monthName}</h4>
          {isLatest && (
            <span className="text-xs text-primary font-medium">Current Month</span>
          )}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{month.adherence}%</div>
          <div className="text-xs text-muted-foreground">Adherence</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 text-center">
        <div>
          <div className="text-lg font-bold">{month.hmsAvg}</div>
          <div className="text-xs text-muted-foreground">HMS</div>
        </div>
        <div>
          <div className="text-lg font-bold">{month.fasAvg}</div>
          <div className="text-xs text-muted-foreground">FAS</div>
        </div>
        <div>
          <div className="text-lg font-bold">{month.weeksInProtocol}</div>
          <div className="text-xs text-muted-foreground">Weeks</div>
        </div>
        <div>
          <div className="text-lg font-bold">{month.totalMealsLogged}</div>
          <div className="text-xs text-muted-foreground">Meals</div>
        </div>
      </div>
    </div>
  );
}

function Achievement({ emoji, text, type }: { emoji: string; text: string; type: 'success' | 'neutral' }) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-muted">
      <span className="text-xl">{emoji}</span>
      <span className="text-sm font-medium">{text}</span>
    </div>
  );
}
