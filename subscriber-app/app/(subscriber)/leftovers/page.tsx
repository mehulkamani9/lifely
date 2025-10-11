'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Archive, ArrowRight, RefreshCw, Trash2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useProtocolStore } from '@/lib/stores';
import { useState } from 'react';

export default function LeftoversPage() {
  const { leftovers, protocolMeta, handleLeftover, acknowledgeChangeover } = useProtocolStore();

  const [selectedAction, setSelectedAction] = useState<Record<string, string>>({});

  const hasLeftovers = leftovers.items.length > 0;
  const allActionsSelected = leftovers.items.every(item => selectedAction[item.id]);

  const handleSubmit = () => {
    // Process all selected actions
    leftovers.items.forEach(item => {
      const action = selectedAction[item.id];
      if (action) {
        handleLeftover(item.id, action as 'carry' | 'retire' | 'swap');
      }
    });

    // Acknowledge changeover
    acknowledgeChangeover();
  };

  if (!hasLeftovers) {
    return (
      <div className="space-y-6 pb-24">
        {/* Header */}
        <header className="flex items-center gap-3">
          <Link href={ROUTES.PROTOCOL}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Leftover Manager</h1>
            <p className="text-sm text-muted-foreground">
              Handle protocol changeover items
            </p>
          </div>
        </header>

        {/* No Leftovers State */}
        <div className="p-8 bg-muted rounded-xl text-center">
          <Archive className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground mb-2 font-semibold">
            No leftovers to manage
          </p>
          <p className="text-sm text-muted-foreground">
            This page will activate during your next protocol changeover.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.PROTOCOL}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Leftover Manager</h1>
          <p className="text-sm text-muted-foreground">
            Protocol v{protocolMeta.version} Changeover
          </p>
        </div>
      </header>

      {/* Changeover Info */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900 dark:text-blue-100">
            <strong>Protocol Updated:</strong> You&apos;re now on version {protocolMeta.version}.
            Please decide what to do with items from your previous protocol.
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatBox
          label="Total Items"
          value={leftovers.items.length}
        />
        <StatBox
          label="Total Packs"
          value={leftovers.items.reduce((sum, item) => sum + item.quantity, 0)}
        />
        <StatBox
          label="Decided"
          value={Object.keys(selectedAction).length}
          color={allActionsSelected ? 'text-green-600' : 'text-amber-600'}
        />
      </div>

      {/* Leftover Items */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Items to Review</h3>

        {leftovers.items.map((item) => {
          const action = selectedAction[item.id];

          return (
            <div
              key={item.id}
              className={`bg-card rounded-xl p-4 border transition-all ${
                action ? 'border-primary' : 'border-border'
              }`}
            >
              {/* Item Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.dosage} • {item.frequency}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Previous Protocol: v{item.fromVersion}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{item.quantity}</div>
                  <div className="text-xs text-muted-foreground">packs left</div>
                </div>
              </div>

              {/* Action Buttons */}
              {!action ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium mb-2">What would you like to do?</p>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedAction(prev => ({ ...prev, [item.id]: 'carry' }))}
                      className="flex flex-col h-auto py-3"
                    >
                      <ArrowRight className="w-5 h-5 mb-1 text-green-600" />
                      <span className="text-xs">Carry Forward</span>
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedAction(prev => ({ ...prev, [item.id]: 'swap' }))}
                      className="flex flex-col h-auto py-3"
                    >
                      <RefreshCw className="w-5 h-5 mb-1 text-blue-600" />
                      <span className="text-xs">Swap</span>
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedAction(prev => ({ ...prev, [item.id]: 'retire' }))}
                      className="flex flex-col h-auto py-3"
                    >
                      <Trash2 className="w-5 h-5 mb-1 text-red-600" />
                      <span className="text-xs">Retire</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {action === 'carry' && (
                        <>
                          <ArrowRight className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium">Carrying Forward</span>
                        </>
                      )}
                      {action === 'swap' && (
                        <>
                          <RefreshCw className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium">Will Swap</span>
                        </>
                      )}
                      {action === 'retire' && (
                        <>
                          <Trash2 className="w-4 h-4 text-red-600" />
                          <span className="text-sm font-medium">Retiring</span>
                        </>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const newActions = { ...selectedAction };
                        delete newActions[item.id];
                        setSelectedAction(newActions);
                      }}
                    >
                      Change
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {action === 'carry' && 'Item will be added to your current stock'}
                    {action === 'swap' && 'Counselor will arrange replacement with new protocol items'}
                    {action === 'retire' && 'Item will be removed from your inventory'}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      <div className="sticky bottom-20 bg-background/95 backdrop-blur-sm border-t border-border p-4 -mx-4">
        <Button
          onClick={handleSubmit}
          disabled={!allActionsSelected}
          className="w-full"
          size="lg"
        >
          {allActionsSelected
            ? 'Confirm All Decisions'
            : `Select actions for all ${leftovers.items.length} items`}
        </Button>
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number | string; color?: string }) {
  return (
    <div className="bg-card rounded-xl p-3 border border-border text-center">
      <div className={`text-2xl font-bold ${color || ''}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
