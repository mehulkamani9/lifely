'use client';

import { useState } from 'react';
import { Check, X, Pause, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSubscriberStore, useDayPlanStore } from '@/lib/stores';
import { SkipReasonSheet } from './SkipReasonSheet';
import { PauseSheet } from './PauseSheet';
import { GuardrailBanner } from './GuardrailBanner';
import type { PlanItem } from '@/lib/mock';

interface ItemCardProps {
  item: PlanItem;
}

export function ItemCard({ item }: ItemCardProps) {
  const [showRationale, setShowRationale] = useState(false);
  const [showSkipSheet, setShowSkipSheet] = useState(false);
  const [showPauseSheet, setShowPauseSheet] = useState(false);

  const { explanationMode, setExplanationMode } = useSubscriberStore();
  const { updateActionStatus } = useDayPlanStore();

  const handleTook = () => {
    updateActionStatus(item.id, 'taken', null);
  };

  const handleSkipped = (reason: string, note?: string) => {
    updateActionStatus(item.id, 'skipped', note || reason);
  };

  const handlePaused = (duration: string, note?: string) => {
    updateActionStatus(item.id, 'paused', note || duration);
  };

  const isCompleted = item.status !== 'pending';

  // Calculate if item is within make-up window
  const isInMakeUpWindow = () => {
    if (!item.makeUpHours) return false;
    // In a real app, would check current time against item's scheduled time
    // For mock, we'll randomly show this for demo purposes
    return false; // Set to true to test make-up banner
  };

  const getMakeUpMessage = () => {
    if (!item.makeUpHours) return '';
    return `You can still take this within ${item.makeUpHours} hours.`;
  };

  const getStatusBadge = () => {
    switch (item.status) {
      case 'taken':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-green-600" />
            <span className="text-xs font-medium text-green-900">Taken</span>
          </div>
        );
      case 'skipped':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-gray-400" />
            <span className="text-xs font-medium text-gray-700">Skipped</span>
            {item.skipReason && (
              <span className="text-xs text-gray-500">• {item.skipReason}</span>
            )}
          </div>
        );
      case 'paused':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-amber-600" />
            <span className="text-xs font-medium text-amber-900">Paused</span>
            {item.pausedUntil && (
              <span className="text-xs text-amber-700">• {item.pausedUntil}</span>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  const getItemTypeIcon = () => {
    switch (item.type) {
      case 'nutrient':
        return '💊';
      case 'hydration':
        return '💧';
      case 'movement':
        return '🏃';
      case 'breathwork':
        return '🌬️';
      case 'note':
        return '📝';
      default:
        return '';
    }
  };

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-4">
      {/* Critical Item Paused Banner */}
      {item.critical && item.status === 'paused' && (
        <GuardrailBanner
          type="critical-paused"
          message="Important step on hold. Your counselor has been notified."
        />
      )}

      {/* Make-up Window Banner */}
      {isInMakeUpWindow() && (
        <GuardrailBanner type="makeup-ok" message={getMakeUpMessage()} />
      )}

      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{getItemTypeIcon()}</span>
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
          </div>
          {item.instruction && (
            <p className="text-sm text-muted-foreground mb-2">{item.instruction}</p>
          )}
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-xs border-primary/30 text-primary bg-primary/5"
            >
              {item.axis} Axis
            </Badge>
            {item.critical && (
              <Badge variant="outline" className="text-xs border-amber-500/30 text-amber-700 bg-amber-50">
                Critical
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Status Badge */}
      {isCompleted && <div className="mb-4">{getStatusBadge()}</div>}

      {/* Action Buttons */}
      {!isCompleted && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          <Button
            onClick={handleTook}
            className="min-h-[48px] bg-primary hover:bg-primary/90 text-primary-foreground"
            aria-label="Mark as took"
          >
            <Check className="w-5 h-5 mr-1" />
            Took
          </Button>
          <Button
            onClick={() => setShowSkipSheet(true)}
            variant="outline"
            className="min-h-[48px] border-2 hover:bg-destructive/10 hover:border-destructive/50"
            aria-label="Mark as skipped"
          >
            <X className="w-5 h-5 mr-1" />
            Skipped
          </Button>
          <Button
            onClick={() => setShowPauseSheet(true)}
            variant="outline"
            className="min-h-[48px] border-2 hover:bg-amber-50 hover:border-amber-500/50"
            aria-label="Pause this action"
          >
            <Pause className="w-5 h-5 mr-1" />
            Pause
          </Button>
        </div>
      )}

      {/* Why this today? */}
      <div className="border-t border-border pt-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowRationale(!showRationale)}
          className="w-full text-xs text-primary hover:text-primary/80 hover:bg-secondary/50"
          aria-expanded={showRationale}
        >
          {showRationale ? (
            <>
              <ChevronUp className="w-4 h-4 mr-1" />
              Hide details
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-1" />
              Why this today?
            </>
          )}
        </Button>

        {showRationale && (
          <div className="mt-3 space-y-3 animate-in slide-in-from-top-2 duration-200">
            {/* Simple/Detailed Tabs */}
            <div className="flex gap-2 border-b border-border">
              <button
                onClick={() => setExplanationMode('simple')}
                className={cn(
                  'px-4 py-2 text-sm font-medium transition-colors',
                  explanationMode === 'simple'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Simple
              </button>
              <button
                onClick={() => setExplanationMode('detailed')}
                className={cn(
                  'px-4 py-2 text-sm font-medium transition-colors',
                  explanationMode === 'detailed'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Detailed
              </button>
            </div>

            {/* Rationale Content */}
            <div className="p-4 bg-secondary/20 rounded-lg text-sm text-foreground leading-relaxed">
              {explanationMode === 'simple'
                ? item.rationale.simple
                : item.rationale.detailed}
            </div>
          </div>
        )}
      </div>

      {/* Skip Reason Sheet */}
      <SkipReasonSheet
        open={showSkipSheet}
        onClose={() => setShowSkipSheet(false)}
        onConfirm={handleSkipped}
        itemTitle={item.title}
      />

      {/* Pause Sheet */}
      <PauseSheet
        open={showPauseSheet}
        onClose={() => setShowPauseSheet(false)}
        onConfirm={handlePaused}
        itemTitle={item.title}
      />
    </Card>
  );
}
