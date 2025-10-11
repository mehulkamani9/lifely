'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HealingMomentumCard } from '@/components/HealingMomentumCard';
import { FASPanel } from '@/components/progress/FASPanel';
import { TerrainPanel } from '@/components/progress/TerrainPanel';
import { useTerrainStore, useMealsStore, useDayPlanStore } from '@/lib/stores';
import { TrendingUp, Activity, Target } from 'lucide-react';
import type { TrendDirection } from '@/lib/mock';

export default function ProgressPage() {
  const { hms } = useTerrainStore();
  const { fas, macroInsights, microInsights, mealLogs } = useMealsStore();
  const { dayPlan } = useDayPlanStore();

  // Calculate daily adherence
  const totalItems = Object.values(dayPlan.blocks).reduce(
    (sum, block) => sum + block.itemIds.length,
    0
  );
  const completedItems = Object.values(dayPlan.blocks).reduce(
    (sum, block) =>
      sum + block.itemIds.filter(id => dayPlan.items[id].status === 'taken').length,
    0
  );
  const adherence = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-bold text-foreground">Your Progress</h1>
        <p className="text-sm text-muted-foreground">
          Track your healing journey over time
        </p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          label="HMS"
          value={hms.score}
          trend={hms.trend}
          subtitle="Momentum"
        />
        <StatCard
          label="FAS"
          value={fas.score}
          trend={fas.trend}
          subtitle="Food Score"
        />
        <StatCard
          label="Today"
          value={`${adherence}%`}
          subtitle="Adherence"
        />
      </div>

      {/* Tab Navigation */}
      <Tabs defaultValue="hms" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="hms" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            HMS
          </TabsTrigger>
          <TabsTrigger value="fas" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            FAS
          </TabsTrigger>
          <TabsTrigger value="terrain" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Terrain
          </TabsTrigger>
        </TabsList>

        {/* HMS Tab */}
        <TabsContent value="hms" className="space-y-4 mt-6">
          <HealingMomentumCard
            score={hms.score}
            trend={hms.trend}
            focusLine={hms.focusLine}
          />

          {/* Placeholder for additional HMS insights */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-semibold mb-2">This Week&apos;s Trend</h3>
            <p className="text-sm text-muted-foreground">
              Trend chart coming in Phase 9 (Trending Analysis)
            </p>
          </div>
        </TabsContent>

        {/* FAS Tab */}
        <TabsContent value="fas" className="space-y-4 mt-6">
          <FASPanel
            fas={fas}
            macroInsights={macroInsights}
            microInsights={microInsights}
            mealLogs={mealLogs}
          />
        </TabsContent>

        {/* Terrain Tab */}
        <TabsContent value="terrain" className="space-y-4 mt-6">
          <TerrainPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Quick stat card component
function StatCard({
  label,
  value,
  trend,
  subtitle,
}: {
  label: string;
  value: string | number;
  trend?: TrendDirection;
  subtitle: string;
}) {
  const getTrendIcon = () => {
    if (!trend) return null;
    if (trend === 'up') return '�';
    if (trend === 'down') return '�';
    return '�';
  };

  return (
    <div className="bg-card rounded-xl p-3 border border-border">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="flex items-baseline gap-1">
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <span className="text-sm text-muted-foreground">
            {getTrendIcon()}
          </span>
        )}
      </div>
      <div className="text-xs text-muted-foreground mt-1">{subtitle}</div>
    </div>
  );
}
