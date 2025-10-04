import { useState, useCallback } from 'react';

interface Toast {
  title: string;
  description?: string;
}

export function useToast() {
  const [, setToasts] = useState<Toast[]>([]);

  const toast = useCallback(({ title, description }: Toast) => {
    // Simple console log for now - in a real app this would show a toast
    console.log(`✓ ${title}${description ? `: ${description}` : ''}`);

    setToasts((prev) => [...prev, { title, description }]);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3000);
  }, []);

  return { toast };
}
