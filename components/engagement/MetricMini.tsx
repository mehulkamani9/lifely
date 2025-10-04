'use client';

interface MetricMiniProps {
  label: string;
  value: number;
  suffix?: string;
  color?: string;
}

export function MetricMini({ label, value, suffix = '%', color = 'bg-primary' }: MetricMiniProps) {
  return (
    <div className="flex-1">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-2xl font-bold text-foreground mb-2">
        {value}
        <span className="text-sm text-muted-foreground ml-1">{suffix}</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
