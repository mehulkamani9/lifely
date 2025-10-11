'use client';

import { X, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface NotificationBannerProps {
  type: 'counselor' | 'critical' | 'warning' | 'info';
  message: string;
  id: string;
  onDismiss?: () => void;
}

export function NotificationBanner({ type, message, id, onDismiss }: NotificationBannerProps) {
  // Check if already dismissed in session
  const [isDismissed, setIsDismissed] = useState(() => {
    if (typeof window !== 'undefined') {
      const dismissed = sessionStorage.getItem(`notification-dismissed-${id}`);
      return dismissed === 'true';
    }
    return false;
  });

  if (isDismissed) return null;

  const handleDismiss = () => {
    setIsDismissed(true);
    // Persist to session storage
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(`notification-dismissed-${id}`, 'true');
    }
    onDismiss?.();
  };

  const styles = {
    counselor: {
      bg: 'bg-blue-50 dark:bg-blue-950',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-900 dark:text-blue-100',
      icon: Info,
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    critical: {
      bg: 'bg-red-50 dark:bg-red-950',
      border: 'border-red-200 dark:border-red-800',
      text: 'text-red-900 dark:text-red-100',
      icon: AlertCircle,
      iconColor: 'text-red-600 dark:text-red-400',
    },
    warning: {
      bg: 'bg-amber-50 dark:bg-amber-950',
      border: 'border-amber-200 dark:border-amber-800',
      text: 'text-amber-900 dark:text-amber-100',
      icon: AlertTriangle,
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    info: {
      bg: 'bg-slate-50 dark:bg-slate-950',
      border: 'border-slate-200 dark:border-slate-800',
      text: 'text-slate-900 dark:text-slate-100',
      icon: Info,
      iconColor: 'text-slate-600 dark:text-slate-400',
    },
  };

  const style = styles[type];
  const Icon = style.icon;

  return (
    <div
      className={cn(
        'relative rounded-xl p-4 border',
        style.bg,
        style.border,
        'animate-in slide-in-from-top-2 duration-300'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={cn('flex-shrink-0 mt-0.5', style.iconColor)}>
          <Icon className="w-5 h-5" />
        </div>

        {/* Message */}
        <div className={cn('flex-1 text-sm', style.text)}>
          {message}
        </div>

        {/* Dismiss Button */}
        {onDismiss && (
          <button
            onClick={handleDismiss}
            className={cn(
              'flex-shrink-0 p-1 rounded-lg transition-colors',
              'hover:bg-black/5 dark:hover:bg-white/5',
              style.text
            )}
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
