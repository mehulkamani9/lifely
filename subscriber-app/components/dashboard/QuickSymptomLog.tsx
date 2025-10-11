'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';

export function QuickSymptomLog({ onClose }: { onClose?: () => void }) {
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);

    // TODO: Implement API call to save symptom note
    await new Promise(resolve => setTimeout(resolve, 500));

    setIsSaving(false);
    setNote('');
    onClose?.();
  };

  return (
    <div className="bg-card rounded-xl p-4 border-2 border-primary animate-in slide-in-from-bottom-4 duration-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Quick Note</h3>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      <Textarea
        placeholder="How are you feeling? Any symptoms, energy levels, or observations..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={4}
        className="mb-3"
      />

      <div className="flex gap-2">
        <Button
          onClick={handleSave}
          disabled={!note.trim() || isSaving}
          className="flex-1"
        >
          {isSaving ? 'Saving...' : 'Save Note'}
        </Button>
        {onClose && (
          <Button
            onClick={onClose}
            variant="outline"
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
