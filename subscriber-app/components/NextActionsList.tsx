'use client';

import { useState } from 'react';
import { Check, X, Pause, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSubscriberStore } from '@/lib/store';
import type { TodayAction } from '@/lib/mock';

interface NextActionsListProps {
  actions: TodayAction[];
}

function ActionCard({ action }: { action: TodayAction }) {
  const [showRationale, setShowRationale] = useState(false);
  const [showReasonSheet, setShowReasonSheet] = useState(false);
  const [showPauseSheet, setShowPauseSheet] = useState(false);
  const { updateActionStatus, explanationMode } = useSubscriberStore();

  const handleTook = () => {
    updateActionStatus(action.id, 'took');
    // Show success toast (in real app)
    alert('Nice — logged successfully.');
  };

  const handleSkipped = (reason?: string) => {
    updateActionStatus(action.id, 'skipped');
    setShowReasonSheet(false);
    alert(`Noted. Tomorrow is a fresh start.${reason ? ` (Reason: ${reason})` : ''}`);
  };

  const handlePaused = (duration?: string) => {
    updateActionStatus(action.id, 'paused');
    setShowPauseSheet(false);
    alert(`This item is paused${duration ? ` for ${duration}` : ''}. Your counselor will guide you if needed.`);
  };

  const isCompleted = action.status && action.status !== 'pending';

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {action.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {action.instruction}
          </p>
          <Badge
            variant="outline"
            className="text-xs border-primary/30 text-primary bg-primary/5"
          >
            {action.axisTag} Axis
          </Badge>
        </div>
      </div>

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
            onClick={() => setShowReasonSheet(true)}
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

      {isCompleted && (
        <div className="p-3 bg-secondary/30 rounded-lg mb-4 text-sm text-center font-medium">
          {action.status === 'took' && '✓ Completed'}
          {action.status === 'skipped' && '− Skipped'}
          {action.status === 'paused' && '⏸ Paused'}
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
                onClick={() => useSubscriberStore.setState({ explanationMode: 'simple' })}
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
                onClick={() => useSubscriberStore.setState({ explanationMode: 'detailed' })}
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
                ? action.rationale.simple
                : action.rationale.detailed}
            </div>
          </div>
        )}
      </div>

      {/* Skip Reason Sheet */}
      {showReasonSheet && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-2xl p-6 animate-in slide-in-from-bottom duration-300">
            <h4 className="text-lg font-semibold mb-4">Why are you skipping?</h4>
            <div className="space-y-2">
              {['Forgot', 'Away from home', 'Felt heavy', 'Other'].map((reason) => (
                <Button
                  key={reason}
                  variant="outline"
                  className="w-full min-h-[48px] justify-start"
                  onClick={() => handleSkipped(reason)}
                >
                  {reason}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4"
              onClick={() => setShowReasonSheet(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Pause Sheet */}
      {showPauseSheet && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-2xl p-6 animate-in slide-in-from-bottom duration-300">
            <h4 className="text-lg font-semibold mb-4">Pause for how long?</h4>
            <div className="space-y-2">
              {['1 day', '3 days', 'Until review with counselor'].map((duration) => (
                <Button
                  key={duration}
                  variant="outline"
                  className="w-full min-h-[48px] justify-start"
                  onClick={() => handlePaused(duration)}
                >
                  {duration}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4"
              onClick={() => setShowPauseSheet(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

export function NextActionsList({ actions }: NextActionsListProps) {
  // Show only next 2 actions
  const nextActions = actions.slice(0, 2);

  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-foreground mb-4">Next 2 Actions</h2>
      {nextActions.map((action) => (
        <ActionCard key={action.id} action={action} />
      ))}
    </div>
  );
}
