'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Check, AlertTriangle, Package } from 'lucide-react';
import type { Shipment } from '@/lib/stores';
import { useDeliveryStockSync } from '@/lib/hooks/useDeliveryStockSync';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/routes';

interface DeliveryConfirmDialogProps {
  shipment: Shipment;
  isOpen: boolean;
  onClose: () => void;
}

export function DeliveryConfirmDialog({
  shipment,
  isOpen,
  onClose,
}: DeliveryConfirmDialogProps) {
  const router = useRouter();
  const { processDelivery, previewDeliveryUpdate } = useDeliveryStockSync();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<{ success: boolean; updatedItems: string[] } | null>(null);

  const preview = previewDeliveryUpdate(shipment);
  const hasUnmatchedItems = preview.some((p) => !p.willUpdate);

  const handleConfirm = () => {
    setIsProcessing(true);

    // Simulate processing delay
    setTimeout(() => {
      const processResult = processDelivery(shipment);
      setResult(processResult);
      setShowResult(true);
      setIsProcessing(false);
    }, 500);
  };

  const handleClose = () => {
    if (showResult) {
      // Navigate to stock page to see updates
      router.push(ROUTES.PROTOCOL_STOCK);
    }
    setShowResult(false);
    setResult(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        {!showResult ? (
          <>
            <DialogHeader>
              <DialogTitle>Confirm Delivery Receipt</DialogTitle>
              <DialogDescription>
                Review items before updating your stock
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Shipment Info */}
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-sm">{shipment.id}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {shipment.items.length} item(s) • Delivered today
                </p>
              </div>

              {/* Items Preview */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Items to Add to Stock:</h4>
                {preview.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start justify-between p-3 rounded-lg border ${
                      item.willUpdate
                        ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
                        : 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.shipmentItem}</p>
                      {item.willUpdate ? (
                        <p className="text-xs text-muted-foreground mt-1">
                          → Add {item.quantity} to &quot;{item.stockItem}&quot;
                        </p>
                      ) : (
                        <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                          No matching stock item found
                        </p>
                      )}
                    </div>
                    {item.willUpdate ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {/* Warning for unmatched items */}
              {hasUnmatchedItems && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    Some items couldn&apos;t be matched to your stock. These will be skipped.
                    Contact your counselor if this seems incorrect.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose} disabled={isProcessing}>
                Cancel
              </Button>
              <Button onClick={handleConfirm} disabled={isProcessing || preview.length === 0}>
                {isProcessing ? 'Processing...' : 'Confirm & Update Stock'}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                Delivery Processed
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Your stock has been updated with the delivered items.
              </p>

              {result && result.updatedItems.length > 0 && (
                <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">
                    Stock Updated:
                  </h4>
                  <ul className="space-y-1">
                    {result.updatedItems.map((item, index) => (
                      <li key={index} className="text-sm text-green-800 dark:text-green-200">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button onClick={handleClose} className="w-full">
                View Updated Stock
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
