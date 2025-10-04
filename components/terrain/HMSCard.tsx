'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useSubscriberStore } from '@/lib/store';

export function HMSCard() {
  const { hmsTerrain, simpleDetailedPrefs, setSimpleDetailedPref } = useSubscriberStore();
  const view = simpleDetailedPrefs['hms'] || 'simple';

  const chartData = [
    { value: hmsTerrain.score },
    { value: 100 - hmsTerrain.score },
  ];

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];

  const TrendIcon =
    hmsTerrain.trend === 'up'
      ? TrendingUp
      : hmsTerrain.trend === 'down'
      ? TrendingDown
      : Minus;

  return (
    <Card className="p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Healing Momentum Score
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {hmsTerrain.focusLine}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <TrendIcon className="w-4 h-4" />
          <span className="font-medium">{hmsTerrain.score}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center -mt-16">
            <div className="text-3xl font-bold text-primary">
              {hmsTerrain.score}
            </div>
            <div className="text-xs text-muted-foreground">out of 100</div>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex gap-2 mb-3">
            <Button
              variant={view === 'simple' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref('hms', 'simple')}
            >
              Simple
            </Button>
            <Button
              variant={view === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref('hms', 'detailed')}
            >
              Detailed
            </Button>
          </div>

          {view === 'simple' ? (
            <p className="text-sm text-muted-foreground">
              Your overall momentum reflects how well your actions, food, and symptoms are aligning.
            </p>
          ) : (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Adherence</span>
                <span className="font-medium">{hmsTerrain.factors.adherencePct}% (40%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Food Score (FAS)</span>
                <span className="font-medium">{hmsTerrain.factors.fas} (30%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lifestyle</span>
                <span className="font-medium">{hmsTerrain.factors.lifestyleScore} (15%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Symptoms</span>
                <span className="font-medium">
                  {hmsTerrain.factors.symptomsDelta > 0 ? '+' : ''}
                  {hmsTerrain.factors.symptomsDelta} (10%)
                </span>
              </div>
              {hmsTerrain.factors.labsSignal !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Labs</span>
                  <span className="font-medium">
                    {hmsTerrain.factors.labsSignal > 0 ? '+' : ''}
                    {hmsTerrain.factors.labsSignal} (5%)
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
