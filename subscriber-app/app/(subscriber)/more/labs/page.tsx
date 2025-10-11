'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Upload, FileText, TrendingUp, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useLabsStore, type LabResult } from '@/lib/stores';
import { cn } from '@/lib/utils';

export default function LabsPage() {
  const { results, schedule } = useLabsStore();

  const pendingReview = results.filter(r => r.status === 'pending').length;
  const actionNeeded = results.filter(r => r.status === 'action_needed').length;
  const upcomingTests = schedule.filter(s => s.status === 'upcoming').length;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Lab Results</h1>
          <p className="text-sm text-muted-foreground">
            Your test results repository
          </p>
        </div>
        <Link href={ROUTES.MORE_LABS_UPLOAD}>
          <Button size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>
        </Link>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={FileText}
          label="Total Tests"
          value={results.length}
          color="text-blue-600"
        />
        <StatCard
          icon={AlertCircle}
          label="Pending Review"
          value={pendingReview}
          color={pendingReview > 0 ? 'text-amber-600' : 'text-green-600'}
        />
        <StatCard
          icon={Calendar}
          label="Upcoming"
          value={upcomingTests}
          color="text-purple-600"
        />
      </div>

      {/* Alerts */}
      {actionNeeded > 0 && (
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 dark:text-red-100 mb-1">
                Action Required
              </h3>
              <p className="text-sm text-red-800 dark:text-red-200">
                {actionNeeded} test result(s) require your attention. Review with your counselor.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Recent Tests</h3>
          <Link href={ROUTES.MORE_LABS_SCHEDULE}>
            <Button variant="ghost" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </Link>
        </div>

        {results.length > 0 ? (
          <>
            <div className="space-y-3">
              {results.map((result) => (
                <LabResultCard key={result.id} result={result} />
              ))}
            </div>

            {/* Quick Trends */}
            {results.length > 1 && (
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Quick Trends</h3>
                  <Link href={ROUTES.MORE_LABS_TRENDS}>
                    <Button variant="ghost" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>

                <div className="grid gap-3">
                  {['Vitamin D (25-OH)', 'Hemoglobin', 'TSH'].map((markerName) => {
                    const hasData = results.some(r =>
                      r.markers.some(m => m.name === markerName)
                    );

                    if (!hasData) return null;

                    return (
                      <Link key={markerName} href={ROUTES.MORE_LABS_TRENDS}>
                        <div className="bg-card rounded-lg p-3 border border-border hover:border-primary transition-colors">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{markerName}</span>
                            <TrendingUp className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-8 bg-muted rounded-xl text-center">
            <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground font-semibold mb-2">
              No lab results yet
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Upload your first test report to get started
            </p>
            <Link href={ROUTES.MORE_LABS_UPLOAD}>
              <Button>
                <Upload className="w-4 h-4 mr-2" />
                Upload Report
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper Components
function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-card rounded-xl p-3 border border-border">
      <Icon className={cn('w-5 h-5 mb-2', color)} />
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

function LabResultCard({ result }: { result: LabResult }) {
  const statusConfig = {
    pending: { label: 'Pending Review', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300', icon: AlertCircle },
    reviewed: { label: 'Reviewed', color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', icon: CheckCircle },
    action_needed: { label: 'Action Needed', color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', icon: AlertCircle },
  };

  const config = statusConfig[result.status];
  const StatusIcon = config.icon;

  const abnormalMarkers = result.markers.filter(m => m.status !== 'normal').length;
  const hasAbnormal = abnormalMarkers > 0;

  return (
    <Link href={`/more/labs/${result.id}`}>
      <div className={cn(
        'bg-card rounded-xl p-4 border transition-colors hover:border-primary',
        hasAbnormal ? 'border-amber-200 dark:border-amber-800' : 'border-border'
      )}>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold">{result.testName}</h4>
              <span className={cn('px-2 py-0.5 text-xs rounded-full', config.color)}>
                {config.label}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {new Date(result.testDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-muted-foreground">
                {result.markers.length} marker{result.markers.length !== 1 ? 's' : ''}
              </span>
              {hasAbnormal && (
                <span className="text-amber-600 dark:text-amber-400 font-medium">
                  {abnormalMarkers} abnormal
                </span>
              )}
            </div>
          </div>
          <TrendingUp className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </Link>
  );
}
