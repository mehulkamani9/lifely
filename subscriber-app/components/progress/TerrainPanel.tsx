'use client';

import { HMSCard } from '@/components/terrain/HMSCard';
import { AxisGrid } from '@/components/terrain/AxisGrid';
import { WeeklyInsights } from '@/components/terrain/WeeklyInsights';
import { RedFlagNotice } from '@/components/terrain/RedFlagNotice';
import { Info } from 'lucide-react';

export function TerrainPanel() {
  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4 flex gap-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900 dark:text-blue-100">
          <strong>Your Terrain Map</strong> shows how 8 body systems are responding to your protocol.
          Tap any axis to see detailed insights.
        </div>
      </div>

      {/* Red Flag Notice (if any) */}
      <RedFlagNotice />

      {/* HMS Terrain Card */}
      <HMSCard />

      {/* Weekly Insights */}
      <WeeklyInsights />

      {/* 8 Axis Tiles */}
      <AxisGrid />
    </div>
  );
}
