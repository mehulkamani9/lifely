'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSubscriberStore } from '@/lib/store';
import type { AxisScore } from '@/lib/mock';

interface AxisDrawerProps {
  axis: AxisScore;
  open: boolean;
  onClose: () => void;
}

export function AxisDrawer({ axis, open, onClose }: AxisDrawerProps) {
  const { simpleDetailedPrefs, setSimpleDetailedPref } = useSubscriberStore();
  const view = simpleDetailedPrefs[`axis-${axis.key}`] || 'simple';

  const statusVariant =
    axis.status === 'improving'
      ? 'default'
      : axis.status === 'stable'
      ? 'secondary'
      : 'destructive';

  const statusLabel =
    axis.status === 'improving'
      ? 'Improving'
      : axis.status === 'stable'
      ? 'Stable'
      : 'Needs attention';

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[85vh] overflow-y-auto">
        <SheetHeader>
          <div className="flex items-start justify-between">
            <div>
              <SheetTitle className="text-2xl">{axis.label}</SheetTitle>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-3xl font-bold text-primary">{axis.score}</div>
                <Badge variant={statusVariant}>{statusLabel}</Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Simple/Detailed Toggle */}
          <div className="flex gap-2">
            <Button
              variant={view === 'simple' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref(`axis-${axis.key}`, 'simple')}
            >
              Simple
            </Button>
            <Button
              variant={view === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSimpleDetailedPref(`axis-${axis.key}`, 'detailed')}
            >
              Detailed
            </Button>
          </div>

          {/* Explanation */}
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-foreground leading-relaxed">
              {view === 'simple' ? axis.simple : axis.detailed}
            </p>
          </div>

          {/* Contributors Panel */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">
              What&apos;s contributing
            </h3>
            <div className="space-y-2">
              <ContributorRow
                label="Adherence"
                value={axis.contributors.adherence}
              />
              <ContributorRow label="Food" value={axis.contributors.food} />
              <ContributorRow
                label="Lifestyle"
                value={axis.contributors.lifestyle}
              />
              <ContributorRow
                label="Symptoms"
                value={axis.contributors.symptoms}
              />
              {axis.contributors.labs !== undefined && (
                <ContributorRow label="Labs" value={axis.contributors.labs} />
              )}
            </div>
          </div>

          {/* Counselor Note */}
          {axis.counselorNote && (
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <div className="text-xs font-semibold text-accent mb-1">
                FROM YOUR COUNSELOR
              </div>
              <p className="text-sm text-foreground">{axis.counselorNote}</p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function ContributorRow({ label, value }: { label: string; value: number }) {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <div className="w-24 bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              isPositive
                ? 'bg-primary'
                : isNeutral
                ? 'bg-muted-foreground'
                : 'bg-destructive'
            }`}
            style={{
              width: `${Math.abs(value) * 10}%`,
              marginLeft: isNeutral ? '50%' : isPositive ? '50%' : '0%',
            }}
          />
        </div>
        <span
          className={`text-sm font-medium w-8 text-right ${
            isPositive
              ? 'text-primary'
              : isNeutral
              ? 'text-muted-foreground'
              : 'text-destructive'
          }`}
        >
          {value > 0 ? '+' : ''}
          {value}
        </span>
      </div>
    </div>
  );
}
