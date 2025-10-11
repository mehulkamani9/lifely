'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useLabsStore } from '@/lib/stores';
import { format } from 'date-fns';

interface MarkerTrendChartProps {
  markerName: string;
  referenceRange?: {
    min?: number;
    max?: number;
  };
  unit?: string;
}

export function MarkerTrendChart({ markerName, referenceRange, unit }: MarkerTrendChartProps) {
  const { getMarkerHistory } = useLabsStore();
  const history = getMarkerHistory(markerName);

  if (history.length === 0) {
    return (
      <div className="p-8 bg-muted rounded-xl text-center">
        <p className="text-muted-foreground text-sm">
          No historical data available for {markerName}
        </p>
      </div>
    );
  }

  // Format data for recharts
  const chartData = history.map((point) => ({
    date: format(new Date(point.date), 'MMM dd'),
    fullDate: format(new Date(point.date), 'MMM dd, yyyy'),
    value: point.value,
  }));

  // Calculate y-axis domain
  const values = history.map(h => h.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const padding = (maxValue - minValue) * 0.2 || 5;

  let yMin = minValue - padding;
  let yMax = maxValue + padding;

  // Expand domain to include reference range if needed
  if (referenceRange?.min !== undefined) {
    yMin = Math.min(yMin, referenceRange.min - padding);
  }
  if (referenceRange?.max !== undefined) {
    yMax = Math.max(yMax, referenceRange.max + padding);
  }

  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold mb-1">{markerName}</h4>
        {unit && <p className="text-sm text-muted-foreground">Unit: {unit}</p>}
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="date"
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            domain={[yMin, yMax]}
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'hsl(var(--foreground))' }}
            formatter={(value: number) => [`${value} ${unit || ''}`, markerName]}
            labelFormatter={(label, payload) => payload[0]?.payload?.fullDate || label}
          />
          <Legend />

          {/* Reference range lines */}
          {referenceRange?.min !== undefined && (
            <ReferenceLine
              y={referenceRange.min}
              stroke="hsl(var(--destructive))"
              strokeDasharray="3 3"
              label={{ value: 'Min', position: 'right', fill: 'hsl(var(--destructive))' }}
            />
          )}
          {referenceRange?.max !== undefined && (
            <ReferenceLine
              y={referenceRange.max}
              stroke="hsl(var(--destructive))"
              strokeDasharray="3 3"
              label={{ value: 'Max', position: 'right', fill: 'hsl(var(--destructive))' }}
            />
          )}

          <Line
            type="monotone"
            dataKey="value"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={{ fill: 'hsl(var(--primary))', r: 4 }}
            activeDot={{ r: 6 }}
            name={markerName}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        <StatBox label="Latest" value={`${values[values.length - 1]} ${unit || ''}`} />
        <StatBox label="Highest" value={`${Math.max(...values)} ${unit || ''}`} />
        <StatBox label="Lowest" value={`${Math.min(...values)} ${unit || ''}`} />
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted rounded-lg p-3 text-center">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-sm font-bold">{value}</div>
    </div>
  );
}
