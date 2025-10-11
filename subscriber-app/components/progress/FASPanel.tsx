'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MacroInsights, MicroInsights, MealLog, FAS } from '@/lib/mock';

interface FASPanelProps {
  fas: FAS;
  macroInsights: MacroInsights;
  microInsights: MicroInsights;
  mealLogs: MealLog[];
}

export function FASPanel({ fas, macroInsights, microInsights, mealLogs }: FASPanelProps) {
  const [view, setView] = useState<'overview' | 'macros' | 'micros'>('overview');

  const TrendIcon = fas.trend === 'up' ? TrendingUp : fas.trend === 'down' ? TrendingDown : Minus;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Food Adherence Score
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-green-600 dark:text-green-400">
                {fas.score}
              </span>
              <TrendIcon className={cn(
                'w-6 h-6',
                fas.trend === 'up' && 'text-green-600',
                fas.trend === 'down' && 'text-amber-600',
                fas.trend === 'flat' && 'text-muted-foreground'
              )} />
            </div>
          </div>
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
            <UtensilsCrossed className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {fas.simpleSummary}
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          variant={view === 'overview' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setView('overview')}
          className="flex-1"
        >
          Overview
        </Button>
        <Button
          variant={view === 'macros' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setView('macros')}
          className="flex-1"
        >
          Macros
        </Button>
        <Button
          variant={view === 'micros' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setView('micros')}
          className="flex-1"
        >
          Micros
        </Button>
      </div>

      {view === 'overview' && <OverviewView mealLogs={mealLogs} fas={fas} />}
      {view === 'macros' && <MacrosView insights={macroInsights} />}
      {view === 'micros' && <MicrosView insights={microInsights} />}
    </div>
  );
}

function OverviewView({ mealLogs, fas }: { mealLogs: MealLog[]; fas: FAS }) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  });

  const thisWeekLogs = mealLogs.filter(log => last7Days.includes(log.dateISO));
  const loggedCount = thisWeekLogs.length;
  const adherencePercent = Math.round((loggedCount / 21) * 100);

  const plateDistribution = thisWeekLogs.reduce((acc, log) => {
    acc[log.plate] = (acc[log.plate] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const lightPct = Math.round(((plateDistribution['light'] || 0) / loggedCount) * 100) || 0;
  const balancedPct = Math.round(((plateDistribution['balanced'] || 0) / loggedCount) * 100) || 0;
  const heavyPct = Math.round(((plateDistribution['heavy'] || 0) / loggedCount) * 100) || 0;

  return (
    <div className="space-y-4">
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">This Week</h3>
        <div className="grid grid-cols-3 gap-4">
          <StatItem label="Meals Logged" value={`${loggedCount}/21`} />
          <StatItem label="Adherence" value={`${adherencePercent}%`} />
          <StatItem label="Avg Plate" value="Balanced" />
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Meal Patterns</h3>
        <div className="space-y-3">
          <PatternBar label="Light meals" percentage={lightPct} color="bg-green-500" />
          <PatternBar label="Balanced meals" percentage={balancedPct} color="bg-blue-500" />
          <PatternBar label="Heavy meals" percentage={heavyPct} color="bg-amber-500" />
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-2">Insights</h3>
        <p className="text-sm text-muted-foreground">{fas.detailedSummary}</p>
      </div>
    </div>
  );
}

function MacrosView({ insights }: { insights: MacroInsights }) {
  return (
    <div className="space-y-4">
      <MacroCard label="Protein" level={insights.protein} description="Essential for tissue repair and muscle maintenance" />
      <MacroCard label="Fiber" level={insights.fiber} description="Supports digestive health and gut microbiome" />
      <MacroCard label="Fats" level={insights.fats} description="Important for hormone production and nutrient absorption" />
      <MacroCard label="Carb Quality" level={insights.carbQuality} description="Focus on whole grains and complex carbohydrates" />
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="text-3xl">Water</div>
          <div className="flex-1">
            <h4 className="font-semibold">Hydration Average</h4>
            <p className="text-sm text-muted-foreground">{insights.hydrationAvg} glasses per day</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MicrosView({ insights }: { insights: MicroInsights }) {
  return (
    <div className="space-y-4">
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold">Late Dinners</h4>
          <span className={cn('text-xs px-2 py-1 rounded-full', insights.lateDinnerPct > 40 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300')}>
            {insights.lateDinnerPct}%
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {insights.lateDinnerPct > 40 ? 'Try to eat dinner earlier for better digestion' : 'Good dinner timing supports better sleep'}
        </p>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full"></div>
          <div>
            <h4 className="font-semibold">Food Diversity</h4>
            <p className="text-sm text-muted-foreground">{insights.diversityCount} different food types this week</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h4 className="font-semibold mb-2">Micronutrient Hints</h4>
        <ul className="space-y-1">
          {insights.micronutrientHints.map((hint, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary">-</span>
              <span>{hint}</span>
            </li>
          ))}
        </ul>
      </div>

      {insights.faraliCompliancePct !== undefined && (
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Farali Compliance</h4>
            <span className="text-lg font-bold text-primary">{insights.faraliCompliancePct}%</span>
          </div>
          <p className="text-sm text-muted-foreground">Adherence to fasting protocol guidelines</p>
        </div>
      )}
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
}

function PatternBar({ label, percentage, color }: { label: string; percentage: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span className="text-muted-foreground">{percentage}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className={cn('h-full transition-all', color)} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function MacroCard({ label, level, description }: { label: string; level: string; description: string }) {
  const getStatusColor = (level: string) => {
    if (level === 'low') return 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300';
    if (level === 'high') return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
    if (level === 'balanced') return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
    return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
  };

  const getStatusText = (level: string) => {
    if (level === 'low') return 'Low';
    if (level === 'high') return 'High';
    if (level === 'balanced') return 'Balanced';
    if (level === 'mixed') return 'Mixed';
    return level;
  };

  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-semibold">{label}</h4>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <span className={cn('text-xs px-2 py-1 rounded-full whitespace-nowrap', getStatusColor(level))}>
          {getStatusText(level)}
        </span>
      </div>
    </div>
  );
}
