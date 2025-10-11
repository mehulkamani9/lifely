'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useLabsStore } from '@/lib/stores';
import { MarkerTrendChart } from '@/components/labs/MarkerTrendChart';

export default function LabTrendsPage() {
  const { results } = useLabsStore();

  // Extract all unique markers from all results
  const allMarkers = new Map<string, { unit: string; referenceRange: any }>();

  results.forEach((result) => {
    result.markers.forEach((marker) => {
      if (!allMarkers.has(marker.name)) {
        allMarkers.set(marker.name, {
          unit: marker.unit,
          referenceRange: marker.referenceRange,
        });
      }
    });
  });

  const markerOptions = Array.from(allMarkers.entries()).map(([name, info]) => ({
    name,
    ...info,
  }));

  const [selectedMarker, setSelectedMarker] = useState<string>(
    markerOptions.length > 0 ? markerOptions[0].name : ''
  );

  const selectedMarkerInfo = markerOptions.find(m => m.name === selectedMarker);

  if (markerOptions.length === 0) {
    return (
      <div className="space-y-6 pb-24">
        <header className="flex items-center gap-3">
          <Link href={ROUTES.MORE_LABS}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Marker Trends</h1>
            <p className="text-sm text-muted-foreground">
              Track markers over time
            </p>
          </div>
        </header>

        <div className="p-8 bg-muted rounded-xl text-center">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground font-semibold mb-2">
            No marker data available
          </p>
          <p className="text-sm text-muted-foreground">
            Upload lab results to see trends over time
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE_LABS}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Marker Trends</h1>
          <p className="text-sm text-muted-foreground">
            Track markers over time
          </p>
        </div>
      </header>

      {/* Marker Selector */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Select Marker</label>
        <Select value={selectedMarker} onValueChange={setSelectedMarker}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {markerOptions.map((marker) => (
              <SelectItem key={marker.name} value={marker.name}>
                {marker.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Chart */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <MarkerTrendChart
          markerName={selectedMarker}
          referenceRange={selectedMarkerInfo?.referenceRange}
          unit={selectedMarkerInfo?.unit}
        />
      </div>

      {/* Info */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          About Trends
        </h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Track how your markers change over time. Reference ranges are shown as dashed lines.
          Discuss concerning trends with your counselor.
        </p>
      </div>
    </div>
  );
}
