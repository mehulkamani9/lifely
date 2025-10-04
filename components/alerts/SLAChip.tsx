'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface SLAChipProps {
  dueAtISO: string;
  className?: string;
}

export function SLAChip({ dueAtISO, className = '' }: SLAChipProps) {
  const [timeLeft, setTimeLeft] = useState('');
  const [urgency, setUrgency] = useState<'normal' | 'warning' | 'critical'>('normal');

  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now();
      const due = new Date(dueAtISO).getTime();
      const diff = due - now;

      if (diff <= 0) {
        setTimeLeft('Overdue');
        setUrgency('critical');
        return;
      }

      const hours = Math.floor(diff / (60 * 60 * 1000));
      const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));

      if (hours === 0) {
        setTimeLeft(`${minutes}m`);
        setUrgency('critical');
      } else if (hours === 1) {
        setTimeLeft(`${hours}h ${minutes}m`);
        setUrgency('warning');
      } else {
        setTimeLeft(`${hours}h ${minutes}m`);
        setUrgency('normal');
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60 * 1000); // Update every minute

    return () => clearInterval(interval);
  }, [dueAtISO]);

  const colorClass =
    urgency === 'critical'
      ? 'bg-red-100 text-red-800 border-red-300'
      : urgency === 'warning'
        ? 'bg-amber-100 text-amber-800 border-amber-300'
        : 'bg-gray-100 text-gray-700 border-gray-300';

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded border ${colorClass} ${className}`}
      aria-label={`Respond within ${timeLeft}`}
    >
      <Clock className="w-3 h-3" aria-hidden="true" />
      {timeLeft}
    </span>
  );
}
