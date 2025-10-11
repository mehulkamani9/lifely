'use client';

import { TerrainHeader } from '@/components/terrain/TerrainHeader';
import { HMSCard } from '@/components/terrain/HMSCard';
import { AxisGrid } from '@/components/terrain/AxisGrid';
import { WeeklyInsights } from '@/components/terrain/WeeklyInsights';
import { RedFlagNotice } from '@/components/terrain/RedFlagNotice';

export default function TerrainPage() {
  return (
    <>
      <TerrainHeader />
      <RedFlagNotice />
      <HMSCard />
      <WeeklyInsights />
      <AxisGrid />
    </>
  );
}
