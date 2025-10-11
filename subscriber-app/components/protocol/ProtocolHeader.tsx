'use client';

import { useSubscriberStore } from '@/lib/store';

export function ProtocolHeader() {
  const { protocolMeta } = useSubscriberStore();

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold text-foreground mb-1">
        Protocol v{protocolMeta.version}
      </h1>
      <p className="text-sm text-muted-foreground mb-3">
        Day {protocolMeta.day} of {protocolMeta.cycleLength}
      </p>

      {protocolMeta.nextChangeoverETA <= 7 && (
        <div className="text-sm text-accent">
          Changeover starts in ~{protocolMeta.nextChangeoverETA} days.
        </div>
      )}
    </div>
  );
}
