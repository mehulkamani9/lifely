'use client';

import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface SkipReasonSheetProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string, note?: string) => void;
  itemTitle: string;
}

const skipReasons = ['Forgot', 'Away from home', 'Felt heavy', 'Other'];

export function SkipReasonSheet({
  open,
  onClose,
  onConfirm,
  itemTitle,
}: SkipReasonSheetProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [note, setNote] = useState('');

  const handleConfirm = () => {
    if (selectedReason) {
      onConfirm(selectedReason, note || undefined);
      setSelectedReason('');
      setNote('');
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedReason('');
    setNote('');
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && handleCancel()}>
      <SheetContent side="bottom" className="rounded-t-2xl">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-semibold">Why are you skipping?</SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            {itemTitle}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 mb-6">
          {/* Reason Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Reason</Label>
            <div className="grid gap-2">
              {skipReasons.map((reason) => (
                <Button
                  key={reason}
                  variant={selectedReason === reason ? 'default' : 'outline'}
                  className={cn(
                    'min-h-[48px] justify-start text-left',
                    selectedReason === reason && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => setSelectedReason(reason)}
                >
                  {reason}
                </Button>
              ))}
            </div>
          </div>

          {/* Optional Note */}
          {selectedReason && (
            <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
              <Label htmlFor="skip-note" className="text-sm font-medium">
                Add a note (optional)
              </Label>
              <textarea
                id="skip-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any additional details..."
                className="w-full min-h-[80px] p-3 text-sm rounded-lg border border-input bg-background resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground text-right">
                {note.length}/200
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="flex-1 min-h-[48px]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedReason}
            className="flex-1 min-h-[48px] bg-primary"
          >
            Confirm
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
