'use client';

import { AlertCircle, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GuardrailBannerProps {
  type: 'changeover' | 'makeup-ok' | 'makeup-late' | 'critical-paused';
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss?: () => void;
}

export function GuardrailBanner({
  type,
  message,
  action,
}: GuardrailBannerProps) {
  const getStyles = () => {
    switch (type) {
      case 'changeover':
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-600',
          text: 'text-blue-900',
          IconComponent: AlertCircle,
        };
      case 'makeup-ok':
        return {
          container: 'bg-green-50 border-green-200',
          icon: 'text-green-600',
          text: 'text-green-900',
          IconComponent: Clock,
        };
      case 'makeup-late':
        return {
          container: 'bg-amber-50 border-amber-200',
          icon: 'text-amber-600',
          text: 'text-amber-900',
          IconComponent: Clock,
        };
      case 'critical-paused':
        return {
          container: 'bg-amber-50 border-amber-300',
          icon: 'text-amber-700',
          text: 'text-amber-900',
          IconComponent: AlertTriangle,
        };
    }
  };

  const styles = getStyles();
  const Icon = styles.IconComponent;

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border-2 mb-4',
        'animate-in slide-in-from-top-2 duration-200',
        styles.container
      )}
      role="status"
      aria-live="polite"
    >
      <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', styles.icon)} aria-hidden="true" />
      <div className="flex-1">
        <p className={cn('text-sm leading-relaxed font-medium mb-2', styles.text)}>
          {message}
        </p>
        {action && (
          <Button
            size="sm"
            variant="outline"
            onClick={action.onClick}
            className="bg-white/50 hover:bg-white"
          >
            {action.label}
          </Button>
        )}
      </div>
    </div>
  );
}
