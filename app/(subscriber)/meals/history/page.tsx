import { History } from 'lucide-react';

export default function MealHistoryPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <History className="w-16 h-16 text-muted-foreground mb-4" />
      <h1 className="text-2xl font-bold text-foreground mb-2">Meal History</h1>
      <p className="text-muted-foreground max-w-sm">
        View your complete meal log with filters and trends. Coming soon!
      </p>
    </div>
  );
}
