import { Info, AlertTriangle, AlertCircle } from 'lucide-react';
import type { AlertSeverity } from '@/lib/mock';

interface SeverityIconProps {
  severity: AlertSeverity;
  className?: string;
}

export function SeverityIcon({ severity, className = '' }: SeverityIconProps) {
  const baseClass = 'shrink-0';

  if (severity === 'info') {
    return <Info className={`${baseClass} text-teal-700 ${className}`} aria-hidden="true" />;
  }

  if (severity === 'warning') {
    return <AlertTriangle className={`${baseClass} text-amber-600 ${className}`} aria-hidden="true" />;
  }

  // critical
  return <AlertCircle className={`${baseClass} text-amber-700 ${className}`} aria-hidden="true" />;
}
