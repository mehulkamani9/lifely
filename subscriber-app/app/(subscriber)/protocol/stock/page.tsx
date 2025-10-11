'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, Minus, PackagePlus, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useProtocolStore } from '@/lib/stores';
import { useState } from 'react';

export default function StockPage() {
  const { stock, addPack, usePack: decrementPack } = useProtocolStore();

  const [adjusting, setAdjusting] = useState<string | null>(null);

  // Calculate totals
  const totalPacks = stock.reduce((sum, item) => sum + item.qtyOnHand, 0);
  const avgDaysPerPack = 0.5; // 2 packs per day
  const coverageDays = Math.floor(totalPacks * avgDaysPerPack);
  const criticalItems = stock.filter(item => item.daysRemaining <= 3);

  const handleUsePack = (itemId: string) => {
    decrementPack(itemId);
    setAdjusting(null);
  };

  const handleAddPack = (itemId: string) => {
    addPack(itemId, 1);
    setAdjusting(null);
  };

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
          <h1 className="text-2xl font-bold text-foreground">Stock & Coverage</h1>
          <p className="text-sm text-muted-foreground">
            Manage inventory
          </p>
        </div>
      </header>

      {/* Coverage Summary */}
      <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Current Coverage
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {coverageDays}
            </div>
            <div className="text-sm text-muted-foreground">Days Remaining</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {totalPacks}
            </div>
            <div className="text-sm text-muted-foreground">Total Packs</div>
          </div>
        </div>

        {coverageDays <= 7 && (
          <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950 rounded-lg border border-amber-200 dark:border-amber-800">
            <div className="flex gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div className="text-sm text-amber-900 dark:text-amber-100">
                <strong>Low coverage warning:</strong> Consider ordering a refill soon.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Critical Alerts */}
      {criticalItems.length > 0 && (
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <h3 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Critical Stock ({criticalItems.length})
          </h3>
          <div className="space-y-2">
            {criticalItems.map(item => (
              <div key={item.id} className="text-sm text-red-800 dark:text-red-200">
                {item.name}: <strong>{item.qtyOnHand} packs</strong> ({item.daysRemaining} days)
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock Items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Stock Items</h3>
          <Button variant="outline" size="sm">
            <PackagePlus className="w-4 h-4 mr-2" />
            Scan Delivery
          </Button>
        </div>

        <div className="space-y-3">
          {stock.map((item) => {
            const isAdjusting = adjusting === item.id;
            const isLowStock = item.daysRemaining <= 7;
            const isCritical = item.daysRemaining <= 3;

            return (
              <div
                key={item.id}
                className={`bg-card rounded-xl p-4 border transition-all ${
                  isCritical
                    ? 'border-red-300 dark:border-red-800'
                    : isLowStock
                    ? 'border-amber-300 dark:border-amber-800'
                    : 'border-border'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.dosePerDay}x daily • {item.instructions}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{item.qtyOnHand}</div>
                    <div className={`text-xs ${
                      isCritical ? 'text-red-600' :
                      isLowStock ? 'text-amber-600' : 'text-muted-foreground'
                    }`}>
                      {item.daysRemaining} days
                    </div>
                  </div>
                </div>

                {isAdjusting ? (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleUsePack(item.id)}
                    >
                      <Minus className="w-4 h-4 mr-2" />
                      Use 1
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAddPack(item.id)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add 1
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setAdjusting(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setAdjusting(item.id)}
                  >
                    Adjust Stock
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
