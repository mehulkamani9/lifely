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

interface PauseSheetProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (duration: string, note?: string) => void;
  itemTitle: string;
}

const pauseDurations = [
  { label: '1 day', value: '1d' },
  { label: '3 days', value: '3d' },
  { label: 'Until review with counselor', value: 'review' },
];

export function PauseSheet({
  open,
  onClose,
  onConfirm,
  itemTitle,
}: PauseSheetProps) {
  const [selectedDuration, setSelectedDuration] = useState<string>('');
  const [note, setNote] = useState('');

  const handleConfirm = () => {
    if (selectedDuration) {
      onConfirm(selectedDuration, note || undefined);
      setSelectedDuration('');
      setNote('');
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedDuration('');
    setNote('');
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && handleCancel()}>
      <SheetContent side="bottom" className="rounded-t-2xl">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-semibold">Pause for how long?</SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            {itemTitle}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 mb-6">
          {/* Duration Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Duration</Label>
            <div className="grid gap-2">
              {pauseDurations.map(({ label, value }) => (
                <Button
                  key={value}
                  variant={selectedDuration === value ? 'default' : 'outline'}
                  className={cn(
                    'min-h-[48px] justify-start text-left',
                    selectedDuration === value && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => setSelectedDuration(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          {/* Optional Note */}
          {selectedDuration && (
            <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
              <Label htmlFor="pause-note" className="text-sm font-medium">
                Add a note (optional)
              </Label>
              <textarea
                id="pause-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Why are you pausing this?"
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
            disabled={!selectedDuration}
            className="flex-1 min-h-[48px] bg-primary"
          >
            Confirm Pause
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
