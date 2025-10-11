import { BookOpen } from 'lucide-react';

export default function MealPresetsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
      <h1 className="text-2xl font-bold text-foreground mb-2">Meal Presets & Rotations</h1>
      <p className="text-muted-foreground max-w-sm">
        Browse your planned meals, rotations, and customizable presets. Coming soon!
      </p>
    </div>
  );
}
