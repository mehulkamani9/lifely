'use client';

import { LeftoverList } from '@/components/leftovers/LeftoverList';

export default function LeftoversPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Leftover Manager
        </h1>
        <p className="text-sm text-muted-foreground">
          Guidance for remaining items
        </p>
      </div>

      <LeftoverList />
    </>
  );
}
