'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Calendar, TrendingUp, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useLabsStore, type LabMarker } from '@/lib/stores';
import { notFound, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { MarkerComparison } from '@/components/labs/MarkerComparison';

export default function LabDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { results } = useLabsStore();
  const result = results.find(r => r.id === params.id);

  if (!result) {
    notFound();
  }

  const testDate = new Date(result.testDate);
  const uploadDate = new Date(result.uploadDate);

  // Handler to view trends for first marker
  const handleViewTrends = () => {
    if (result.markers.length > 0) {
      router.push(ROUTES.MORE_LABS_TRENDS);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE_LABS}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">{result.testName}</h1>
          <p className="text-sm text-muted-foreground">
            {testDate.toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </div>
      </header>

      {/* Test Info Card */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Test Information</h3>
        <div className="space-y-2 text-sm">
          <InfoRow label="Test Date" value={testDate.toLocaleDateString()} />
          <InfoRow label="Upload Date" value={uploadDate.toLocaleDateString()} />
          <InfoRow label="Test Type" value={result.testType.toUpperCase()} />
          <InfoRow label="File" value={result.fileName} />
          {result.tags && result.tags.length > 0 && (
            <div className="flex gap-2 pt-2">
              {result.tags.map((tag, index) => (
                <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Counselor Notes */}
      {result.counselorNotes && (
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <div className="flex gap-3">
            <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Counselor Notes
              </h3>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {result.counselorNotes}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Markers */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Test Results</h3>
        <div className="space-y-2">
          {result.markers.map((marker, index) => (
            <MarkerCard key={index} marker={marker} />
          ))}
        </div>
      </div>

      {/* Marker History (if multiple tests exist) */}
      {results.length > 1 && result.markers.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Historical Comparison</h3>
          <div className="space-y-4">
            {result.markers.slice(0, 3).map((marker, index) => (
              <div key={index} className="bg-card rounded-xl p-4 border border-border">
                <MarkerComparison
                  markerName={marker.name}
                  results={results}
                />
              </div>
            ))}
          </div>
          <Link href={ROUTES.MORE_LABS_TRENDS}>
            <Button variant="outline" className="w-full">
              <TrendingUp className="w-4 h-4 mr-2" />
              View All Marker Trends
            </Button>
          </Link>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleViewTrends}
          disabled={result.markers.length === 0}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          View Trends
        </Button>
        {result.fileUrl && (
          <Button variant="outline" className="flex-1">
            <FileText className="w-4 h-4 mr-2" />
            View PDF
          </Button>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function MarkerCard({ marker }: { marker: LabMarker }) {
  const statusConfig = {
    normal: { bg: 'bg-green-50 dark:bg-green-950', border: 'border-green-200 dark:border-green-800', text: 'text-green-700 dark:text-green-300' },
    low: { bg: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-700 dark:text-amber-300' },
    high: { bg: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-700 dark:text-amber-300' },
    critical: { bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800', text: 'text-red-700 dark:text-red-300' },
  };

  const config = statusConfig[marker.status];
  const hasRange = marker.referenceRange.min !== undefined || marker.referenceRange.max !== undefined;

  return (
    <div className={cn('rounded-lg p-4 border', config.bg, config.border)}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold">{marker.name}</h4>
          {hasRange && (
            <p className="text-xs text-muted-foreground mt-1">
              Reference: {marker.referenceRange.min !== undefined && `${marker.referenceRange.min}`}
              {marker.referenceRange.min !== undefined && marker.referenceRange.max !== undefined && ' - '}
              {marker.referenceRange.max !== undefined && `${marker.referenceRange.max}`} {marker.unit}
            </p>
          )}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">
            {marker.value} <span className="text-sm font-normal text-muted-foreground">{marker.unit}</span>
          </div>
          {marker.flag && (
            <span className={cn('text-xs font-semibold', config.text)}>
              {marker.flag}
            </span>
          )}
        </div>
      </div>

      {marker.status !== 'normal' && (
        <div className={cn('text-sm font-medium mt-2', config.text)}>
          {marker.status === 'low' && '↓ Below normal range'}
          {marker.status === 'high' && '↑ Above normal range'}
          {marker.status === 'critical' && '⚠️ Critical value'}
        </div>
      )}
    </div>
  );
}
