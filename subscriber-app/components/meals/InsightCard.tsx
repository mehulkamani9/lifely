'use client';

import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  title: string;
  value: string | number;
  status?: 'low' | 'balanced' | 'high' | 'good' | 'needs-attention';
  icon?: LucideIcon;
  description?: string;
}

export function InsightCard({
  title,
  value,
  status = 'balanced',
  icon: Icon,
  description,
}: InsightCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'low':
      case 'needs-attention':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'balanced':
      case 'good':
        return 'text-green-700 bg-green-50 border-green-200';
      case 'high':
        return 'text-blue-700 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card className={cn('p-4 rounded-xl border-2', getStatusColor())}>
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-semibold capitalize">{title}</h4>
        {Icon && <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />}
      </div>
      <div className="text-xl font-bold mb-1 capitalize">{value}</div>
      {description && (
        <p className="text-xs opacity-80 leading-relaxed">{description}</p>
      )}
    </Card>
  );
}
