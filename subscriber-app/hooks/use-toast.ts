import { useState, useCallback } from 'react';

interface Toast {
  title: string;
  description?: string;
}

export function useToast() {
  const [, setToasts] = useState<Toast[]>([]);

  const toast = useCallback(({ title, description }: Toast) => {
    // In a real app this would show a toast notification
    setToasts((prev) => [...prev, { title, description }]);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3000);
  }, []);

  return { toast };
}
