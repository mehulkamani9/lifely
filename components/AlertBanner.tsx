'use client';

import { Info, AlertTriangle, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { OldAlertType } from '@/lib/mock';

interface AlertBannerProps {
  type: OldAlertType;
  message: string;
  onDismiss?: () => void;
}

export function AlertBanner({ type, message, onDismiss }: AlertBannerProps) {
  const getAlertStyles = () => {
    switch (type) {
      case 'info':
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-600',
          text: 'text-blue-900',
          IconComponent: Info,
        };
      case 'warning':
        return {
          container: 'bg-amber-50 border-amber-300',
          icon: 'text-amber-700',
          text: 'text-amber-900',
          IconComponent: AlertTriangle,
        };
      case 'critical':
        return {
          container: 'bg-red-50 border-red-300',
          icon: 'text-red-700',
          text: 'text-red-900',
          IconComponent: AlertCircle,
        };
    }
  };

  const styles = getAlertStyles();
  const Icon = styles.IconComponent;

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border-2 mb-6',
        'animate-in slide-in-from-top-2 duration-300',
        styles.container
      )}
      role="alert"
      aria-live={type === 'critical' ? 'assertive' : 'polite'}
    >
      <Icon
        className={cn('w-5 h-5 flex-shrink-0 mt-0.5', styles.icon)}
        aria-hidden="true"
      />
      <p className={cn('flex-1 text-sm leading-relaxed font-medium', styles.text)}>
        {message}
      </p>
      {onDismiss && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          className={cn(
            'flex-shrink-0 h-6 w-6 p-0 hover:bg-white/50',
            styles.icon
          )}
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
