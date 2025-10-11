'use client';

export function FASSparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-1 h-12">
      {data.map((value, index) => {
        const height = ((value - min) / range) * 100;
        return (
          <div
            key={index}
            className="flex-1 bg-green-500 rounded-t"
            style={{ height: `${height}%`, minHeight: '4px' }}
            title={`Day ${index + 1}: ${value}`}
          />
        );
      })}
    </div>
  );
}
