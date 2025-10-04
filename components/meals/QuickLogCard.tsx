'use client';

import { useState } from 'react';
import { Camera, Mic, Save, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSubscriberStore } from '@/lib/store';
import type { PlateScore, MealTag } from '@/lib/mock';

interface QuickLogCardProps {
  title?: string;
  onClose?: () => void;
}

const plateScores: Array<{ value: PlateScore; label: string; color: string }> = [
  { value: 'light', label: 'Light', color: 'bg-green-100 text-green-800 border-green-300' },
  { value: 'balanced', label: 'Balanced', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { value: 'heavy', label: 'Heavy', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { value: 'offplan', label: 'Off-Plan', color: 'bg-gray-100 text-gray-800 border-gray-300' },
];

const mealTags: Array<{ value: MealTag; label: string }> = [
  { value: 'farali', label: 'Farali' },
  { value: 'outside', label: 'Outside' },
  { value: 'fried', label: 'Fried' },
  { value: 'sweets', label: 'Sweets' },
  { value: 'late', label: 'Late' },
  { value: 'festival', label: 'Festival' },
  { value: 'home', label: 'Home-cooked' },
  { value: 'highfiber', label: 'High-fiber' },
];

export function QuickLogCard({ title = 'Log meal', onClose }: QuickLogCardProps) {
  const [selectedPlate, setSelectedPlate] = useState<PlateScore | null>(null);
  const [selectedTags, setSelectedTags] = useState<MealTag[]>([]);
  const [photoUrl, setPhotoUrl] = useState<string>();
  const [voiceNoteUrl, setVoiceNoteUrl] = useState<string>();

  const { logUnplanned, mode } = useSubscriberStore();

  const toggleTag = (tag: MealTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handlePhotoUpload = () => {
    // Simulate file picker
    const mockUrl = `photo-${Date.now()}.jpg`;
    setPhotoUrl(mockUrl);
  };

  const handleVoiceNote = () => {
    // Simulate voice recording
    const mockUrl = `voice-${Date.now()}.m4a`;
    setVoiceNoteUrl(mockUrl);
  };

  const handleSave = () => {
    if (!selectedPlate) {
      alert('Please select a plate score');
      return;
    }

    logUnplanned(selectedPlate, selectedTags, photoUrl, voiceNoteUrl);

    // Show success feedback
    const event = new CustomEvent('meal-logged', {
      detail: { message: 'Meal logged.' },
    });
    window.dispatchEvent(event);

    // Reset form
    setSelectedPlate(null);
    setSelectedTags([]);
    setPhotoUrl(undefined);
    setVoiceNoteUrl(undefined);

    if (onClose) onClose();
  };

  // Filter tags based on mode
  const visibleTags = mealTags.filter((tag) => {
    if (mode.farali && tag.value !== 'farali') return false;
    return true;
  });

  return (
    <Card className="p-5 rounded-2xl shadow-sm border-border mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-secondary rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Plate Score Selection */}
      <div className="mb-6">
        <label className="text-sm font-medium text-foreground mb-3 block">
          Plate Score
        </label>
        <div className="grid grid-cols-2 gap-3">
          {plateScores.map(({ value, label, color }) => (
            <Button
              key={value}
              variant={selectedPlate === value ? 'default' : 'outline'}
              onClick={() => setSelectedPlate(value)}
              className={cn(
                'min-h-[48px] justify-center text-sm font-medium',
                selectedPlate === value
                  ? color
                  : 'border-2 hover:bg-secondary/50'
              )}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tags Selection */}
      <div className="mb-6">
        <label className="text-sm font-medium text-foreground mb-3 block">
          Tags (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          {visibleTags.map(({ value, label }) => (
            <Badge
              key={value}
              variant={selectedTags.includes(value) ? 'default' : 'outline'}
              onClick={() => toggleTag(value)}
              className={cn(
                'cursor-pointer text-xs px-3 py-1.5 min-h-[32px] transition-all',
                selectedTags.includes(value)
                  ? 'bg-accent text-accent-foreground border-accent'
                  : 'hover:bg-secondary/50'
              )}
            >
              {label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Add-ons */}
      <div className="flex gap-3 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePhotoUpload}
          className="flex-1 min-h-[44px]"
        >
          <Camera className="w-4 h-4 mr-2" />
          {photoUrl ? 'Photo added' : 'Add photo'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleVoiceNote}
          className="flex-1 min-h-[44px]"
        >
          <Mic className="w-4 h-4 mr-2" />
          {voiceNoteUrl ? 'Voice note added' : 'Voice note'}
        </Button>
      </div>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        disabled={!selectedPlate}
        className="w-full min-h-[52px] bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium"
      >
        <Save className="w-5 h-5 mr-2" />
        Save
      </Button>
    </Card>
  );
}
