'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Activity, Droplet, Utensils, Clock, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { InsightCard } from './InsightCard';
import type { FAS, MacroInsights, MicroInsights } from '@/lib/mock';

interface FASPanelProps {
  fas: FAS;
  macroInsights: MacroInsights;
  microInsights: MicroInsights;
}

export function FASPanel({ fas, macroInsights, microInsights }: FASPanelProps) {
  const [showDetailed, setShowDetailed] = useState(false);

  // Create data for the dial chart
  const data = [
    { name: 'Score', value: fas.score },
    { name: 'Remaining', value: 100 - fas.score },
  ];

  const COLORS = ['#C88C3A', '#E9E3D5']; // copper gold and earth beige

  const getTrendIcon = () => {
    switch (fas.trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-green-600" aria-label="Trending up" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-amber-600" aria-label="Trending down" />;
      case 'flat':
        return <Minus className="w-5 h-5 text-muted-foreground" aria-label="Steady" />;
    }
  };

  return (
    <div className="mb-6">
      {/* FAS Dial */}
      <Card className="p-6 rounded-2xl shadow-md mb-4">
        <h2 className="text-xl font-bold text-foreground mb-4">Food Adherence Score</h2>

        <div className="flex flex-col items-center mb-4">
          {/* Dial Chart */}
          <div className="relative w-48 h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Score Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold text-primary">{fas.score}</div>
              <div className="text-sm text-muted-foreground">FAS</div>
            </div>
          </div>

          {/* Trend Indicator */}
          <div className="flex items-center gap-2 mb-3">
            {getTrendIcon()}
            <span className="text-sm font-medium text-foreground">
              {fas.trend === 'up' && 'Improving'}
              {fas.trend === 'down' && 'Needs attention'}
              {fas.trend === 'flat' && 'Steady'}
            </span>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-4">
          <p className="text-sm text-center text-muted-foreground leading-relaxed">
            {showDetailed ? fas.detailedSummary : fas.simpleSummary}
          </p>
        </div>

        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetailed(!showDetailed)}
          className="w-full text-xs text-primary hover:text-primary/80 hover:bg-secondary/50"
        >
          {showDetailed ? 'Show less' : 'Show detailed breakdown'}
        </Button>
      </Card>

      {/* Macro Insights */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
          Macro Insights
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <InsightCard
            title="Protein"
            value={macroInsights.protein}
            status={macroInsights.protein === 'low' ? 'needs-attention' : 'balanced'}
            icon={Activity}
          />
          <InsightCard
            title="Fiber"
            value={macroInsights.fiber}
            status={macroInsights.fiber === 'low' ? 'needs-attention' : 'balanced'}
            icon={Sparkles}
          />
          <InsightCard
            title="Carbs"
            value={macroInsights.carbQuality}
            status={macroInsights.carbQuality === 'refined' ? 'needs-attention' : 'balanced'}
            icon={Utensils}
          />
          <InsightCard
            title="Hydration"
            value={`${macroInsights.hydrationAvg}/8`}
            status={macroInsights.hydrationAvg >= 7 ? 'good' : 'needs-attention'}
            icon={Droplet}
          />
        </div>
      </div>

      {/* Micro Insights */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
          Micro Insights
        </h3>
        <div className="grid grid-cols-1 gap-3">
          <InsightCard
            title="Timing"
            value={`${microInsights.lateDinnerPct}% late dinners`}
            status={microInsights.lateDinnerPct > 30 ? 'needs-attention' : 'balanced'}
            icon={Clock}
            description={
              microInsights.lateDinnerPct > 30
                ? 'Try two earlier dinners this week for better digestion.'
                : 'Good dinner timing supports restful sleep.'
            }
          />
          <InsightCard
            title="Diversity"
            value={`${microInsights.diversityCount} unique foods`}
            status={microInsights.diversityCount >= 8 ? 'good' : 'needs-attention'}
            icon={Sparkles}
            description={
              microInsights.diversityCount >= 8
                ? 'Great variety supports microbiome health.'
                : 'Aim for 10+ unique foods weekly.'
            }
          />
          {microInsights.micronutrientHints && microInsights.micronutrientHints.length > 0 && (
            <Card className="p-4 rounded-xl bg-blue-50 border-2 border-blue-200">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">Micronutrients</h4>
              <ul className="space-y-1">
                {microInsights.micronutrientHints.map((hint, index) => (
                  <li key={index} className="text-xs text-blue-800 flex items-start gap-2">
                    <span className="mt-1">•</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
