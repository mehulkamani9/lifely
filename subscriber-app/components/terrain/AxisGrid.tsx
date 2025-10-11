'use client';

import { useState } from 'react';
import { AxisTile } from './AxisTile';
import { AxisDrawer } from './AxisDrawer';
import { useSubscriberStore } from '@/lib/store';
import type { AxisScore } from '@/lib/mock';

export function AxisGrid() {
  const { axes } = useSubscriberStore();
  const [selectedAxis, setSelectedAxis] = useState<AxisScore | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {axes.map((axis) => (
          <AxisTile
            key={axis.key}
            axis={axis}
            onClick={() => setSelectedAxis(axis)}
          />
        ))}
      </div>

      {selectedAxis && (
        <AxisDrawer
          axis={selectedAxis}
          open={!!selectedAxis}
          onClose={() => setSelectedAxis(null)}
        />
      )}
    </>
  );
}
