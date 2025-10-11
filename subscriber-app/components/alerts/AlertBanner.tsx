import { SeverityIcon } from './SeverityIcon';
import { Button } from '@/components/ui/button';
import type { AlertSeverity } from '@/lib/mock';

interface AlertBannerProps {
  severity: AlertSeverity;
  title: string;
  message: string;
  cta?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function AlertBanner({ severity, title, message, cta, className = '' }: AlertBannerProps) {
  const bgClass =
    severity === 'info'
      ? 'bg-teal-50 border-teal-200'
      : severity === 'warning'
        ? 'bg-amber-50 border-amber-300'
        : 'bg-amber-100 border-amber-400';

  const textClass =
    severity === 'info'
      ? 'text-teal-900'
      : severity === 'warning'
        ? 'text-amber-900'
        : 'text-amber-950';

  return (
    <div
      className={`rounded-2xl border-2 p-4 ${bgClass} ${className}`}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <SeverityIcon severity={severity} className="w-5 h-5 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-semibold ${textClass}`}>{title}</h3>
          <p className={`text-sm mt-1 ${textClass}`}>{message}</p>
          {cta && (
            <Button
              variant="outline"
              size="sm"
              onClick={cta.onClick}
              className="mt-3"
              aria-label={cta.label}
            >
              {cta.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
